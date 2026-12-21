# 版本记录（CHANGELOG）

本项目遵循“阶段交付 + 版本号”记录方式。首版 `1.0.0` 汇总 Phase 1–6 的交付内容。

## 1.5.5 — 2026-12-21（自述文件标准化 + 文案精简）

### Changed — 文档与文案
- 按新的标准自述文件格式重写 `README.md` 与 `README.zh-CN.md`：固定简介、版本信息、核心功能、性能与测试验证、版本更新记录、安装方式、数据与隐私、发行包结构、文档、项目地址、联系方式、截图、版权声明。
- `package.json` 描述与市场条目描述去掉长篇旧版警告，改用固定简介；旧版提醒保留在 README「重要版本提醒」、CHANGELOG 与 npm 旧版本 deprecated 标记中。
- 截图清单收敛为首页总览与设置页两张；README 底部只展示这两张截图。
- 按最新品牌规范更新署名与版权：`ZHIRAI Studio · 智睿工作室`，中文页脚版权改为 `© 2026 智睿工作室`，LICENSE 版权人改为 `ZHIRAI Studio`。
- `brand-sync` 不再改写 README（自述文件由独立文档维护）；品牌生成物仍同步到 locale、package.json、市场索引与 `docs/brand/brand.json`。
- 版本号 1.5.5；功能代码无变更。

### Verified
- 见本次发布前的 typecheck、单元测试与 preflight 记录。

## 1.5.4 — 2026-12-21（启动强制版本检查 + 旧版警告）

### Added — 启动强制版本检查
- 插件客户端启动时（`apply(ctx)`）强制请求一次 npm 公共 registry 的 `dsh-token-manager/latest` manifest（不可关闭）；打开插件面板会复用 60 秒内的成功结果，失败可重试，「刷新」按钮也会重查。
- 当前 `PLUGIN_VERSION` 低于 latest 时，智控引擎页顶部显示提醒条：「发现新版本 v{latest}（当前 v{current}）」+ 更新指引（插件 → 已安装 → 更新 / 重新安装）+「查看更新说明」链接。
- 仅 GET 版本清单，不携带用户数据；12 秒超时，失败静默且不阻塞插件；全部 8 种界面语言都有文案。实现：`src/client/update-check.ts` + `src/shared/version.ts`。

### Fixed — PLUGIN_VERSION 滞后
- 1.5.3 包的 `package.json` 是 1.5.3，但 `PLUGIN_VERSION` 常量仍是 1.5.2；1.5.4 改为 1.5.4，并新增单测要求两者始终一致。

### Changed — 旧版警告
- npm 上 `<=1.5.2` 全部标记 deprecated：「严重计费缺陷：…请立即升级到 1.5.3 或更高版本（1.5.3 已下线 AUTO）」。
- 市场索引描述、README 品牌块、包简介开头加入升级警告：使用 1.5.2 及更早版本请立即升级到 1.5.3。

### Verified
- 单测 420 项通过、typecheck、production build；隔离 DSH 实测启动检查与「发现新版本」提醒条。

## 1.5.3 — 2026-12-21（下线 AUTO 自动推理）

### Removed — AUTO 自动选择推理档位整体下线
- 不再创建 AUTO 调度器，不再监听 `agent/inbox/inserted` / `agent/pre-step` / `session/event`，**不再调用 `agent.model.select()` 改写推理档位**；推理档位完全由 DSH 官方选择器决定。
- 移除模型选择器内联的 AUTO 开关、设置页「AUTO 自动推理」区块、总览 AUTO 面板、成本分析 AUTO 对比。
- 历史 `auto_decisions` / `auto_sessions` 数据与旧接口保留（只读）；升级后不再写入、旧 `auto.enabled` 设置不再生效。

### Why — 真实账本证据（2026-12-19 19:46 – 12-21 15:35，3,727 次调用）
- **换档打断缓存**：67 次「换档后首请求」缓存命中 52.37%、平均未命中 187,436 tokens；3,564 次同档请求命中 99.67%、平均未命中 1,285 tokens。换档带来的额外输入成本约 $2.01，占期间估算费用 19.5%。
- **每轮重新分类、又回落**：期间 68 次分类全部为 low（44）或 off（24），没有一次直接给 high；另有 35 次升档。
- **分类误判**：「走通流程 / 打包部署 / 重试 SSH」被当成 `simple-edit → off`；同轮 off→思考档被延迟，3 轮以 off 分别跑了 69 / 89 / 41 次调用。
- **自动升到最高档**：本版阶梯包含 MAX；期间 825 次 MAX 由 AUTO 选出，占费用 22.3%。
- **结论**：只要在长会话中自动换档，DeepSeek 提示缓存就会被重算；该机制与「省钱」的目标相反，无法靠调阈值修好。1.4.0 的 −41.7% / −44.7% 来自 4 个短任务的受控对照，不能代表真实长会话；相关数字与「按需推理」宣传已删除。

