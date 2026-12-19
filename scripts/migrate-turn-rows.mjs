/**
 * 把 production 库里「旧账本」的 usage_records 行迁移成官方口径：一轮 = 一行。
 *
 * 判定：同一 (session, turn, step) 出现多条 is_final=1 时，该轮属于旧账本的分片行
 * （旧键会把同一步的多次请求覆盖后再落多次）。官方「本轮用量」= 该轮所有请求的四桶之和，
 * 与我们逐行四桶相加完全一致，因此按 (session_id, turn) 聚合重写这些轮：
 *   - 每个 (session, turn) 只保留一行：turn 级，step=0，attempt=1，is_final=1，ts=该轮最后一行
 *   - 四桶直接求和；provider/model/effort 取该轮最后一行的值
 *   - usage_basis：只要有任一行 api 就记 api；否则 estimated/missing
 *   - request_id：留空（旧数据没有请求头序号）
 * 未分片的轮保持原样。
 *
 * 用法：node scripts/migrate-turn-rows.mjs [--apply]
 *   默认 dry-run，只打印将改动的轮次；--apply 才写库（先自动备份数据库文件）。
 */
import { DatabaseSync } from 'node:sqlite'
import { copyFileSync, existsSync } from 'node:fs'
import { homedir } from 'node:os'
import path from 'node:path'

const apply = process.argv.includes('--apply')
const dbPath = path.join(homedir(), '.dsh', 'dsh-token-manager', 'token-manager.db')
if (!existsSync(dbPath)) {
  console.error('[migrate] db not found: ' + dbPath)
  process.exit(1)
}
if (apply) {
  const backup = dbPath + '.backup-' + Date.now()
  copyFileSync(dbPath, backup)
  if (existsSync(dbPath + '-wal')) copyFileSync(dbPath + '-wal', backup + '-wal')
  console.log('[migrate] backup → ' + backup)
}
const db = new DatabaseSync(dbPath)

const duplicates = db
  .prepare(
    `SELECT session_id, turn
       FROM usage_records
      WHERE is_final = 1 AND turn >= 0
      GROUP BY session_id, turn
     HAVING COUNT(*) > 1 AND COUNT(DISTINCT step) < COUNT(*)`,
  )
  .all()

console.log('[migrate] fragmented turns:', duplicates.length)
let migrated = 0
for (const { session_id: sessionId, turn } of duplicates) {
  const rows = db
    .prepare(
      `SELECT * FROM usage_records
        WHERE session_id = ? AND turn = ? AND turn >= 0
        ORDER BY id`,
    )
    .all(sessionId, turn)
  const finals = rows.filter((row) => row.is_final === 1)
  const steps = new Set(finals.map((row) => row.step))
  if (steps.size >= finals.length) continue // 每步一行：不是分片
  const last = finals[finals.length - 1]
  const first = rows[0]
  const sum = finals.reduce(
    (acc, row) => {
      acc.input += row.input_tokens ?? 0
      acc.cacheRead += row.cache_read_tokens ?? 0
      acc.cacheWrite += row.cache_write_tokens ?? 0
      acc.output += row.output_tokens ?? 0
      acc.reasoningEstimated += row.reasoning_estimated ?? 0
      return acc
    },
    { input: 0, cacheRead: 0, cacheWrite: 0, output: 0, reasoningEstimated: 0 },
  )
  const basis = finals.some((row) => row.usage_basis === 'api')
    ? 'api'
    : finals.some((row) => row.usage_basis === 'estimated')
      ? 'estimated'
      : 'missing'
  const taskId = finals.map((row) => row.task_id).find((value) => value) ?? null
  const total = sum.input + sum.cacheRead + sum.cacheWrite + sum.output
  console.log(
    JSON.stringify({ session: sessionId, turn, rows: finals.length, steps: steps.size, total, taskId }),
  )
  if (!apply) continue
  db.exec('BEGIN')
  try {
    db.prepare('DELETE FROM usage_records WHERE session_id = ? AND turn = ? AND turn >= 0').run(sessionId, turn)
    db.prepare(
      `INSERT INTO usage_records(
         session_id, task_id, turn, step, attempt, is_final, provider, model, reasoning_effort,
         input_tokens, cache_read_tokens, cache_write_tokens, output_tokens, reasoning_tokens,
         total_tokens, duration_ms, ts, message_id, source,
         usage_basis, effort_source, reasoning_source, reasoning_estimated, usage_partial)
       VALUES (?, ?, ?, 0, 1, 1, ?, ?, ?, ?, ?, ?, ?, NULL, ?, NULL, ?, NULL, ?, ?, ?, ?, ?, 0)`,
    ).run(
      sessionId,
      taskId,
      turn,
      last.provider ?? first.provider ?? null,
      last.model ?? first.model ?? null,
      last.reasoning_effort ?? null,
      sum.input,
      sum.cacheRead,
      sum.cacheWrite,
      sum.output,
      total,
      Number(last.ts),
      last.source ?? 'live',
      basis,
      last.effort_source ?? null,
      last.reasoning_source ?? null,
      sum.reasoningEstimated > 0 ? sum.reasoningEstimated : null,
    )
    db.exec('COMMIT')
    migrated += 1
  } catch (error) {
    db.exec('ROLLBACK')
    console.error('[migrate] failed for', sessionId, turn, String(error?.message ?? error))
  }
}
db.close()
console.log(apply ? '[migrate] migrated turns: ' + migrated : '[migrate] dry run — re-run with --apply to write')