### Docs
- README（中/英）、品牌描述、市场索引、CONFIG 去掉 AUTO 与「按需推理」；改用可复核的功能说明（用量台账、成本分析、可逆压缩、预算闸门）。

### Verified
- 单测 416 项通过、typecheck、production build；`lib/` 不再包含 AUTO 调度器与客户端 AUTO 控件。

## 1.5.2 — 2026-12-19（8 种 Harness 界面语言）

### Added — 自动跟随 Harness 的 8 种界面语言
- 全部客户端界面文案接入 8 份词典 locale/{zh,en,ja,es,fr,de,ru,pt}.json（每份 890 个 Key，结构一致）；补齐总览、收益估算的 63 处硬编码文案，保留原有 775 个 Key，并新增同 Key 的 overviewPage / benefitPage 文案。
- 语言自动跟随 Harness：读取公开的 ctx.locale.getLocale().active，按主语言代码映射到 zh / en / ja / es / fr / de / ru / pt（zh-CN、pt-BR 等地区变体随主语言）；未知语言、getLocale 不可用/抛错或身份未知时回退英文。
- 用 ctx.locale.subscribe() 监听语言变化并可即时重渲染（无语言切换按钮）；宿主 locale 仍优先，缺 Key 时按当前语言 → 英文 → Key 回退。
- 有稳定错误码的 API 错误（30+ 个 HttpError/预算/AUTO 错误码）加 8 种语言映射；自由生成的服务器文本保留原文。

### Verified
- 语言判定（8 种 + 回退）、8 份词典 Key 一致、占位符一致、非英文翻译覆盖、英文无中文残留、回退、变量替换、API 错误码映射的单测；
- 该版本共 413 个单元测试通过，typecheck / build 通过。

## 1.5.1 — 2026-12-19（detour guard + AUTO thinking 400 fix）

### Added — 弯路守卫（detour guard，本地、默认关闭）
- Per-turn step budget: warn at 20 steps, gate at 30 (thresholds configurable).
- No-progress guard: consecutive steps without a brand-new action (e.g. A/B/A/B old-call loops) warn at 5, gate at 10. Repeated-action guard: consecutive identical tool + arguments warn at 3, gate at 5.
- Gate runs in `agent/pre-step` via the same reject/continue-once path as the budget gate; `/token-manager/api/detour/*` exposes overview, settings update, gate resolve and events; local `detour_events` table bounded to 1000 rows.
- 预算页新增弯路守卫设置区与实时状态；全局 `shell.overlay` 拦截弹窗提供暂停 / 继续一次。默认关闭，不设阈值不干预。

### Fixed — AUTO 同轮 off→思考档导致 DeepSeek 400
- 同一 turn 中途不再执行 `off → low/high/max` 的 AUTO 升档（只记录 hold，下一轮开始再升）；`low→high` 与新 turn 首次分类保持原样。
- 根因：DeepSeek thinking 模式带 tools 时要求回传 reasoning_content；同轮切到思考档后该步没有 reasoning 块，下一步被 API 400 拒绝（`content[].thinking ... must be passed back`）。

### Verified
- Typecheck + production build; **403 unit tests pass**. New detour-guard tests and AUTO off→thinking regression tests.

## 1.5.0 — 2026-12-19（candidate build; not published）

### Added — Budget Guard（预算闸门）
- Independent Budget tab and `budget_events` / `budget_turn_links` (SQLite schema v5). Settings default to **off**; guard only runs when enabled, and existing 1.4.0 behavior is immediate when off.
- Three independent limits: local calendar-day, current session (includes sub-agents), current task. Blank means unlimited; any enabled scope can trigger. Token budgets do not need prices; money budgets use the existing price table and are marked unavailable (never zero) when prices are incomplete.
- 80% warning records one local event per scope crossing. At 100% (actual or `spent + estimateHigh`), `agent/pre-step` returns `reject` before any model request/step; a shell overlay offers Pause, one-level AUTO downgrade, or Continue once. A one-time allowance is tied to one unique continuation message; the next request is checked again.
- Next-step estimate uses current/latest input context plus p50–p80 output history for the same model and task type (fallback to same model, labelled). Fewer than three samples shows `—`. No external model/API is called.
- Budget events are local and bounded to 1000; settings hold `warnEnabled` and `estimateEnabled`. Errors fail open, record `check_error` and surface an unavailable notice in the page.
- New budget API under `/token-manager/api/budget/*`; `/health`, existing APIs, stats ledger, pricing and settings documents remain backward compatible.
- AUTO `lowerOnceForBudget`: lower exactly one ladder step for the approved step only, restore AUTO's normal selection afterwards; manual/off/disabled states are rejected.
- Budget page supports zh-CN / en, existing light/dark tokens and 1600/897/390 layouts; help text is in `?` tips.

### Changed
- Panel header status now says “Local” / “本地运行” because ControlX 1.5 can enforce a local budget gate as well as observe.
- README top adds live npm and GitHub badges, npm/install/issues links, and 1.5 budget documentation. Tests: **391 unit tests** (all passing in this candidate build).
- Repository moved to the `ZHIRAI-Labs` organization: repository/bugs URLs, README badges, install/raw links and market listing source URL now use `https://github.com/ZHIRAI-Labs/dsh-token-manager`. The npm homepage stays `https://zhirai.cloud`.

### Verified
- Unit coverage: 1.4.0 351 baseline tests + 40 new budget/AUTO/API/event tests; typecheck, production build and local release check.
- First-step gate task attribution: when the DSH user message is not committed yet, the gate creates the real task first so an approved continuation keeps its `task_id` (verified by unit test and isolated real run).
- Real DSH 0.3.0-rc.4 web integration: two real DeepSeek calls recorded by the existing ledger (23,495 → 70,583 tokens), 80% warning, 100% reject before request, Pause, Continue once then re-gate, AUTO low → off downgrade then restore low. Details are kept in the private `.verify` evidence.
- DSH 0.2.1-rc.5 basic compatibility: plugin loads, Budget tab and budget API respond. Real account model calls are not available in the 0.2 isolated profile; this is not claimed as verified.

### Known limits
- A gate checks before the next model request; it does not interrupt an in-flight streaming response. A blocked DSH one-shot/headless run exits, so automatic resume requires a persistent live Agent (web/desktop); otherwise the popup says to pause and resend manually.
- DSH 0.2 still logs the pre-existing `conversation.input.model.label` single-slot collision from the 1.4-era AUTO model-label integration; it does not block loading the Budget tab/API.

## 1.4.0 — 2026-11-07（DSH 0.3 兼容修复：2026-12-18）

### Fixed — DSH 0.3 compatibility
- DSH 0.3 removed `connection.requestRejection`. The server fence now treats that optional method as absent and lets the WebServer's required-route authentication enforce access; on DSH 0.2 the original method is still used.
- Rebuilt the host and client distribution bundles for 1.4.0; 351 unit tests pass, including the DSH 0.3 compatibility regression tests. Smoke-tested on DSH 0.2.1-rc.5 and DSH 0.3.0-rc.4.
- Package metadata now restores the npm repository/bugs/engine declarations used for marketplace discovery; the package stays proprietary (`UNLICENSED`).

### Added — AUTO 自动推理调度（真实接入模型请求链路）
- composer 模型/推理档位选择区域新增 **AUTO** 控件（AUTO / OFF / LOW / HIGH / MAX + 最近决策原因），与官方模型选择器同排；手动档位完整保留，手动选择即退出 AUTO。
- Host 侧真实链路：`agent/inbox/inserted` 同步分类并 `agent.model.select()`（**同一任务第一步即生效**）；`agent/pre-step` 按证据升级（下一步生效）；`agent/request` 已弃用且会拒绝改档位，故完全不依赖它。
- 自动升级规则：`OFF → LOW → HIGH → MAX` 逐级、单任务最多 3 次；只有推理性证据（写文件数/推理性失败/多方案未果/步骤兜底）才升级；**环境类失败（文件/路径/权限/依赖/网络/命令/测试环境/外部 API）绝不升级**；新任务重新判断、不继承上一任务档位；`monitorOnly` 只记录不生效；子 Agent 可纳入或排除。
- 决策留痕：`auto_decisions` / `auto_sessions` 两表 + HTTP `/token-manager/api/auto/{status,enable,manual,classify,decisions,summary}`；「成本分析」页新增 AUTO vs 手动对比、档位分布与最近决策；设置页新增 AUTO 区块（开关/初始档位/升级阈值/观察模式/子 Agent）。

### Added — Token 统计真实性
- `usage_records` 新增 5 列（幂等迁移，旧库与新库都走 PRAGMA/ALTER）：`usage_basis`（api/estimated/missing）、`effort_source`（explicit/adapter-default/auto）、`reasoning_source`（api/estimated/NULL）、`reasoning_estimated`、`usage_partial`。
- 推理 Token 优先级：API `reasoningTokens` → 真实值；**本构建的 DeepSeek 适配器不返回任何 reasoning token 字段，实测恒为 NULL，不伪造 0**；否则按 reasoning 内容块/流文本量估算并标 `estimated`（报表显式展示 note）。
- 费用：`costOfDetailed` 四桶 + 缓存 + 可选独立推理计价；估算推理不计费；缺失 usage 的行费用恒为 null。
- 维度报表：`dimensions()` 输出按 Agent（主/子）、按档位、AUTO vs 手动、按 usage 来源、按任务，附 `estimates` 说明。

### Added — 上下文与 Agent 开销优化
- 上下文复用 `context-reuse`：同一会话内完全相同（tool+args+result 哈希一致）且 ≥512B 的工具结果，第二次起替换为含 `Blob ID` 的极小引用，可 `token_manager_read` 恢复；默认 `observe`，`on` 模式真实任务验证模型可正确理解引用。
- 子 Agent 审计 `subagent-audit`：记录 spawn（fresh，不继承父历史）/ fork（继承历史快照）、委派 prompt 字节与估算 token、子会话 input/output/cache token，产出 `subagent_fork_history` / `subagent_prompt_oversize` 发现项。
- 模型工具 `token_manager_context`：按需生成分层最小上下文包（项目摘要 8 段 + 任务摘要 9 段/最近决策 + 最近变更文件），受字符预算约束并显式标注省略，用于委派子 Agent 或长会话续接时替代粘贴完整历史。

### Changed
- 测试基础设施：`scripts/build-tests.mjs` 自动汇总 host/shared/storage 模块，新模块无需手动登记 harness。

### Tests
- 单元测试 231 → **339 项全部通过**；真实 DeepSeek 调用验收（A–G）与成本对比记录保存在私有文档中（不随公开仓库发布）。

### 已知限制（如实记录）
- DeepSeek Messages 适配器（本构建）不提供 reasoning token 字段 → `reasoning_tokens` 恒为 NULL，只能估算并标注；`output_tokens` 是否包含推理由上游决定，插件不推断。
- AUTO 改档位只能从「下一步」生效（`agent/pre-step` 窗口）；任务第一步只能在 prompt 进入 inbox 的同步窗口改，已验证可行但依赖该事件顺序（已在真实调用中复核）。
- fork 子 Agent 的历史快照由 Harness 管理，插件只能审计/提示，不能删除其继承历史；独立子任务建议用 spawn + `token_manager_context`。
- 上下文复用在 `on` 模式会改变模型可见内容（引用化），默认保持 `observe` 以最保守姿态交付。

## 1.2.0 — 2026-11-01

### Added — compression 2.0 (accuracy-first)
- Shell-output aware summarizer: file lists / JSON / JSONL / Markdown / git diff/log / build / test output / generic logs.
- Every error/warning line is preserved **with its original line number, in every output kind**; summaries that are not clearly smaller are skipped.
- Accuracy guards: `read` results are never compressed, error results are never compressed; history is never rewritten (no prefix rewriting, no stale-message replacement).
- Offline audit on a real 493k-token session: 12 compressible shell outputs 521,347 B → 169,738 B (**67.4% saved**), error lines preserved **20/20**.
- Real A/B accuracy check: compressed vs observe answered identical and correct facts (line count, exact L777 error text, ERROR/WARNING counts).
- 11 new tests (231 total). Docs: `docs/COMPRESSION2.md`.

## 1.1.0 — 2026-11-01

### Added
- **Live top strip** (`shell.overlay` slot): always-visible floating bar with today's tokens, current session tokens, estimated tokens saved by compression, and estimated saved cost; refreshes every 5 s, click opens the panel.
- **Automatic reference pricing**: when no price row exists, the overlay loads a public-list reference price for the active model (DeepSeek list price, CNY per 1M tokens) so cost is shown immediately; the note states it is a reference, not a live bill, and it stays editable in Settings.
- `POST /token-manager/api/live`, `POST /token-manager/api/prices/reference`, `POST /token-manager/api/prices/apply-reference`; 4 new unit tests (220 total).
- Live overlay screenshot in `docs/screenshots/12-live-overlay.png`.

### Notes
- "Saved tokens" is an estimate derived from compressed blob bytes (4 bytes ≈ 1 token) and is labelled as such.
- No account-billing API is exposed to plugins, so reference prices come from DeepSeek's public price list; operators can overwrite them with their own bill prices.

## 1.0.0 — 2026-11-01（首个稳定版）

### Phase 1 · Token 只读监控 MVP
- 逐调用台账：provider/model/轮次/步骤/未命中输入/缓存命中/缓存写入/输出/合计/耗时；`(session,turn,step,attempt)` 去重，重试不重复计费。
- 任务快照与费用估算：价格表（四桶/币种/单位/生效时间），未配置价格时显示“价格未配置”。
- 中文仪表盘：今日/本会话/本任务/历史累计、缓存命中率、趋势、模型/项目/任务排行。
- CSV 导出（UTF-8 BOM + 公式注入防护）。
- 历史导入：只读解析 DSH 投影缓存（219 会话实测 0.1s），导入行不污染逐调用统计。
- 模型调用效率分析：重复读文件/重复工具/重复构建测试部署/多余确认/重复计划总结/步骤膨胀/缓存命中下降/任务成本异常（11 类发现，均可单独开关）。
- 5 类任务分类（启发式，可人工覆盖）+ 同类型历史基线（median/p80）。
- 交叉核对：逐调用汇总与官方 `tokenUsage` 投影逐字段一致（真实 49 会话验证 0 误差）。

### Phase 2 · 工具输出缓存
- 内容寻址 blob 存储（SHA-256、原子写、回读校验、去重引用、TTL/LRU 清理、一致性检查）。
- `tools/post-execute` 可逆替换：构建日志/测试输出/JSON/XML/文件列表/ZIP/文本七类摘要；默认观察模式，需手动启用自动压缩。
- `token_manager_read` 原文恢复工具（blobId 分页 / 会话内文件路径）。
- 失败回退：任何存储或摘要异常保留原始工具结果，不阻断任务。
- 工具缓存管理页 + 缓存设置区块。

### Phase 3 · 上下文去重与 KV Cache 风险（只检测）
- 上下文组成分析（按 role / source），mnemon 等来源标记为受保护。
- 重复工具内容检测与可移除量计算。
- KV Cache 风险估算（有价用成本模型，无价用 Token 代理）。
- dry-run 建议记录（`optimization_records`），不修改任何会话（日志字节级不变）。

### Phase 4 · 任务与项目管理
- 手动任务、改名、改类型/状态、多任务合并（用量数据级汇总）。
- 任务 9 段摘要（本地自动草稿 + 人工编辑）、项目 8 段摘要（版本化）。
- 任务报告 JSON/Markdown/CSV、项目摘要 JSON/Markdown 导出。
- 全程不调用模型。

### Phase 5 · UI 完善与 dsh-mnemon 兼容
- 窄屏标签横向滚动、页面级溢出收敛、帮助气泡移动端适配。
- 与 dsh-mnemon 共存验证：记忆消息受保护且哈希不变、压缩与恢复链路正常、统计口径一致、会话恢复、卸载/重装无残留。

### Phase 6 · 稳定版交付
- 发布包（zip）+ SHA-256 校验文件。
- 中文文档：README / 安装指南 / 配置指南 / 故障排查 / 版本记录 / 各阶段测试报告 / 交付说明。
- 216 项单元测试、真实历史交叉核对、真实页面验收（1600/897/390）。

### 修复记录
- 合并任务后用量未汇总（Phase 4 修复）。
- 项目摘要抽屉内联说明改为帮助图标（Phase 4/5 修复）。
- 任务表窄屏列裁切、390 标签折行（Phase 4/5 修复）。
- 上下文分析缺省会选中空 surface 会话（Phase 5 修复）。
- 多版本 schema 迁移统一为逐级幂等（v0→v4）。

### 已知限制
- 上下文分析仅支持 live 会话。
- 项目摘要的数据库结构/关键接口/用户限制需人工填写。
- 观察模式仍会保存 blob（受容量与保留天数限制）。
- mnemon 的 `mnemon_*` 工具结果不参与压缩。
- 生产 profile 安装需用户授权后执行。
