window.__ModuleLoader__.load({
  id: "dsh-token-manager",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.tsx
var index_exports = {};
__export(index_exports, {
  DashboardPage: () => DashboardPage,
  PANEL_ID: () => PANEL_ID,
  PanelIcon: () => PanelIcon,
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);
var import_react18 = require("react");

// src/shared/constants.ts
var NS = "tokenManager";
var API_PREFIX = "/token-manager/api";
var TASK_TYPES = [
  "simple-edit",
  "normal-dev",
  "complex-dev",
  "troubleshoot",
  "project-analysis"
];
var TASK_STATUSES = ["pending", "running", "completed", "paused", "failed"];
var DEFAULTS = {
  /** Master switch: capture usage records. */
  enabled: true,
  /** Analyze-only mode: never modify model context or limit calls (Phase 1). */
  observeOnly: true,
  /** Live top overlay (client half). */
  ui: { overlay: true },
  /** Per-analysis switches. */
  analytics: {
    repeatedRead: true,
    repeatedTool: true,
    repeatedBuild: true,
    repeatedTest: true,
    repeatedDeploy: true,
    confirmationRounds: true,
    repeatedPlan: true,
    repeatedSummary: true,
    stepInflation: true,
    cacheHitDrop: true,
    taskCostAnomaly: true
  },
  thresholds: {
    /** Same file read N times in one task with identical content is flagged. */
    repeatedReadCount: 2,
    /** Same tool + args + result N times. */
    repeatedToolCount: 2,
    /** Same command (normalized) N times. */
    repeatedCommandCount: 2,
    /** Assistant text length below this counts as a "short confirmation". */
    confirmationMaxChars: 240,
    confirmationRounds: 2,
    repeatedTextCount: 3,
    /** Step count above baseline p80 * factor triggers step_inflation. */
    inflationFactor: 1.5,
    /** Absolute caps for tiny tasks. */
    simpleEditCallCap: 6,
    normalDevCallCap: 15,
    /** Cache hit ratio below project median * factor triggers cache_hit_drop. */
    cacheDropFactor: 0.5,
    /** Cost anomaly factor over baseline p80. */
    costAnomalyFactor: 1.5,
    /** Minimum samples before a baseline is considered usable. */
    minBaselineSamples: 5
  },
  /** Keep raw prompt/tool text out of findings; truncate to this many chars. */
  evidenceTextLimit: 200,
  /** Notify (UI only) when a task exceeds its baseline; never blocks. */
  alertOnly: true
};
var CACHE_MODES = ["off", "observe", "on"];
var CACHE_DEFAULTS = {
  /** off = 不处理；observe = 记录与存储但不替换模型可见内容；on = 替换为摘要。 */
  mode: "observe",
  /** 小于该字节数完全不处理。 */
  minBytes: 2048,
  /** 达到该字节数才允许“选择性摘要”。 */
  selectiveBytes: 10240,
  /** 达到该字节数才允许“智能压缩”。 */
  smartBytes: 51200,
  /** 单个 blob 上限，超过则放弃缓存并保留原文。 */
  maxBlobBytes: 64 * 1024 * 1024,
  /** 缓存目录总容量上限（MB）。 */
  maxCacheMB: 512,
  /** 缓存保留天数。 */
  ttlDays: 30,
  /** 摘要中保留的首尾行数。 */
  headLines: 40,
  tailLines: 20,
  /** 每类内容的开关。 */
  types: {
    text: true,
    "build-log": true,
    "test-output": true,
    json: true,
    xml: true,
    "file-list": true,
    "zip-list": true
  }
};
var CONTEXT_MODES = ["off", "dry-run"];
var CONTEXT_PROTECTED_SOURCES = [
  "user",
  "system-prompt",
  "agent-instructions",
  "runtime-context",
  "skill-catalog",
  "time-context",
  "dsh-mnemon",
  "plugin:dsh-mnemon"
];
var CONTEXT_DEFAULTS = {
  mode: "dry-run",
  /** Only flag a duplicate when the same content appears at least this many times. */
  minOccurrences: 2,
  /** Do not analyze sessions with fewer surface nodes than this. */
  minSurfaceNodes: 4,
  /** Upper bound of candidates returned by one analysis. */
  maxCandidates: 50,
  /** Treat an optimization as risky when the invalidated suffix is larger than savings * factor. */
  riskFactor: 1.5,
  /** Cache-read price ratio used when a provider has no explicit price configured. */
  assumedCacheReadRatio: 0.1
};
var TASK_SUMMARY_FIELDS = [
  "objective",
  "completed",
  "decisions",
  "files",
  "apiChanges",
  "tests",
  "pending",
  "nextSteps",
  "tokenStats"
];
var PROJECT_SUMMARY_SECTIONS = [
  "overview",
  "architecture",
  "database",
  "apis",
  "completed",
  "status",
  "pending",
  "constraints"
];
var LIVE_POLL_MS = 5e3;
var EFFORT_LEVELS = ["off", "low", "high", "max"];
var AUTO_TASK_TYPES = ["simple-edit", "normal-dev", "complex-dev", "troubleshoot", "project-analysis"];
var AUTO_DEFAULTS = {
  /** AUTO master switch. When false the scheduler never calls model.select(). */
  enabled: false,
  /** Include child (subagent) sessions in AUTO scheduling. */
  includeSubagents: true,
  /** Initial effort per task type. Never above `maxInitial`. */
  initial: {
    "simple-edit": "off",
    "normal-dev": "low",
    "complex-dev": "low",
    troubleshoot: "low",
    "project-analysis": "low"
  },
  /** Hard cap for a task's first request: AUTO never starts at HIGH/MAX. */
  maxInitial: "low",
  /** Ladder used for step-by-step escalation (one level per decision). */
  ladder: [...EFFORT_LEVELS],
  /** Reasoning-failure count within one task that triggers one escalation step. */
  reasoningFailuresToEscalate: 2,
  /** A task touching at least this many files is complex enough to escalate on evidence. */
  filesForComplex: 3,
  /** Escalate when a still-running task reaches this many steps without progress. */
  maxStepsWithoutProgress: 40,
  /** Maximum escalation steps per task. */
  maxEscalationsPerTask: 3,
  /** Re-classify the task on every new user turn instead of reusing the previous effort. */
  resetOnNewTurn: true,
  /** Record decisions without calling model.select(). */
  monitorOnly: false,
  /** Session/event evidence is capped to keep memory bounded. */
  maxTrackedSessions: 64,
  maxEvidenceEvents: 200
};

// src/shared/language.ts
var UI_LANGUAGES = ["zh", "en", "ja", "es", "fr", "de", "ru", "pt"];
function uiLanguageForTag(tag) {
  if (typeof tag !== "string") return "en";
  const normalized = tag.trim().toLowerCase().replace(/_/g, "-");
  const primary = normalized.split("-")[0];
  if (UI_LANGUAGES.includes(primary)) return primary;
  return "en";
}
function readHarnessLocaleTag(service) {
  try {
    const candidate = service;
    if (!candidate || typeof candidate.getLocale !== "function") return null;
    const snapshot = candidate.getLocale();
    const active = snapshot?.active;
    return typeof active === "string" && active.trim() ? active.trim() : null;
  } catch {
    return null;
  }
}

// src/client/api-client.ts
var ApiError = class extends Error {
  code;
  status;
  constructor(code, message, status = 0) {
    super(message);
    this.name = "ApiError";
    this.code = code;
    this.status = status;
  }
};
function asEnvelope(value, status) {
  if (typeof value !== "object" || value === null) {
    if (status >= 200 && status < 300) throw new ApiError("bad_response", "invalid response body", status);
    throw new ApiError("http_" + String(status), "HTTP " + String(status), status);
  }
  const envelope = value;
  if (envelope.ok === true) return envelope.data;
  if (envelope.ok === false) {
    const error = envelope.error;
    throw new ApiError(error?.code ?? "error", error?.message ?? "request failed", status);
  }
  const loose = value;
  if (status >= 200 && status < 300) return loose.data ?? value;
  throw new ApiError("http_" + String(status), "HTTP " + String(status), status);
}
async function post(path, body, signal) {
  let response;
  try {
    response = await fetch(API_PREFIX + "/" + path, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body ?? {}),
      credentials: "same-origin",
      cache: "no-store",
      signal
    });
  } catch (error) {
    if (error?.name === "AbortError") throw error;
    throw new ApiError("network", "network error");
  }
  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }
  return asEnvelope(payload, response.status);
}
async function get(path, signal) {
  let response;
  try {
    response = await fetch(API_PREFIX + "/" + path, {
      method: "GET",
      credentials: "same-origin",
      cache: "no-store",
      signal
    });
  } catch (error) {
    if (error?.name === "AbortError") throw error;
    throw new ApiError("network", "network error");
  }
  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }
  return asEnvelope(payload, response.status);
}
function pickNumber(value) {
  return typeof value === "number" && Number.isFinite(value) ? value : Number(value) || 0;
}
function exportFileName(now = /* @__PURE__ */ new Date()) {
  const pad = (n) => String(n).padStart(2, "0");
  return "token-calls-" + String(now.getFullYear()) + pad(now.getMonth() + 1) + pad(now.getDate()) + "-" + pad(now.getHours()) + pad(now.getMinutes()) + ".csv";
}
function createBaseApi() {
  return {
    overview: (body, signal) => post("overview", body, signal),
    calls: (body, signal) => post("calls", body, signal),
    tasks: (body, signal) => post("tasks", body, signal),
    taskReport: (taskId, signal) => post("task-report", { taskId }, signal),
    findings: (body, signal) => post("findings", body, signal),
    baselines: (body, signal) => post("baselines", body, signal),
    prices: (signal) => post("prices", {}, signal),
    savePrice: async (price, signal) => post("prices/update", price, signal),
    deletePrice: async (id, signal) => {
      const result = await post("prices/delete", { id }, signal);
      if (typeof result === "number") return result;
      return pickNumber(result?.deleted ?? 0);
    },
    settings: (signal) => post("settings", {}, signal),
    updateSettings: (patch, signal) => post("settings/update", patch, signal),
    resetSettings: (signal) => post("settings/update", { reset: true }, signal),
    sessions: async (limit, signal) => {
      const rows = await post("sessions", { limit: limit ?? 50 }, signal);
      return Array.isArray(rows) ? rows : [];
    },
    live: (signal, sessionId) => post("live", sessionId ? { sessionId } : {}, signal),
    benefit: (sessionId, signal) => post("benefit", sessionId ? { sessionId } : {}, signal),
    referencePrices: (signal) => post("prices/reference", {}, signal),
    applyReferencePrices: (signal) => post("prices/apply-reference", {}, signal),
    runImport: (body, signal) => post("import", body, signal),
    health: (signal) => post("health", {}, signal),
    exportCallsUrl: (query) => {
      const params = new URLSearchParams();
      const source = query ?? {};
      if (typeof source.from === "number") params.set("from", String(source.from));
      if (typeof source.to === "number") params.set("to", String(source.to));
      if (source.model) params.set("model", source.model);
      if (source.taskId) params.set("taskId", source.taskId);
      if (source.sessionId) params.set("sessionId", source.sessionId);
      if (source.onlyFlagged) params.set("onlyFlagged", "1");
      const suffix = params.toString();
      return API_PREFIX + "/export/calls.csv" + (suffix ? "?" + suffix : "");
    }
  };
}
function looseRecord(value) {
  return typeof value === "object" && value !== null ? value : {};
}
function looseNumber(value) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return 0;
}
function looseString(value) {
  return typeof value === "string" && value.length > 0 ? value : null;
}
function looseBoolean(value) {
  return value === true || value === 1 || value === "1" || value === "true";
}
function normalizeCacheEntry(value) {
  const row = looseRecord(value);
  const compressed = row.compressedSize;
  return {
    id: typeof row.id === "number" ? row.id : String(row.id ?? ""),
    toolName: looseString(row.toolName) ?? looseString(row.tool) ?? "unknown",
    originalSize: looseNumber(row.originalSize),
    compressedSize: compressed === null || compressed === void 0 ? null : looseNumber(compressed),
    compressionType: looseString(row.compressionType),
    mode: looseString(row.mode) ?? "observe",
    sessionId: looseString(row.sessionId),
    createdAt: looseNumber(row.createdAt),
    recoverable: looseBoolean(row.recoverable),
    blobId: looseString(row.blobId),
    contentType: looseString(row.contentType),
    hash: looseString(row.hash),
    summary: looseString(row.summary)
  };
}
var cacheMethods = {
  cacheList: async (body, signal) => {
    const raw = await post("cache/list", body, signal);
    const record = looseRecord(raw);
    const rowsRaw = Array.isArray(record.rows) ? record.rows : Array.isArray(raw) ? raw : [];
    const rows = rowsRaw.map(normalizeCacheEntry);
    const total = looseNumber(record.total);
    return { total: total > 0 ? total : rows.length, rows };
  },
  cacheStats: async (signal) => {
    const record = looseRecord(await post("cache/stats", {}, signal));
    return {
      blobs: looseNumber(record.blobs),
      totalOriginalBytes: looseNumber(record.totalOriginalBytes),
      totalCompressedBytes: looseNumber(record.totalCompressedBytes),
      savedBytes: looseNumber(record.savedBytes),
      dedupeCount: looseNumber(record.dedupeCount),
      missingBlobs: looseNumber(record.missingBlobs),
      usageBytes: looseNumber(record.usageBytes)
    };
  },
  cacheRead: async (body, signal) => {
    const record = looseRecord(await post("cache/read", body, signal));
    const next = record.nextOffset;
    return {
      blobId: looseString(record.blobId) ?? body.blobId,
      content: typeof record.content === "string" ? record.content : "",
      offset: looseNumber(record.offset),
      totalBytes: looseNumber(record.totalBytes),
      nextOffset: typeof next === "number" && Number.isFinite(next) ? next : null
    };
  },
  cacheVerify: async (signal) => {
    const record = looseRecord(await post("cache/verify", {}, signal));
    return {
      missingFiles: looseNumber(record.missingFiles),
      orphanFiles: looseNumber(record.orphanFiles),
      hashMismatch: looseNumber(record.hashMismatch),
      repaired: looseNumber(record.repaired)
    };
  },
  cacheClear: async (signal) => {
    const record = looseRecord(await post("cache/clear", {}, signal));
    return { removed: looseNumber(record.removed), freedBytes: looseNumber(record.freedBytes) };
  }
};
function createApi() {
  return Object.assign(createBaseApi(), cacheMethods, contextMethods, phase4Methods, autoMethods, budgetMethods, detourMethods);
}
function normalizeMetricList(value) {
  if (Array.isArray(value)) {
    return value.map((item) => {
      const row = looseRecord(item);
      return { key: looseString(row.key) ?? looseString(row.name) ?? "unknown", value: looseNumber(row.value) };
    }).filter((item) => item.value > 0).sort((left, right) => right.value - left.value);
  }
  const record = looseRecord(value);
  return Object.keys(record).map((key) => ({ key, value: looseNumber(record[key]) })).filter((item) => item.value > 0).sort((left, right) => right.value - left.value);
}
function normalizeOccurrence(value) {
  const row = looseRecord(value);
  const turn = row.turn;
  const step = row.step;
  return {
    seq: looseNumber(row.seq),
    turn: typeof turn === "number" ? turn : null,
    step: typeof step === "number" ? step : null,
    role: looseString(row.role) ?? "unknown",
    source: looseString(row.source) ?? "unknown",
    tokens: looseNumber(row.tokens),
    bytes: looseNumber(row.bytes)
  };
}
function normalizeCacheRisk(value) {
  const row = looseRecord(value);
  const changePoint = row.changePointSeq;
  const extra = row.extraCost;
  const saving = row.savingCost;
  const verdict = looseString(row.verdict) ?? (looseBoolean(row.risky) ? "risky" : "unknown");
  return {
    changePointSeq: typeof changePoint === "number" ? changePoint : null,
    invalidatedTokens: looseNumber(row.invalidatedTokens),
    extraCost: typeof extra === "number" ? extra : null,
    savingCost: typeof saving === "number" ? saving : null,
    risky: looseBoolean(row.risky) || verdict === "risky",
    verdict,
    reason: looseString(row.reason) ?? ""
  };
}
function normalizeCandidate(value) {
  const row = looseRecord(value);
  const occurrencesRaw = Array.isArray(row.occurrences) ? row.occurrences : [];
  return {
    kind: looseString(row.kind) ?? "unknown",
    contentHash: looseString(row.contentHash),
    subject: looseString(row.subject) ?? looseString(row.toolName) ?? "\u2014",
    occurrences: occurrencesRaw.map(normalizeOccurrence),
    removableTokens: looseNumber(row.removableTokens),
    cacheRisk: normalizeCacheRisk(row.cacheRisk),
    recommend: looseBoolean(row.recommend),
    note: looseString(row.note)
  };
}
function normalizeAnalysis(value) {
  const row = looseRecord(value);
  const surface = looseRecord(row.surface);
  const totals = looseRecord(row.totals);
  const candidatesRaw = Array.isArray(row.candidates) ? row.candidates : [];
  return {
    found: looseBoolean(row.found),
    sessionId: looseString(row.sessionId),
    surface: {
      nodes: looseNumber(surface.nodes),
      tokens: looseNumber(surface.tokens),
      byRole: normalizeMetricList(surface.byRole),
      bySource: normalizeMetricList(surface.bySource)
    },
    candidates: candidatesRaw.map(normalizeCandidate),
    totals: {
      candidateCount: looseNumber(totals.candidateCount),
      potentialSavingsTokens: looseNumber(totals.potentialSavingsTokens),
      riskyCount: looseNumber(totals.riskyCount)
    },
    mode: looseString(row.mode) ?? "dry-run",
    readOnly: row.readOnly === void 0 ? true : looseBoolean(row.readOnly)
  };
}
var contextMethods = {
  contextAnalyze: async (body, signal) => {
    return normalizeAnalysis(await post("context/analyze", body, signal));
  },
  contextOptimize: async (body, signal) => {
    const record = looseRecord(await post("context/optimize", body, signal));
    return {
      recorded: looseNumber(record.recorded),
      analysis: record.analysis === void 0 || record.analysis === null ? null : normalizeAnalysis(record.analysis)
    };
  },
  optimizationsList: async (body, signal) => {
    const raw = await post("optimizations/list", body, signal);
    const record = looseRecord(raw);
    const rowsRaw = Array.isArray(record.rows) ? record.rows : Array.isArray(raw) ? raw : [];
    const rows = rowsRaw.map((item) => {
      const row = looseRecord(item);
      return {
        id: typeof row.id === "number" ? row.id : String(row.id ?? ""),
        createdAt: looseNumber(row.createdAt),
        optimizationType: looseString(row.optimizationType) ?? "unknown",
        originalTokensEstimated: looseNumber(row.originalTokensEstimated),
        optimizedTokensEstimated: looseNumber(row.optimizedTokensEstimated),
        estimatedSavings: looseNumber(row.estimatedSavings),
        verified: looseBoolean(row.verified),
        status: looseString(row.status) ?? "dry-run",
        cacheImpact: looseString(row.cacheImpact)
      };
    });
    const total = looseNumber(record.total);
    return { total: total > 0 ? total : rows.length, rows };
  },
  contextStats: async (signal) => {
    return looseRecord(await post("context/stats", {}, signal));
  }
};
function normalizeSummary(value) {
  const record = looseRecord(value);
  const out = {};
  for (const [key, item] of Object.entries(record)) {
    if (typeof item === "string") out[key] = item;
    else if (item === null || item === void 0) out[key] = "";
    else out[key] = String(item);
  }
  return out;
}
function normalizeTaskRow(value) {
  const row = looseRecord(value);
  return {
    id: looseString(row.id) ?? "",
    sessionId: looseString(row.sessionId) ?? "",
    projectId: looseString(row.projectId) ?? "",
    taskName: looseString(row.taskName) ?? "",
    taskType: looseString(row.taskType) ?? "normal-dev",
    taskTypeSource: looseString(row.taskTypeSource) ?? "heuristic",
    status: looseString(row.status) ?? "pending",
    origin: looseString(row.origin) ?? "auto",
    turn: typeof row.turn === "number" ? row.turn : null,
    startedAt: looseNumber(row.startedAt),
    endedAt: typeof row.endedAt === "number" ? row.endedAt : null,
    startSnapshot: looseString(row.startSnapshot),
    endSnapshot: looseString(row.endSnapshot),
    summary: looseString(row.summary),
    interference: looseNumber(row.interference),
    firstPrompt: looseString(row.firstPrompt)
  };
}
function normalizeTaskDetail(value) {
  const row = looseRecord(value);
  if (Object.keys(row).length === 0) return null;
  const metrics = looseRecord(row.metrics);
  const callsRaw = Array.isArray(row.calls) ? row.calls : [];
  const writesRaw = Array.isArray(row.writes) ? row.writes : [];
  const findingsRaw = Array.isArray(row.findings) ? row.findings : [];
  return {
    task: normalizeTaskRow(row.task),
    metrics: {
      calls: looseNumber(metrics.calls),
      inputTokens: looseNumber(metrics.inputTokens),
      cacheReadTokens: looseNumber(metrics.cacheReadTokens),
      cacheWriteTokens: looseNumber(metrics.cacheWriteTokens),
      outputTokens: looseNumber(metrics.outputTokens),
      totalTokens: looseNumber(metrics.totalTokens),
      cost: typeof metrics.cost === "number" ? metrics.cost : null,
      durationMs: typeof metrics.durationMs === "number" ? metrics.durationMs : null,
      toolCalls: looseNumber(metrics.toolCalls)
    },
    calls: callsRaw.map((item) => {
      const call = looseRecord(item);
      return {
        id: typeof call.id === "number" ? call.id : String(call.id ?? ""),
        ts: looseNumber(call.ts),
        turn: looseNumber(call.turn),
        step: looseNumber(call.step),
        provider: looseString(call.provider),
        model: looseString(call.model),
        inputTokens: looseNumber(call.inputTokens),
        cacheReadTokens: looseNumber(call.cacheReadTokens),
        cacheWriteTokens: looseNumber(call.cacheWriteTokens),
        outputTokens: looseNumber(call.outputTokens),
        totalTokens: looseNumber(call.totalTokens),
        durationMs: typeof call.durationMs === "number" ? call.durationMs : null,
        cost: typeof call.cost === "number" ? call.cost : null
      };
    }),
    writes: writesRaw.map((item) => {
      const write = looseRecord(item);
      return {
        toolName: looseString(write.toolName) ?? "unknown",
        targetPath: looseString(write.targetPath),
        command: looseString(write.command),
        count: looseNumber(write.count)
      };
    }),
    findings: findingsRaw.map((item) => {
      const finding = looseRecord(item);
      return {
        id: typeof finding.id === "number" ? finding.id : void 0,
        sessionId: looseString(finding.sessionId) ?? "",
        taskId: looseString(finding.taskId),
        kind: looseString(finding.kind) ?? "step_inflation",
        severity: looseString(finding.severity) ?? "info",
        subject: looseString(finding.subject) ?? "",
        detail: looseString(finding.detail) ?? "",
        evidence: looseString(finding.evidence) ?? "",
        createdAt: looseNumber(finding.createdAt)
      };
    }),
    summary: normalizeSummary(row.summary),
    summaryEdited: looseBoolean(row.summaryEdited)
  };
}
function normalizeProjectItem(value) {
  const row = looseRecord(value);
  return {
    projectId: looseString(row.projectId) ?? "",
    sessions: looseNumber(row.sessions),
    tasks: looseNumber(row.tasks),
    calls: looseNumber(row.calls),
    totalTokens: looseNumber(row.totalTokens),
    cost: typeof row.cost === "number" ? row.cost : null,
    lastActivity: typeof row.lastActivity === "number" ? row.lastActivity : null,
    hasSummary: looseBoolean(row.hasSummary),
    summaryUpdatedAt: typeof row.summaryUpdatedAt === "number" ? row.summaryUpdatedAt : null
  };
}
function normalizeProjectRecord(value) {
  const row = looseRecord(value);
  if (Object.keys(row).length === 0) return null;
  return {
    projectId: looseString(row.projectId) ?? "",
    version: looseNumber(row.version),
    summary: normalizeSummary(row.summary),
    createdAt: looseNumber(row.createdAt),
    updatedAt: looseNumber(row.updatedAt)
  };
}
function normalizeExport(value, fallbackName, fallbackType) {
  const row = looseRecord(value);
  const content = typeof row.content === "string" ? row.content : JSON.stringify(value ?? {}, null, 2);
  return {
    filename: looseString(row.filename) ?? fallbackName,
    contentType: looseString(row.contentType) ?? fallbackType,
    content
  };
}
function exportFallbacks(format) {
  if (format === "json") return { name: "export.json", type: "application/json;charset=utf-8" };
  if (format === "markdown") return { name: "export.md", type: "text/markdown;charset=utf-8" };
  return { name: "export.csv", type: "text/csv;charset=utf-8" };
}
var phase4Methods = {
  createTask: async (body, signal) => {
    return normalizeTaskRow(await post("tasks/create", body, signal));
  },
  updateTask: async (id, patch, signal) => {
    return normalizeTaskRow(await post("tasks/update", { id, ...patch }, signal));
  },
  mergeTasks: async (body, signal) => {
    const raw = await post("tasks/merge", body, signal);
    const record = looseRecord(raw);
    const task = record.task ?? raw;
    const normalized = normalizeTaskRow(task);
    return normalized.id ? normalized : null;
  },
  taskDetail: async (id, signal) => {
    return normalizeTaskDetail(await post("tasks/detail", { id }, signal));
  },
  updateTaskSummary: async (id, summary, signal) => {
    return normalizeTaskDetail(await post("tasks/summary/update", { id, summary }, signal));
  },
  exportTask: async (id, format, signal) => {
    const fallback = exportFallbacks(format);
    return normalizeExport(
      await post("tasks/export", { id, format }, signal),
      "task-" + id + "." + (format === "markdown" ? "md" : format),
      fallback.type
    );
  },
  projectsList: async (signal) => {
    const raw = await post("projects/list", {}, signal);
    const record = looseRecord(raw);
    const rows = Array.isArray(raw) ? raw : Array.isArray(record.rows) ? record.rows : Array.isArray(record.projects) ? record.projects : [];
    return rows.map(normalizeProjectItem);
  },
  projectSummary: async (projectId, signal) => {
    const raw = await post("projects/summary", { projectId }, signal);
    const record = looseRecord(raw);
    return {
      record: normalizeProjectRecord(record.record),
      draft: normalizeSummary(record.draft),
      stats: record.stats === void 0 || record.stats === null ? null : normalizeProjectItem(record.stats)
    };
  },
  updateProjectSummary: async (projectId, summary, signal) => {
    const raw = await post("projects/summary/update", { projectId, summary }, signal);
    return normalizeProjectRecord(looseRecord(raw).record ?? raw) ?? {
      projectId,
      version: 0,
      summary,
      createdAt: 0,
      updatedAt: 0
    };
  },
  exportProject: async (projectId, format, signal) => {
    const fallback = exportFallbacks(format);
    return normalizeExport(
      await post("projects/export", { projectId, format }, signal),
      "project." + (format === "markdown" ? "md" : "json"),
      fallback.type
    );
  }
};
function stringArray(value) {
  return Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
}
function normalizeAutoEffort(value) {
  const effort = looseString(value);
  return effort === "off" || effort === "low" || effort === "high" || effort === "max" ? effort : "off";
}
var AUTO_ACTIONS = ["classify", "escalate", "hold", "reset", "manual-exit", "skip"];
function normalizeAutoDecision(value) {
  const record = looseRecord(value);
  const actionRaw = looseString(record.action);
  const action = AUTO_ACTIONS.includes(actionRaw ?? "") ? actionRaw : "skip";
  const evidenceRaw = looseRecord(record.evidence);
  const evidence = typeof record.evidence === "object" && record.evidence !== null ? {
    files: stringArray(evidenceRaw.files),
    tools: stringArray(evidenceRaw.tools),
    failures: looseNumber(evidenceRaw.failures),
    environmentFailures: looseNumber(evidenceRaw.environmentFailures),
    reasoningFailures: looseNumber(evidenceRaw.reasoningFailures),
    failureKinds: stringArray(evidenceRaw.failureKinds),
    steps: looseNumber(evidenceRaw.steps),
    signals: stringArray(evidenceRaw.signals)
  } : null;
  return {
    id: looseNumber(record.id),
    ts: looseNumber(record.ts),
    sessionId: looseString(record.sessionId) ?? "",
    turn: typeof record.turn === "number" ? record.turn : null,
    step: typeof record.step === "number" ? record.step : null,
    taskType: looseString(record.taskType),
    fromEffort: looseString(record.fromEffort),
    toEffort: normalizeAutoEffort(record.toEffort),
    stage: looseNumber(record.stage),
    action,
    reasons: stringArray(record.reasons),
    evidence,
    applied: looseBoolean(record.applied)
  };
}
function normalizeAutoStatus(value) {
  const record = looseRecord(value);
  const modeRaw = looseString(record.mode);
  const mode = modeRaw === "auto" || modeRaw === "manual" || modeRaw === "off" ? modeRaw : "off";
  const currentRaw = looseRecord(record.current);
  const currentProvider = looseString(currentRaw.provider);
  const currentModel = looseString(currentRaw.model);
  const current = currentProvider && currentModel ? { provider: currentProvider, model: currentModel, effort: looseString(currentRaw.effort) } : null;
  const taskRaw = looseRecord(record.task);
  const task = typeof record.task === "object" && record.task !== null ? {
    type: looseString(taskRaw.type) ?? "normal-dev",
    stage: looseNumber(taskRaw.stage),
    effort: looseString(taskRaw.effort) ?? "off",
    confidence: looseNumber(taskRaw.confidence),
    reasons: stringArray(taskRaw.reasons)
  } : null;
  return {
    enabled: looseBoolean(record.enabled),
    sessionId: looseString(record.sessionId),
    mode,
    current,
    supportedEfforts: stringArray(record.supportedEfforts),
    task,
    lastDecision: record.lastDecision === void 0 || record.lastDecision === null ? null : normalizeAutoDecision(record.lastDecision),
    estimates: looseBoolean(record.estimates)
  };
}
function normalizeAutoClassification(value) {
  const record = looseRecord(value);
  const signals = looseRecord(record.signals);
  return {
    taskType: looseString(record.taskType) ?? "normal-dev",
    effort: normalizeAutoEffort(record.effort) === "high" || normalizeAutoEffort(record.effort) === "max" ? "low" : normalizeAutoEffort(record.effort),
    confidence: looseNumber(record.confidence),
    reasons: stringArray(record.reasons),
    signals: {
      length: looseNumber(signals.length),
      files: looseNumber(signals.files),
      modules: looseNumber(signals.modules),
      keywords: stringArray(signals.keywords),
      intent: looseString(signals.intent) ?? "",
      isSubagent: looseBoolean(signals.isSubagent)
    }
  };
}
function copyOptionalFields(target, source, keys) {
  for (const key of keys) {
    const value = source[key];
    if (typeof value === "number" || typeof value === "string") target[key] = value;
  }
}
var AUTO_BUCKET_OPTIONAL_FIELDS = ["cacheReadTokens", "reasoningEstimatedTokens", "reasoningSource", "reasoningReported"];
function normalizeAutoModeBucket(value, mode) {
  const record = looseRecord(value);
  const bucket = {
    mode,
    calls: looseNumber(record.calls),
    tasks: looseNumber(record.tasks),
    inputTokens: looseNumber(record.inputTokens),
    outputTokens: looseNumber(record.outputTokens),
    reasoningTokens: typeof record.reasoningTokens === "number" ? record.reasoningTokens : null,
    totalTokens: looseNumber(record.totalTokens),
    cost: typeof record.cost === "number" ? record.cost : null,
    successRate: typeof record.successRate === "number" ? record.successRate : null,
    avgTokensPerTask: typeof record.avgTokensPerTask === "number" ? record.avgTokensPerTask : null
  };
  copyOptionalFields(bucket, record, AUTO_BUCKET_OPTIONAL_FIELDS);
  return bucket;
}
function normalizeAutoEffortBucket(value) {
  const record = looseRecord(value);
  const bucket = {
    effort: looseString(record.effort) ?? "off",
    calls: looseNumber(record.calls),
    inputTokens: looseNumber(record.inputTokens),
    outputTokens: looseNumber(record.outputTokens),
    reasoningTokens: typeof record.reasoningTokens === "number" ? record.reasoningTokens : null,
    cacheReadTokens: looseNumber(record.cacheReadTokens),
    totalTokens: looseNumber(record.totalTokens),
    cost: typeof record.cost === "number" ? record.cost : null,
    tasks: looseNumber(record.tasks)
  };
  copyOptionalFields(bucket, record, AUTO_BUCKET_OPTIONAL_FIELDS);
  return bucket;
}
function normalizeAutoSummary(value) {
  const outer = looseRecord(value);
  const record = looseRecord(outer.summary ?? outer);
  const estimatesRaw = record.estimates;
  return {
    generatedAt: looseNumber(record.generatedAt) || Date.now(),
    auto: normalizeAutoModeBucket(record.auto, "auto"),
    manual: normalizeAutoModeBucket(record.manual, "manual"),
    byEffort: Array.isArray(record.byEffort) ? record.byEffort.map(normalizeAutoEffortBucket) : [],
    decisions: looseNumber(record.decisions),
    escalations: looseNumber(record.escalations),
    applied: looseNumber(record.applied),
    monitorOnly: looseNumber(record.monitorOnly),
    // 契约目前是 boolean；若后续扩展为 { reasoningEstimatedTokens, ... } 对象也视为含估算值。
    estimates: looseBoolean(estimatesRaw) || typeof estimatesRaw === "object" && estimatesRaw !== null,
    notes: stringArray(record.notes)
  };
}
var autoMethods = {
  autoStatus: async (sessionId, signal) => {
    const query = sessionId ? "?sessionId=" + encodeURIComponent(sessionId) : "";
    const raw = await get("auto/status" + query, signal);
    const record = looseRecord(raw);
    return normalizeAutoStatus(record.status !== void 0 && record.status !== null ? record.status : raw);
  },
  autoEnable: async (enabled, signal) => {
    const raw = await post("auto/enable", { enabled }, signal);
    const record = looseRecord(raw);
    const statusRaw = record.status !== void 0 && record.status !== null ? record.status : record.mode !== void 0 ? raw : null;
    return {
      enabled: typeof record.enabled === "boolean" ? record.enabled : enabled,
      status: statusRaw === null ? null : normalizeAutoStatus(statusRaw)
    };
  },
  autoManual: async (sessionId, signal) => {
    const record = looseRecord(await post("auto/manual", { sessionId }, signal));
    return { manual: record.manual === void 0 ? true : looseBoolean(record.manual) };
  },
  autoClassify: async (text, signal) => {
    return normalizeAutoClassification(await post("auto/classify", { text }, signal));
  },
  autoDecisions: async (query, signal) => {
    const params = new URLSearchParams();
    if (query?.sessionId) params.set("sessionId", query.sessionId);
    if (typeof query?.limit === "number") params.set("limit", String(query.limit));
    const suffix = params.toString();
    const raw = await get("auto/decisions" + (suffix ? "?" + suffix : ""), signal);
    const record = looseRecord(raw);
    const rows = Array.isArray(raw) ? raw : Array.isArray(record.rows) ? record.rows : Array.isArray(record.decisions) ? record.decisions : [];
    return rows.map(normalizeAutoDecision);
  },
  autoSummary: async (signal) => {
    return normalizeAutoSummary(await get("auto/summary", signal));
  }
};
var budgetMethods = {
  budgetOverview: async (input, signal) => {
    const query = input?.sessionId ? "?sessionId=" + encodeURIComponent(input.sessionId) : "";
    return get("budget/overview" + query, signal);
  },
  budgetUpdateBudget: async (budget, signal) => {
    const raw = await post("budget/settings/update", { budget }, signal);
    return raw.settings;
  },
  budgetResolveGate: async (input, signal) => {
    return post("budget/gate/resolve", input, signal);
  }
};
var detourMethods = {
  detourOverview: async (input, signal) => {
    const query = input?.sessionId ? "?sessionId=" + encodeURIComponent(input.sessionId) : "";
    return get("detour/overview" + query, signal);
  },
  detourUpdateSettings: async (settings, signal) => {
    const raw = await post("detour/settings/update", { settings }, signal);
    return raw.settings;
  },
  detourResolveGate: async (input, signal) => {
    return post("detour/gate/resolve", input, signal);
  }
};

// src/client/components.tsx
var import_react2 = require("react");

// src/client/i18n.ts
var import_react = require("react");

// locale/zh.json
var zh_default = {
  panel: {
    label: "\u667A\u63A7\u5F15\u64CE ControlX",
    title: "\u667A\u63A7\u5F15\u64CE ControlX \xB7 AI \u8D44\u6E90\u4F18\u5316\u5F15\u64CE",
    help: "\u667A\u63A7\u5F15\u64CE ControlX \u76D1\u63A7 Token \u7528\u91CF\u3001\u81EA\u52A8\u9009\u62E9\u63A8\u7406\u6863\u4F4D\uFF08AUTO\uFF09\u3001\u538B\u7F29\u4E0E\u590D\u7528\u5DE5\u5177\u8F93\u51FA\u3001\u5206\u6790\u6210\u672C\u4E0E\u6D6A\u8D39\uFF1B\u6570\u636E\u5168\u90E8\u4FDD\u5B58\u5728\u672C\u5730\u3002",
    localStatus: "\u672C\u5730\u8FD0\u884C"
  },
  tabs: {
    label: "\u6807\u7B7E",
    overview: "\u603B\u89C8",
    calls: "\u8C03\u7528\u660E\u7EC6",
    tasks: "\u4EFB\u52A1",
    report: "\u6210\u672C\u5206\u6790",
    settings: "\u8BBE\u7F6E",
    cache: "\u5DE5\u5177\u7F13\u5B58",
    context: "\u4E0A\u4E0B\u6587\u5206\u6790",
    budget: "\u9884\u7B97"
  },
  common: {
    all: "\u5168\u90E8",
    allTasks: "\u5168\u90E8\u4EFB\u52A1",
    analysisOnly: "\u53EA\u8BFB\u76D1\u63A7",
    callsShort: "\u6B21\u8C03\u7528",
    cancel: "\u53D6\u6D88",
    delete: "\u5220\u9664",
    edit: "\u7F16\u8F91",
    exportCsv: "\u5BFC\u51FA CSV",
    help: "\u8BF4\u660E",
    loading: "\u52A0\u8F7D\u4E2D\u2026",
    next: "\u4E0B\u4E00\u9875",
    noPrice: "\u4EF7\u683C\u672A\u914D\u7F6E",
    prev: "\u4E0A\u4E00\u9875",
    refresh: "\u5237\u65B0",
    retry: "\u91CD\u8BD5",
    rows: "\u884C",
    save: "\u4FDD\u5B58",
    saved: "\u5DF2\u4FDD\u5B58",
    saving: "\u4FDD\u5B58\u4E2D\u2026",
    sessions: "\u4F1A\u8BDD",
    unknown: "\u672A\u77E5",
    untitled: "\u672A\u547D\u540D\u4EFB\u52A1"
  },
  error: {
    generic: "\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5",
    network: "\u7F51\u7EDC\u4E0D\u53EF\u7528\uFF0C\u8BF7\u68C0\u67E5\u672C\u5730\u670D\u52A1\u662F\u5426\u5728\u8FD0\u884C"
  },
  footer: {
    poweredBy: "Powered by \u667A\u777F",
    copyright: "\xA9 2026 \u667A\u777F\u79D1\u6280"
  },
  chart: {
    empty: "\u6682\u65E0\u6570\u636E",
    trend: "Token \u8D8B\u52BF\u56FE",
    calls: "\u6BCF\u65E5\u8C03\u7528\u6B21\u6570\u56FE",
    share: "\u5360\u6BD4\u5206\u5E03\u56FE"
  },
  overview: {
    rangeLabel: "\u7EDF\u8BA1\u8303\u56F4",
    range: {
      today: "\u4ECA\u65E5",
      session: "\u672C\u4F1A\u8BDD",
      task: "\u672C\u4EFB\u52A1",
      all: "\u5168\u90E8"
    },
    cards: {
      todayTokens: "\u4ECA\u65E5 Token",
      sessionTokens: "\u672C\u4F1A\u8BDD Token",
      taskTokens: "\u672C\u4EFB\u52A1 Token",
      cacheHitRate: "\u7F13\u5B58\u547D\u4E2D\u7387",
      missInput: "\u672A\u547D\u4E2D\u8F93\u5165",
      output: "\u8F93\u51FA Token",
      calls: "\u8C03\u7528\u6B21\u6570",
      cost: "\u4F30\u7B97\u8D39\u7528",
      findings: "\u5F02\u5E38\u6570\u91CF",
      allTime: "\u5386\u53F2\u7D2F\u8BA1 Token"
    },
    help: {
      todayTokens: "\u4ECA\u65E5 0 \u70B9\u8D77\u7684 Token \u5408\u8BA1\uFF08\u56DB\u6876\u4E4B\u548C\uFF09\u3002",
      sessionTokens: "\u5F53\u524D\u6D3B\u8DC3\u4F1A\u8BDD\u7684 Token \u5408\u8BA1\uFF1B\u5BBF\u4E3B\u672A\u63D0\u4F9B\u4F1A\u8BDD ID \u65F6\u53D6\u6700\u8FD1\u6D3B\u8DC3\u4F1A\u8BDD\u3002",
      taskTokens: "\u6700\u8FD1\u4E00\u4E2A turn\uFF08\u81EA\u52A8\u4EFB\u52A1\uFF09\u7684 Token \u5408\u8BA1\u3002",
      cacheHitRate: "\u7F13\u5B58\u547D\u4E2D\u7387 = \u7F13\u5B58\u547D\u4E2D Token \xF7\uFF08\u7F13\u5B58\u547D\u4E2D + \u672A\u547D\u4E2D\u8F93\u5165\uFF09\u3002",
      missInput: "\u672A\u547D\u4E2D\u8F93\u5165\u7684 Token\uFF1A\u672C\u6B21\u8BF7\u6C42\u5B9E\u9645\u65B0\u589E\u53D1\u9001\u3001\u6CA1\u6709\u547D\u4E2D\u7F13\u5B58\u7684\u90E8\u5206\u3002",
      output: "\u6A21\u578B\u8F93\u51FA Token \u5408\u8BA1\uFF08\u63A8\u7406 Token \u5355\u72EC\u7EDF\u8BA1\uFF0C\u4E0D\u5E76\u5165\u6B64\u5904\uFF09\u3002",
      calls: "\u8BE5\u8303\u56F4\u5185\u7684\u6A21\u578B\u8C03\u7528\u6B21\u6570\uFF08\u6309 turn/step \u53BB\u91CD\u540E\u7684\u6700\u7EC8\u8BB0\u5F55\uFF09\u3002",
      cost: "\u6309\u300C\u8BBE\u7F6E \u2192 \u4EF7\u683C\u8868\u300D\u7684\u5355\u4EF7\u672C\u5730\u4F30\u7B97\uFF0C\u4E0D\u662F\u771F\u5B9E\u8D26\u5355\uFF1B\u672A\u914D\u7F6E\u4EF7\u683C\u65F6\u663E\u793A\u300C\u4EF7\u683C\u672A\u914D\u7F6E\u300D\uFF0C\u4E0D\u4F1A\u7528 0 \u4EE3\u66FF\u3002",
      findings: "\u8BE5\u8303\u56F4\u5185\u4EFB\u52A1\u4EA7\u751F\u7684\u5F02\u5E38/\u53D1\u73B0\u6570\u91CF\uFF08\u91CD\u590D\u8BFB\u53D6\u3001\u91CD\u590D\u6784\u5EFA\u3001\u6B65\u9AA4\u81A8\u80C0\u3001\u6210\u672C\u5F02\u5E38\u7B49\uFF09\u3002",
      trend: "\u6309\u5929\u6C47\u603B\uFF1B\u6298\u7EBF\u4E3A Token \u5408\u8BA1\uFF0C\u67F1\u72B6\u4E3A\u8C03\u7528\u6B21\u6570\uFF0C\u53EF\u5207\u6362 7 \u5929 / 30 \u5929\u3002",
      rankModels: "\u6309\u6A21\u578B\u6C47\u603B Token \u7684\u5360\u6BD4\uFF08Top 5\uFF09\u3002",
      rankProjects: "\u6309\u9879\u76EE\u6C47\u603B Token \u6392\u884C\u3002",
      rankTasks: "\u6309\u4EFB\u52A1\u6C47\u603B Token \u6392\u884C\uFF1B\u70B9\u51FB\u4EFB\u52A1\u53EF\u8DF3\u5230\u6210\u672C\u5206\u6790\u3002",
      allTime: "\u5168\u90E8\u5386\u53F2\u7684 Token \u5408\u8BA1\uFF0C\u542B\u4ECE\u6295\u5F71\u7F13\u5B58\u5BFC\u5165\u7684\u5386\u53F2\u4F1A\u8BDD\u3002"
    },
    trend: {
      title: "\u8D8B\u52BF",
      tokens: "Token \u8D8B\u52BF",
      calls: "\u6BCF\u65E5\u8C03\u7528"
    },
    rank: {
      models: "\u6A21\u578B\u5360\u6BD4",
      projects: "\u9879\u76EE\u6392\u884C",
      tasks: "\u4EFB\u52A1\u6392\u884C"
    },
    days: {
      "7": "7 \u5929",
      "30": "30 \u5929"
    },
    empty: "\u8FD8\u6CA1\u6709\u8C03\u7528\u8BB0\u5F55\uFF0C\u4EA7\u751F\u4E00\u6B21\u6A21\u578B\u8C03\u7528\u540E\u8FD9\u91CC\u81EA\u52A8\u51FA\u73B0\u6570\u636E",
    emptyRank: "\u6682\u65E0\u6392\u884C\u6570\u636E",
    importedSessions: "\u5DF2\u5BFC\u5165 {n} \u4E2A\u5386\u53F2\u4F1A\u8BDD",
    auto: {
      title: "AUTO \u81EA\u52A8\u63A8\u7406",
      help: "AUTO \u4E0E\u624B\u52A8\u6A21\u5F0F\u7684 Token / \u8D39\u7528 / \u6210\u529F\u7387\u5BF9\u6BD4\uFF0C\u4EE5\u53CA AUTO \u51B3\u7B56\u7684\u6863\u4F4D\u5206\u5E03\uFF1Bhost \u63A5\u53E3\u672A\u5C31\u7EEA\u65F6\u663E\u793A\u7A7A\u6001\u3002"
    }
  },
  calls: {
    filter: {
      range: "\u65F6\u95F4\u8303\u56F4",
      model: "\u6A21\u578B",
      task: "\u4EFB\u52A1",
      flaggedOnly: "\u53EA\u770B\u5F02\u5E38"
    },
    range: {
      "7": "\u8FD1 7 \u5929",
      "30": "\u8FD1 30 \u5929",
      all: "\u5168\u90E8",
      today: "\u4ECA\u65E5"
    },
    table: {
      time: "\u65F6\u95F4",
      model: "\u6A21\u578B",
      task: "\u4EFB\u52A1",
      missInput: "\u672A\u547D\u4E2D\u8F93\u5165",
      cacheRead: "\u7F13\u5B58\u547D\u4E2D",
      cacheWrite: "\u7F13\u5B58\u5199\u5165",
      output: "\u8F93\u51FA",
      total: "\u5408\u8BA1",
      cost: "\u8D39\u7528",
      duration: "\u8017\u65F6",
      flag: "\u6807\u8BB0"
    },
    flagged: "\u5F02\u5E38",
    normal: "\u6B63\u5E38",
    empty: "\u8FD8\u6CA1\u6709\u8C03\u7528\u8BB0\u5F55\uFF0C\u4EA7\u751F\u4E00\u6B21\u6A21\u578B\u8C03\u7528\u540E\u81EA\u52A8\u8BB0\u5F55"
  },
  tasks: {
    filter: {
      type: "\u4EFB\u52A1\u7C7B\u578B",
      status: "\u72B6\u6001"
    },
    table: {
      name: "\u4EFB\u52A1",
      project: "\u9879\u76EE",
      type: "\u7C7B\u578B",
      status: "\u72B6\u6001",
      calls: "\u8C03\u7528",
      missInput: "\u672A\u547D\u4E2D\u8F93\u5165",
      cacheRead: "\u7F13\u5B58\u547D\u4E2D",
      cacheWrite: "\u7F13\u5B58\u5199\u5165",
      output: "\u8F93\u51FA",
      total: "\u5408\u8BA1",
      cost: "\u8D39\u7528",
      findings: "\u5F02\u5E38",
      started: "\u5F00\u59CB\u65F6\u95F4",
      select: "\u9009\u62E9"
    },
    empty: "\u8FD8\u6CA1\u6709\u4EFB\u52A1\u8BB0\u5F55\uFF0C\u53D1\u8D77\u4E00\u6B21\u5BF9\u8BDD\u540E\u81EA\u52A8\u521B\u5EFA\u4EFB\u52A1",
    help: {
      subview: "\u4EFB\u52A1\u4E0E\u9879\u76EE\u662F\u540C\u4E00\u9875\u5185\u7684\u4E24\u4E2A\u5B50\u89C6\u56FE\uFF1A\u4EFB\u52A1\u6309 turn \u81EA\u52A8\u521B\u5EFA\uFF0C\u9879\u76EE\u6309\u5DE5\u4F5C\u76EE\u5F55\u805A\u5408\uFF1B\u5207\u6362\u5B50\u89C6\u56FE\u4E0D\u4F1A\u6539\u53D8\u9876\u90E8\u7684 7 \u4E2A\u6807\u7B7E\u3002",
      create: "\u624B\u52A8\u521B\u5EFA\u4EFB\u52A1\uFF1A\u540D\u79F0\u5FC5\u586B\uFF1B\u7C7B\u578B\u51B3\u5B9A\u57FA\u7EBF\u5BF9\u6BD4\u53E3\u5F84\uFF1B\u6240\u5C5E\u4F1A\u8BDD\u9ED8\u8BA4\u6700\u8FD1\u6D3B\u8DC3\u4F1A\u8BDD\u3002",
      merge: "\u5408\u5E76\u4F1A\u628A\u9009\u4E2D\u7684\u591A\u4E2A\u4EFB\u52A1\u5F52\u5E76\u4E3A\u4E00\u4E2A\uFF0C\u8C03\u7528\u4E0E\u8D39\u7528\u7EDF\u8BA1\u968F\u4E4B\u5408\u5E76\uFF1B\u53EA\u6709\u5728\u540C\u4E00\u4F1A\u8BDD\u4E2D\u7684\u4EFB\u52A1\u624D\u5141\u8BB8\u5408\u5E76\u3002"
    },
    subview: {
      tasks: "\u4EFB\u52A1",
      projects: "\u9879\u76EE"
    },
    newTask: "\u65B0\u5EFA\u4EFB\u52A1",
    newTaskTitle: "\u65B0\u5EFA\u4EFB\u52A1",
    newTaskName: "\u4EFB\u52A1\u540D\u79F0",
    newTaskType: "\u4EFB\u52A1\u7C7B\u578B",
    newTaskSession: "\u6240\u5C5E\u4F1A\u8BDD",
    newTaskCreate: "\u521B\u5EFA",
    created: "\u4EFB\u52A1\u5DF2\u521B\u5EFA",
    merge: "\u5408\u5E76",
    mergeTitle: "\u5408\u5E76\u4EFB\u52A1",
    mergeName: "\u5408\u5E76\u540E\u540D\u79F0",
    mergeConfirm: "\u786E\u8BA4\u5408\u5E76",
    mergeSelected: "\u5DF2\u9009\u4EFB\u52A1",
    mergeHint: "\u52FE\u9009\u540C\u4E00\u4F1A\u8BDD\u7684 2 \u4E2A\u53CA\u4EE5\u4E0A\u4EFB\u52A1\u624D\u80FD\u5408\u5E76",
    merged: "\u5DF2\u5408\u5E76",
    exportReport: "\u5BFC\u51FA\u62A5\u544A",
    selectOneForExport: "\u8BF7\u5148\u52FE\u9009\u4E00\u4E2A\u4EFB\u52A1\u518D\u5BFC\u51FA",
    nameEmpty: "\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A",
    openDetail: "\u67E5\u770B\u4EFB\u52A1\u8BE6\u60C5",
    subviewLabel: "\u5B50\u89C6\u56FE",
    helpList: "\u4EFB\u52A1\u6309 turn \u81EA\u52A8\u521B\u5EFA\uFF1B\u7C7B\u578B\u4E0E\u72B6\u6001\u53EF\u76F4\u63A5\u5728\u8868\u683C\u91CC\u4FEE\u6539\uFF0C\u70B9\u51FB\u4EFB\u610F\u884C\u6253\u5F00\u8BE6\u60C5\u62BD\u5C49\uFF0C\u52FE\u9009\u4EFB\u52A1\u540E\u53EF\u5408\u5E76\u6216\u5BFC\u51FA\u62A5\u544A\u3002"
  },
  status: {
    pending: "\u5F85\u5F00\u59CB",
    running: "\u8FDB\u884C\u4E2D",
    completed: "\u5DF2\u5B8C\u6210",
    paused: "\u5DF2\u6682\u505C",
    failed: "\u5931\u8D25"
  },
  type: {
    "simple-edit": "\u7B80\u5355\u4FEE\u6539",
    "normal-dev": "\u666E\u901A\u5F00\u53D1",
    "complex-dev": "\u590D\u6742\u5F00\u53D1",
    troubleshoot: "\u6545\u969C\u6392\u67E5",
    "project-analysis": "\u9879\u76EE\u5206\u6790"
  },
  finding: {
    repeated_read: "\u91CD\u590D\u8BFB\u53D6\u540C\u4E00\u6587\u4EF6",
    repeated_tool: "\u91CD\u590D\u6267\u884C\u76F8\u540C\u5DE5\u5177",
    repeated_build: "\u91CD\u590D\u6267\u884C\u6784\u5EFA",
    repeated_test: "\u91CD\u590D\u6267\u884C\u6D4B\u8BD5",
    repeated_deploy: "\u91CD\u590D\u6267\u884C\u90E8\u7F72",
    confirmation_rounds: "\u7591\u4F3C\u591A\u8F6E\u786E\u8BA4",
    repeated_plan: "\u7591\u4F3C\u91CD\u590D\u8BA1\u5212",
    repeated_summary: "\u7591\u4F3C\u91CD\u590D\u603B\u7ED3",
    step_inflation: "\u6A21\u578B\u6B65\u9AA4\u504F\u591A",
    cache_hit_drop: "\u7F13\u5B58\u547D\u4E2D\u7387\u4E0B\u964D",
    task_cost_anomaly: "\u4EFB\u52A1\u6210\u672C\u5F02\u5E38"
  },
  severity: {
    info: "\u63D0\u793A",
    warn: "\u8B66\u544A",
    high: "\u4E25\u91CD"
  },
  report: {
    taskLabel: "\u4EFB\u52A1",
    pickTask: "\u9009\u62E9\u4EFB\u52A1",
    empty: "\u5728\u4E0A\u65B9\u9009\u62E9\u4E00\u4E2A\u4EFB\u52A1\uFF0C\u67E5\u770B\u6210\u672C\u62A5\u544A",
    notFound: "\u8BE5\u4EFB\u52A1\u6CA1\u6709\u6210\u672C\u6570\u636E",
    metrics: {
      calls: "\u8C03\u7528\u6B21\u6570",
      tokens: "Token \u5408\u8BA1",
      cost: "\u4F30\u7B97\u8D39\u7528",
      duration: "\u8017\u65F6",
      steps: "\u6A21\u578B\u6B65\u9AA4",
      toolCalls: "\u5DE5\u5177\u8C03\u7528"
    },
    percentile: {
      calls: "\u8C03\u7528\u5206\u4F4D",
      tokens: "Token \u5206\u4F4D"
    },
    help: {
      percentile: "\u4E0E\u540C\u7C7B\u578B\u4EFB\u52A1\u57FA\u7EBF\u76F8\u6BD4\u7684\u5206\u4F4D\uFF080\u2013100\uFF0C\u8D8A\u9AD8\u8D8A\u63A5\u8FD1\u6700\u8D35\u7684\u4E00\u6863\uFF09\uFF1B\u6837\u672C\u4E0D\u8DB3\u65F6\u7559\u7A7A\u3002",
      baseline: "\u540C\u9879\u76EE + \u540C\u4EFB\u52A1\u7C7B\u578B\u7684\u5DF2\u5B8C\u6210\u4EFB\u52A1\u7684\u4E2D\u4F4D\u6570\u4E0E p80\uFF1B\u6837\u672C\u5C11\u4E8E 5 \u4E2A\u65F6\u4E0D\u7ED9\u7ED3\u8BBA\u3002",
      findings: "\u53EA\u8BFB\u5206\u6790\u7ED3\u679C\uFF1A\u91CD\u590D\u8BFB\u53D6\u3001\u91CD\u590D\u6784\u5EFA/\u6D4B\u8BD5\u3001\u6B65\u9AA4\u81A8\u80C0\u3001\u7F13\u5B58\u547D\u4E2D\u4E0B\u964D\u3001\u6210\u672C\u5F02\u5E38\u7B49\uFF1B\u6BCF\u4E00\u9879\u90FD\u53EF\u5728\u8BBE\u7F6E\u91CC\u5355\u72EC\u5173\u95ED\u3002",
      topCalls: "\u8BE5\u4EFB\u52A1\u4E2D\u6210\u672C\u6700\u9AD8\u7684\u6A21\u578B\u8C03\u7528\u4EE5\u53CA\u9AD8\u6210\u672C\u539F\u56E0\uFF08\u5927\u8F93\u5165 / \u4F4E\u7F13\u5B58\u547D\u4E2D / \u9AD8\u8F93\u51FA / \u91CD\u8BD5\uFF09\u3002",
      suggestions: "\u4EC5\u5EFA\u8BAE\uFF0C\u4E0D\u4F1A\u81EA\u52A8\u6267\u884C\uFF1BPhase 1 \u4E0D\u505A\u4EFB\u4F55\u5E72\u9884\u3002"
    },
    baseline: {
      metric: "\u6307\u6807",
      median: "\u4E2D\u4F4D\u6570",
      p80: "p80",
      samples: "\u6837\u672C\u6570"
    },
    baselineInsufficient: "\u6837\u672C\u4E0D\u8DB3\uFF0C\u6682\u4E0D\u7ED9\u51FA\u57FA\u7EBF\u7ED3\u8BBA",
    baselineInsufficientShort: "\u6837\u672C\u4E0D\u8DB3",
    interference: "\u5E76\u53D1\u5E72\u6270",
    findings: "\u5F02\u5E38\u53D1\u73B0",
    noFindings: "\u6682\u65E0\u5F02\u5E38",
    topCalls: {
      turn: "\u8F6E/\u6B65",
      reason: "\u539F\u56E0"
    },
    noCalls: "\u6682\u65E0\u8C03\u7528",
    suggestions: "\u5EFA\u8BAE",
    noSuggestions: "\u6682\u65E0\u5EFA\u8BAE",
    baselineTitle: "\u57FA\u7EBF\u5BF9\u6BD4",
    topCallsTitle: "Top \u6210\u672C\u8C03\u7528",
    auto: {
      title: "AUTO vs \u624B\u52A8\u5BF9\u6BD4",
      help: "\u6309\u8C03\u7528\u8BB0\u5F55\u5F52\u5C5E\u7EDF\u8BA1 AUTO \u4E0E\u624B\u52A8\u6A21\u5F0F\u7684\u8F93\u5165 / \u8F93\u51FA / \u63A8\u7406 / \u7F13\u5B58\u547D\u4E2D Token\u3001\u8D39\u7528\u3001\u4EFB\u52A1\u6210\u529F\u7387\u4E0E\u5E73\u5747\u6BCF\u4EFB\u52A1\u6D88\u8017\uFF1B\u8D39\u7528\u4F9D\u8D56\u8BBE\u7F6E\u9875\u4EF7\u683C\u8868\uFF0C\u672A\u914D\u7F6E\u4EF7\u683C\u65F6\u663E\u793A\u300C\u4EF7\u683C\u672A\u914D\u7F6E\u300D\u3002",
      historyTitle: "\u6700\u8FD1 AUTO \u51B3\u7B56",
      historyHelp: "\u6700\u8FD1 20 \u6761 AUTO \u51B3\u7B56\uFF1A\u4F1A\u8BDD\u3001\u8F6E/\u6B65\u3001\u52A8\u4F5C\u3001\u6863\u4F4D\u53D8\u5316\u3001\u9636\u6BB5\u3001\u539F\u56E0\u4E0E\u662F\u5426\u771F\u6B63\u751F\u6548\uFF1B\u89C2\u5BDF\u6A21\u5F0F\u4E0B applied \u663E\u793A\u300C\u4EC5\u8BB0\u5F55\u300D\u3002",
      globalHint: "\u672A\u9009\u62E9\u4EFB\u52A1\uFF1A\u4EE5\u4E0B\u4E3A AUTO \u5168\u5C40\u5BF9\u6BD4"
    }
  },
  settings: {
    savedState: "\u4FDD\u5B58\u72B6\u6001",
    notChanged: "\u672A\u4FEE\u6539",
    export: "\u5BFC\u51FA CSV",
    reset: "\u6062\u590D\u9ED8\u8BA4",
    resetConfirm: "\u786E\u8BA4\u628A\u5168\u90E8\u8BBE\u7F6E\u6062\u590D\u4E3A\u9ED8\u8BA4\u503C\uFF1F",
    section: {
      capture: "\u91C7\u96C6",
      analytics: "\u5206\u6790\u9879",
      thresholds: "\u9608\u503C",
      prices: "\u4EF7\u683C\u8868",
      data: "\u6570\u636E",
      compression: "\u5DE5\u5177\u8F93\u51FA\u7F13\u5B58",
      context: "\u4E0A\u4E0B\u6587\u5206\u6790",
      auto: "AUTO \u81EA\u52A8\u63A8\u7406"
    },
    help: {
      capture: "\u91C7\u96C6\u5F00\u5173\u51B3\u5B9A\u662F\u5426\u8BB0\u5F55\u7528\u91CF\uFF1B\u89C2\u5BDF\u6A21\u5F0F\u786E\u4FDD\u53EA\u5206\u6790\u3001\u4E0D\u5E72\u9884\u8C03\u7528\uFF1B\u8BC1\u636E\u6587\u672C\u4E0A\u9650\u9650\u5236 findings \u4E2D\u4FDD\u5B58\u7684\u6587\u672C\u957F\u5EA6\u3002",
      analytics: "\u5404\u5206\u6790\u9879\u53EF\u5355\u72EC\u5173\u95ED\uFF1B\u5173\u95ED\u540E\u4E0D\u518D\u4EA7\u751F\u5BF9\u5E94\u7C7B\u578B\u7684 findings\u3002",
      thresholds: "\u89E6\u53D1\u5224\u5B9A\u4F7F\u7528\u7684\u6570\u91CF/\u500D\u6570\u9608\u503C\uFF1B\u4FEE\u6539\u540E\u7ACB\u5373\u751F\u6548\u3002",
      prices: "\u6309 provider + \u6A21\u578B\u914D\u7F6E\u56DB\u6876\u5355\u4EF7\uFF1B\u5355\u4F4D tokens \u662F\u8BA1\u4EF7\u5355\u4F4D\uFF08\u9ED8\u8BA4 1,000,000\uFF09\u3002\u53EA\u505A\u672C\u5730\u4F30\u7B97\u8D39\u7528\uFF0C\u4E0D\u4EA7\u751F\u771F\u5B9E\u8D26\u5355\u3002",
      data: "\u5386\u53F2\u6295\u5F71\u7F13\u5B58\u5BFC\u5165\u53EA\u8BFB\uFF0C\u4E0D\u4F1A\u4FEE\u6539\u4EFB\u4F55\u4F1A\u8BDD\uFF1B\u5BFC\u51FA CSV \u542B UTF-8 BOM \u4E0E\u516C\u5F0F\u6CE8\u5165\u8F6C\u4E49\u3002",
      compression: "\u628A\u8D85\u957F\u5DE5\u5177\u7ED3\u679C\u538B\u7F29\u5E76\u66FF\u6362\u4E3A\u6458\u8981\uFF0C\u8282\u7701\u4E0A\u4E0B\u6587 Token\uFF1A\u66FF\u6362\u4F1A\u5199\u5165\u4F1A\u8BDD\u65E5\u5FD7\uFF08\u4F1A\u8BDD\u5386\u53F2\u91CC\u80FD\u770B\u5230\uFF09\uFF0C\u539F\u6587\u5B8C\u6574\u4FDD\u5B58\u5728\u672C\u5730 blob\uFF0C\u53EF\u968F\u65F6\u6062\u590D\u67E5\u770B\uFF1B\u89C2\u5BDF\u6A21\u5F0F\u53EA\u8BB0\u5F55\u4E0E\u5B58\u50A8\u3001\u4E0D\u66FF\u6362\u6A21\u578B\u53EF\u89C1\u5185\u5BB9\u3002Phase 2 \u9ED8\u8BA4\u89C2\u5BDF\u6A21\u5F0F\u3002",
      context: "\u53EA\u68C0\u6D4B\u3001\u4E0D\u6539\u5199\uFF1A\u5206\u6790\u5F53\u524D\u4E0A\u4E0B\u6587\u7684\u91CD\u590D\u5185\u5BB9\uFF0C\u4F30\u7B97\u79FB\u9664\u540E\u7684\u8282\u7701\u4E0E KV Cache \u98CE\u9669\uFF0C\u9ED8\u8BA4 dry-run\u3002\u9608\u503C\u4E0E\u98CE\u9669\u500D\u6570\u51B3\u5B9A\u5019\u9009\u4E0E\u98CE\u9669\u5224\u5B9A\uFF1B\u672A\u914D\u7F6E\u4EF7\u683C\u65F6\u7528\u300C\u7F13\u5B58\u8BFB\u53D6\u4EF7\u683C\u6BD4\u4F8B\u300D\u4F30\u7B97\u98CE\u9669\u6210\u672C\u3002",
      auto: "AUTO \u53EA\u4F9D\u636E\u672C\u5730\u4E8B\u4EF6\u5224\u65AD\u4EFB\u52A1\u96BE\u5EA6\uFF0C\u4E0D\u989D\u5916\u8C03\u7528\u6A21\u578B\uFF1B\u624B\u52A8\u9009\u62E9\u6863\u4F4D\u540E\u4F1A\u9000\u51FA AUTO\u3002\u521D\u59CB\u6863\u4F4D\u53EA\u80FD\u662F OFF/LOW\uFF0C\u5347\u7EA7\u4E00\u6B21\u4E00\u6863\uFF1B\u73AF\u5883\u7C7B\u5931\u8D25\uFF08\u8DEF\u5F84\u3001\u6743\u9650\u3001\u4F9D\u8D56\u3001\u7F51\u7EDC\uFF09\u4E0D\u4F1A\u5347\u7EA7\u3002\u89C2\u5BDF\u6A21\u5F0F\u53EA\u8BB0\u5F55\u51B3\u7B56\uFF0C\u4E0D\u771F\u6B63\u5207\u6362\u6863\u4F4D\u3002"
    },
    enabled: "\u91C7\u96C6\u5F00\u5173",
    observeOnly: "\u89C2\u5BDF\u6A21\u5F0F",
    alertOnly: "\u4EC5\u63D0\u793A\u4E0D\u5E72\u9884",
    evidenceTextLimit: "\u8BC1\u636E\u6587\u672C\u4E0A\u9650",
    analytics: {
      repeatedRead: "\u91CD\u590D\u8BFB\u53D6\u540C\u4E00\u6587\u4EF6",
      repeatedTool: "\u91CD\u590D\u6267\u884C\u76F8\u540C\u5DE5\u5177",
      repeatedBuild: "\u91CD\u590D\u6267\u884C\u6784\u5EFA",
      repeatedTest: "\u91CD\u590D\u6267\u884C\u6D4B\u8BD5",
      repeatedDeploy: "\u91CD\u590D\u6267\u884C\u90E8\u7F72",
      confirmationRounds: "\u591A\u8F6E\u786E\u8BA4\u68C0\u6D4B",
      repeatedPlan: "\u91CD\u590D\u8BA1\u5212\u68C0\u6D4B",
      repeatedSummary: "\u91CD\u590D\u603B\u7ED3\u68C0\u6D4B",
      stepInflation: "\u6B65\u9AA4\u81A8\u80C0\u68C0\u6D4B",
      cacheHitDrop: "\u7F13\u5B58\u547D\u4E2D\u4E0B\u964D\u68C0\u6D4B",
      taskCostAnomaly: "\u4EFB\u52A1\u6210\u672C\u5F02\u5E38\u68C0\u6D4B"
    },
    thresholds: {
      repeatedReadCount: "\u91CD\u590D\u8BFB\u53D6\u6B21\u6570",
      repeatedToolCount: "\u91CD\u590D\u5DE5\u5177\u6B21\u6570",
      repeatedCommandCount: "\u91CD\u590D\u547D\u4EE4\u6B21\u6570",
      confirmationMaxChars: "\u786E\u8BA4\u6D88\u606F\u5B57\u6570\u4E0A\u9650",
      confirmationRounds: "\u786E\u8BA4\u8F6E\u6570",
      repeatedTextCount: "\u91CD\u590D\u6587\u672C\u6B21\u6570",
      inflationFactor: "\u6B65\u9AA4\u81A8\u80C0\u500D\u6570",
      simpleEditCallCap: "\u7B80\u5355\u4FEE\u6539\u8C03\u7528\u4E0A\u9650",
      normalDevCallCap: "\u666E\u901A\u5F00\u53D1\u8C03\u7528\u4E0A\u9650",
      cacheDropFactor: "\u7F13\u5B58\u547D\u4E2D\u4E0B\u964D\u500D\u6570",
      costAnomalyFactor: "\u6210\u672C\u5F02\u5E38\u500D\u6570",
      minBaselineSamples: "\u57FA\u7EBF\u6700\u5C11\u6837\u672C"
    },
    auto: {
      on: "\u5DF2\u542F\u7528",
      off: "\u672A\u542F\u7528",
      monitorBadge: "\u4EC5\u89C2\u5BDF",
      enabled: "\u542F\u7528 AUTO \u81EA\u52A8\u63A8\u7406",
      includeSubagents: "\u5B50 Agent \u4E5F\u7EB3\u5165 AUTO",
      monitorOnly: "\u89C2\u5BDF\u6A21\u5F0F\uFF08\u53EA\u8BB0\u5F55\u4E0D\u751F\u6548\uFF09",
      resetOnNewTurn: "\u65B0\u4EFB\u52A1\u91CD\u65B0\u5224\u65AD",
      initial: "\u521D\u59CB\u6863\u4F4D",
      initialHelp: "\u6309\u4EFB\u52A1\u7C7B\u578B\u8BBE\u5B9A AUTO \u7684\u8D77\u59CB\u6863\u4F4D\uFF1A\u53EA\u5141\u8BB8 OFF/LOW\uFF0C\u4EFB\u52A1\u5F00\u59CB\u4E0D\u5F97\u76F4\u63A5 HIGH/MAX\uFF1B\u521D\u59CB\u4E0A\u9650\u5BF9\u6240\u6709\u7C7B\u578B\u751F\u6548\u3002",
      maxInitial: "\u521D\u59CB\u6863\u4F4D\u4E0A\u9650",
      reasoningFailuresToEscalate: "\u63A8\u7406\u5931\u8D25\u5347\u7EA7\u6B21\u6570",
      filesForComplex: "\u590D\u6742\u4EFB\u52A1\u6587\u4EF6\u6570",
      maxStepsWithoutProgress: "\u6700\u5927\u65E0\u8FDB\u5C55\u6B65\u6570",
      maxEscalationsPerTask: "\u5355\u4EFB\u52A1\u6700\u5927\u5347\u7EA7"
    },
    price: {
      provider: "Provider",
      model: "\u6A21\u578B",
      input: "\u672A\u547D\u4E2D\u8F93\u5165\u4EF7",
      cacheRead: "\u7F13\u5B58\u547D\u4E2D\u4EF7",
      cacheWrite: "\u7F13\u5B58\u5199\u5165\u4EF7",
      output: "\u8F93\u51FA\u4EF7",
      currency: "\u5E01\u79CD",
      unitTokens: "\u5355\u4F4D tokens",
      effectiveAt: "\u751F\u6548\u65F6\u95F4",
      actions: "\u64CD\u4F5C",
      add: "\u65B0\u589E\u4EF7\u683C",
      invalid: "\u8BF7\u81F3\u5C11\u586B\u5199 Provider \u4E0E\u6A21\u578B"
    },
    pricesEmpty: "\u4EF7\u683C\u8868\u4E3A\u7A7A\uFF0C\u6DFB\u52A0\u540E\u8D39\u7528\u624D\u80FD\u4F30\u7B97",
    import: {
      button: "\u5BFC\u5165\u5386\u53F2\u6295\u5F71\u7F13\u5B58",
      idle: "\u672A\u5BFC\u5165",
      result: "\u5BFC\u5165\u5B8C\u6210"
    },
    compression: {
      mode: "\u6A21\u5F0F",
      blobs: "Blob \u6570",
      usage: "\u5360\u7528",
      missing: "\u7F3A\u5931",
      statsIdle: "\u5B58\u50A8\u72B6\u6001\u52A0\u8F7D\u4E2D\u2026",
      minBytes: "\u6700\u5C0F\u5904\u7406\u5B57\u8282",
      selectiveBytes: "\u9009\u62E9\u6027\u6458\u8981\u4E0B\u9650",
      smartBytes: "\u667A\u80FD\u538B\u7F29\u4E0B\u9650",
      maxCacheMB: "\u7F13\u5B58\u4E0A\u9650 (MB)",
      ttlDays: "\u4FDD\u7559\u5929\u6570",
      type: {
        text: "\u7EAF\u6587\u672C",
        "build-log": "\u6784\u5EFA\u65E5\u5FD7",
        "test-output": "\u6D4B\u8BD5\u8F93\u51FA",
        json: "JSON",
        xml: "XML",
        "file-list": "\u6587\u4EF6\u5217\u8868",
        "zip-list": "ZIP \u5176\u4ED6\u6587\u672C"
      },
      verify: "\u4E00\u81F4\u6027\u68C0\u67E5",
      clear: "\u6E05\u7A7A\u7F13\u5B58",
      verifyMissing: "\u7F3A\u6587\u4EF6",
      verifyOrphan: "\u5B64\u513F\u6587\u4EF6",
      verifyMismatch: "\u54C8\u5E0C\u4E0D\u7B26",
      clearConfirm: "\u786E\u8BA4\u6E05\u7A7A\u5168\u90E8\u5DE5\u5177\u8F93\u51FA\u7F13\u5B58\uFF1F\u4E0D\u53EF\u64A4\u9500\u3002",
      cleared: "\u5DF2\u6E05\u7A7A",
      storageIdle: "\u672A\u68C0\u67E5"
    },
    context: {
      mode: "\u6A21\u5F0F",
      modeNote: "\u4EC5\u68C0\u6D4B\uFF0C\u4E0D\u505A\u4EFB\u4F55\u6539\u5199",
      minOccurrences: "\u6700\u5C11\u51FA\u73B0\u6B21\u6570",
      minSurfaceNodes: "\u6700\u5C11\u8282\u70B9\u6570",
      maxCandidates: "\u6700\u5927\u5019\u9009\u6570",
      riskFactor: "\u98CE\u9669\u500D\u6570",
      assumedCacheReadRatio: "\u7F13\u5B58\u8BFB\u53D6\u4EF7\u683C\u6BD4\u4F8B"
    }
  },
  cache: {
    cards: {
      entries: "\u7F13\u5B58\u6761\u76EE",
      original: "\u539F\u59CB\u603B\u5927\u5C0F",
      compressed: "\u538B\u7F29\u540E\u603B\u5927\u5C0F",
      saved: "\u4F30\u7B97\u8282\u7701"
    },
    help: {
      entries: "\u7F13\u5B58\u6761\u76EE\u6570 = \u5DF2\u8BB0\u5F55\u7684\u539F\u59CB\u5DE5\u5177\u8F93\u51FA\u6761\u6570\uFF08\u91CD\u590D\u8C03\u7528\u7B97\u591A\u6761\uFF0C\u53BB\u91CD\u547D\u4E2D\u5355\u72EC\u7EDF\u8BA1\uFF09\u3002",
      original: "\u539F\u59CB\u603B\u5927\u5C0F = \u6240\u6709\u7F13\u5B58\u6761\u76EE\u7684\u539F\u59CB\u5B57\u8282\u5408\u8BA1\u3002",
      compressed: "\u538B\u7F29\u540E\u603B\u5927\u5C0F = \u5B9E\u9645\u5199\u5165\u78C1\u76D8\u7684\u538B\u7F29\u540E\u5B57\u8282\u5408\u8BA1\u3002",
      saved: "\u4F30\u7B97\u8282\u7701 = \u539F\u59CB\u603B\u5927\u5C0F \u2212 \u538B\u7F29\u540E\u603B\u5927\u5C0F\uFF08\u5B57\u8282\u6570\u4E0E\u767E\u5206\u6BD4\uFF09\uFF1B\u8FD9\u662F\u76D8\u4E0A\u5360\u7528\u91CF\u7684\u4F30\u7B97\uFF0C\u4E0D\u7B49\u4E8E\u8D26\u5355\u8282\u7701\u3002",
      table: "\u8868\u683C\u6309\u65F6\u95F4\u5012\u5E8F\u5217\u51FA\u7F13\u5B58\u6761\u76EE\uFF0C\u70B9\u51FB\u4EFB\u610F\u884C\u67E5\u770B\u539F\u6587\u3002\u4E0D\u53EF\u6062\u590D\u8868\u793A\u539F\u6587\u6587\u4EF6\u5DF2\u88AB\u6E05\u7406\u6216\u7F3A\u5931\u3002",
      viewer: "\u62BD\u5C49\u6309 8 KB \u5206\u6BB5\u8BFB\u53D6\u672C\u5730\u539F\u6587 blob\uFF0C\u53EF\u4E0A\u4E00\u6BB5/\u4E0B\u4E00\u6BB5\u7FFB\u9875\uFF1B\u53EA\u8BFB\uFF0C\u4E0D\u4F1A\u4FEE\u6539\u4F1A\u8BDD\u6216\u7F13\u5B58\u5185\u5BB9\u3002"
    },
    dedupe: "\u53BB\u91CD\u547D\u4E2D",
    missingWarn: "\u539F\u6587\u7F3A\u5931",
    filter: {
      tool: "\u5DE5\u5177\u540D",
      toolPlaceholder: "\u8F93\u5165\u5DE5\u5177\u540D\u7B5B\u9009",
      recoverable: "\u53EF\u6062\u590D",
      all: "\u5168\u90E8",
      recoverableOnly: "\u53EF\u6062\u590D",
      notRecoverable: "\u4E0D\u53EF\u6062\u590D"
    },
    table: {
      tool: "\u5DE5\u5177\u540D",
      original: "\u539F\u59CB\u5927\u5C0F",
      compressed: "\u538B\u7F29\u540E\u5927\u5C0F",
      compression: "\u538B\u7F29\u7C7B\u578B",
      mode: "\u6A21\u5F0F",
      session: "\u4F1A\u8BDD",
      time: "\u65F6\u95F4",
      recoverable: "\u53EF\u6062\u590D"
    },
    mode: {
      off: "\u5173\u95ED",
      observe: "\u89C2\u5BDF\u6A21\u5F0F",
      on: "\u542F\u7528\u81EA\u52A8\u538B\u7F29"
    },
    recoverable: {
      yes: "\u53EF\u6062\u590D",
      no: "\u4E0D\u53EF\u6062\u590D"
    },
    empty: "\u8FD8\u6CA1\u6709\u5DE5\u5177\u8F93\u51FA\u7F13\u5B58\u8BB0\u5F55\uFF0C\u51FA\u73B0\u4E00\u6B21\u5927\u5DE5\u5177\u8F93\u51FA\u540E\u81EA\u52A8\u8BB0\u5F55",
    openViewer: "\u67E5\u770B\u539F\u6587",
    viewer: {
      title: "\u5DE5\u5177\u8F93\u51FA\u539F\u6587",
      blobId: "Blob ID",
      hash: "\u54C8\u5E0C",
      size: "\u5927\u5C0F",
      type: "\u7C7B\u578B",
      tool: "\u5DE5\u5177\u540D",
      session: "\u4F1A\u8BDD",
      time: "\u65F6\u95F4",
      summary: "\u6458\u8981",
      summaryEmpty: "\uFF08\u5185\u5BB9\u52A0\u8F7D\u540E\u663E\u793A\u6458\u8981\uFF09",
      notRecoverable: "\u539F\u6587\u6587\u4EF6\u7F3A\u5931\u6216\u5DF2\u6E05\u7406\uFF0C\u65E0\u6CD5\u67E5\u770B\u3002",
      emptyContent: "\u8FD9\u4E00\u6BB5\u6CA1\u6709\u53EF\u663E\u793A\u7684\u5185\u5BB9\u3002",
      range: "\u5F53\u524D\u8303\u56F4",
      total: "\u603B\u5B57\u8282",
      prev: "\u4E0A\u4E00\u6BB5",
      next: "\u4E0B\u4E00\u6BB5",
      close: "\u5173\u95ED"
    }
  },
  context: {
    sessionLabel: "\u4F1A\u8BDD",
    sessionDefault: "\u6700\u8FD1\u6D3B\u8DC3\u4F1A\u8BDD",
    refreshAnalysis: "\u5237\u65B0\u5206\u6790",
    mode: {
      off: "\u5173\u95ED",
      "dry-run": "\u4EC5\u68C0\u6D4B\uFF08dry-run\uFF09"
    },
    readOnly: "\u53EA\u8BFB",
    protected: "\u53D7\u4FDD\u62A4",
    cards: {
      nodes: "\u8868\u9762\u8282\u70B9",
      tokens: "\u4F30\u7B97 tokens",
      candidates: "\u91CD\u590D\u5019\u9009",
      savings: "\u53EF\u8282\u7701 tokens",
      riskyHint: "\u5176\u4E2D\u98CE\u9669\u5019\u9009"
    },
    help: {
      page: "\u53EA\u68C0\u6D4B\u3001\u4E0D\u6539\u5199\uFF1A\u672C\u9875\u5206\u6790\u5F53\u524D\u4E0A\u4E0B\u6587\u7684\u91CD\u590D\u5185\u5BB9\u4E0E KV Cache \u98CE\u9669\uFF0C\u9ED8\u8BA4 dry-run\u3002\u6539\u5199\u4E0A\u4E0B\u6587\u4F1A\u6253\u65AD\u524D\u7F00\u7F13\u5B58\uFF08\u7F13\u5B58\u547D\u4E2D\u6BB5\u5931\u6548\uFF09\uFF0C\u5F80\u5F80\u6BD4\u7701\u4E0B\u7684 tokens \u66F4\u8D35\uFF0C\u6240\u4EE5 Phase 3 \u4E0D\u63D0\u4F9B\u81EA\u52A8\u6539\u5199\uFF1B\u300C\u8BB0\u5F55\u672C\u6B21 dry-run \u5EFA\u8BAE\u300D\u53EA\u628A\u5019\u9009\u5199\u5165\u672C\u5730\u8BB0\u5F55\uFF0C\u7EDD\u4E0D\u4FEE\u6539\u4F1A\u8BDD\u3002",
      nodes: "surface \u8282\u70B9\u6570 = \u672C\u6B21\u8BF7\u6C42\u4E0A\u4E0B\u6587\u91CC\u7684\u6D88\u606F/\u7247\u6BB5\u6570\u91CF\uFF08\u542B system / developer / user / assistant / tool\uFF09\u3002",
      tokens: "\u6309\u5B57\u7B26\u6570\u4F30\u7B97\u7684 context tokens\uFF0C\u4E0D\u662F\u5B98\u65B9\u8BA1\u8D39\u53E3\u5F84\u3002",
      candidates: "\u91CD\u590D\u51FA\u73B0\u7684\u53EF\u79FB\u9664\u5185\u5BB9\u6761\u6570\uFF1B\u540C\u4E00 contentHash \u8FBE\u5230\u300C\u6700\u5C11\u51FA\u73B0\u6B21\u6570\u300D\u9608\u503C\u624D\u8BA1\u5165\u3002",
      savings: "\u5019\u9009\u5168\u90E8\u79FB\u9664\u53EF\u8282\u7701\u7684 tokens \u4F30\u7B97\uFF0C\u672A\u6263\u9664 KV Cache \u5931\u6548\u5E26\u6765\u7684\u989D\u5916\u6210\u672C\u3002",
      composition: "\u6309 role \u4E0E source \u7EDF\u8BA1\u4E0A\u4E0B\u6587\u5360\u6BD4\uFF1B\u53D7\u4FDD\u62A4 source\uFF08system / user / dsh-mnemon \u7B49\uFF09\u6C38\u8FDC\u4E0D\u4F1A\u6210\u4E3A\u79FB\u9664\u5019\u9009\u3002",
      candidateTable: "\u70B9\u51FB\u4EFB\u610F\u5019\u9009\u884C\u5C55\u5F00\u6BCF\u6B21\u51FA\u73B0\u7684\u4F4D\u7F6E\uFF08turn / step / seq / tokens\uFF09\uFF1B\u7F13\u5B58\u98CE\u9669\u5FBD\u6807\u7ED9\u51FA safe / risky / unknown \u4E0E\u539F\u56E0\u3002",
      history: "dry-run \u8BB0\u5F55\u4E0B\u6765\u7684\u4F18\u5316\u5EFA\u8BAE\u5386\u53F2\uFF0C\u4EC5\u672C\u5730\u8BB0\u5F55\uFF0C\u4E0D\u6267\u884C\u4EFB\u4F55\u6539\u5199\u3002"
    },
    section: {
      composition: "\u4E0A\u4E0B\u6587\u7EC4\u6210",
      candidates: "\u91CD\u590D\u5019\u9009",
      history: "\u4F18\u5316\u5EFA\u8BAE\u5386\u53F2"
    },
    roleBar: "\u6309 role \u5360\u6BD4",
    sources: "\u6309 source \u660E\u7EC6",
    role: {
      system: "\u7CFB\u7EDF",
      developer: "\u5F00\u53D1\u8005",
      user: "\u7528\u6237",
      assistant: "\u52A9\u624B",
      tool: "\u5DE5\u5177"
    },
    kind: {
      "tool-result": "\u5DE5\u5177\u8F93\u51FA",
      "file-content": "\u6587\u4EF6\u5185\u5BB9"
    },
    table: {
      kind: "\u7C7B\u578B",
      subject: "\u5BF9\u8C61",
      occurrences: "\u51FA\u73B0\u6B21\u6570",
      removable: "\u53EF\u79FB\u9664 tokens",
      risk: "\u7F13\u5B58\u98CE\u9669",
      advice: "\u5EFA\u8BAE"
    },
    risk: {
      safe: "\u5B89\u5168",
      risky: "\u6709\u98CE\u9669",
      unknown: "\u672A\u77E5"
    },
    advice: {
      recommend: "\u63A8\u8350",
      avoid: "\u4E0D\u5EFA\u8BAE"
    },
    occ: {
      title: "\u51FA\u73B0\u4F4D\u7F6E",
      riskLine: "\u98CE\u9669\u539F\u56E0",
      seq: "seq",
      turn: "\u8F6E",
      step: "\u6B65",
      role: "\u89D2\u8272",
      source: "\u6765\u6E90",
      tokens: "tokens",
      bytes: "\u5B57\u8282",
      costLine: "\u8282\u7701 / \u989D\u5916\u8D39\u7528"
    },
    totalRows: "\u5171",
    recordDryRun: "\u8BB0\u5F55\u672C\u6B21 dry-run \u5EFA\u8BAE",
    recordedNote: "\u5DF2\u8BB0\u5F55 {n} \u6761\u5EFA\u8BAE",
    emptySession: "\u5F53\u524D\u4F1A\u8BDD\u8FD8\u6CA1\u6709\u53EF\u5206\u6790\u7684\u4E0A\u4E0B\u6587\uFF0C\u4EA7\u751F\u4E00\u6B21\u5BF9\u8BDD\u540E\u518D\u5237\u65B0",
    emptyCandidates: "\u6CA1\u6709\u53D1\u73B0\u53EF\u79FB\u9664\u7684\u91CD\u590D\u5185\u5BB9",
    emptyHistory: "\u8FD8\u6CA1\u6709 dry-run \u8BB0\u5F55\uFF0C\u70B9\u4E0A\u65B9\u6309\u94AE\u8BB0\u5F55\u4E00\u6B21",
    emptyComposition: "\u6682\u65E0\u7EC4\u6210\u6570\u636E",
    verified: "\u5DF2\u9A8C\u8BC1",
    history: {
      time: "\u65F6\u95F4",
      type: "\u7C7B\u578B",
      original: "\u539F tokens",
      optimized: "\u4F18\u5316\u540E",
      savings: "\u9884\u8BA1\u8282\u7701",
      cacheImpact: "\u7F13\u5B58\u5F71\u54CD",
      status: "\u72B6\u6001"
    }
  },
  taskdetail: {
    title: "\u4EFB\u52A1\u8BE6\u60C5",
    help: "\u4EFB\u52A1\u8BE6\u60C5\u6C47\u603B\u8BE5\u4EFB\u52A1\u7684\u6307\u6807\u30019 \u6BB5\u6458\u8981\u3001\u6587\u4EF6/\u547D\u4EE4\u805A\u5408\u3001\u5F02\u5E38\u4E0E\u8C03\u7528\u660E\u7EC6\uFF1B\u6458\u8981\u4E2D\u7684\u300C\u81EA\u52A8\u751F\u6210\uFF08\u672C\u5730\uFF09\u300D\u8868\u793A\u5185\u5BB9\u6765\u81EA\u672C\u5730\u81EA\u52A8\u8349\u7A3F\uFF0C\u7F16\u8F91\u5E76\u4FDD\u5B58\u540E\u53D8\u4E3A\u624B\u52A8\u7248\u672C\u3002\u5BFC\u51FA\u53EA\u8BFB\u53D6\u672C\u5730\u6570\u636E\u3002",
    openReport: "\u6210\u672C\u5206\u6790",
    close: "\u5173\u95ED",
    notFound: "\u4EFB\u52A1\u4E0D\u5B58\u5728\u6216\u6CA1\u6709\u8BE6\u60C5\u6570\u636E",
    name: "\u4EFB\u52A1\u540D\u79F0",
    metrics: {
      calls: "\u8C03\u7528\u6B21\u6570",
      total: "Token \u5408\u8BA1",
      cost: "\u4F30\u7B97\u8D39\u7528",
      duration: "\u8017\u65F6"
    },
    buckets: {
      missInput: "\u672A\u547D\u4E2D\u8F93\u5165",
      cacheRead: "\u7F13\u5B58\u547D\u4E2D",
      cacheWrite: "\u7F13\u5B58\u5199\u5165",
      output: "\u8F93\u51FA"
    },
    summary: "\u4EFB\u52A1\u6458\u8981",
    summaryHelp: "9 \u4E2A\u6458\u8981\u5B57\u6BB5\u7528\u4E8E\u8BB0\u5F55\u4EFB\u52A1\u7684\u76EE\u6807\u3001\u4EA7\u51FA\u4E0E\u4E0B\u4E00\u6B65\uFF0C\u4FDD\u5B58\u5728\u672C\u5730\u6570\u636E\u5E93\uFF0C\u53EF\u5BFC\u51FA JSON/Markdown/CSV\uFF1B\u4E0D\u4F1A\u5199\u5165\u4F1A\u8BDD\u65E5\u5FD7\u6216 mnemon\u3002",
    autoDraft: "\u81EA\u52A8\u751F\u6210\uFF08\u672C\u5730\uFF09",
    edited: "\u624B\u52A8\u7F16\u8F91",
    unsaved: "\u672A\u4FDD\u5B58",
    savedState: "\u5DF2\u4FDD\u5B58",
    saved: "\u6458\u8981\u5DF2\u4FDD\u5B58",
    saveSummary: "\u4FDD\u5B58\u6458\u8981",
    writes: {
      tool: "\u5DE5\u5177",
      target: "\u76EE\u6807",
      command: "\u547D\u4EE4",
      count: "\u6B21\u6570"
    },
    helpWrites: "\u6309\u5DE5\u5177\u4E0E\u76EE\u6807\u805A\u5408\u8BE5\u4EFB\u52A1\u5199\u5165\u8FC7\u7684\u6587\u4EF6\u4E0E\u6267\u884C\u8FC7\u7684\u547D\u4EE4\uFF0C\u7528\u4E8E\u590D\u6838\u5B9E\u9645\u6539\u52A8\u8303\u56F4\u3002",
    toolCalls: "\u5DE5\u5177\u8C03\u7528",
    emptyWrites: "\u6682\u65E0\u6587\u4EF6\u6216\u547D\u4EE4\u4FEE\u6539",
    findings: "\u5F02\u5E38\u53D1\u73B0",
    helpFindings: "\u8BE5\u4EFB\u52A1\u7684\u53EA\u8BFB\u5206\u6790\u7ED3\u679C\uFF08\u91CD\u590D\u8BFB\u53D6\u3001\u91CD\u590D\u6784\u5EFA\u3001\u6B65\u9AA4\u81A8\u80C0\u3001\u6210\u672C\u5F02\u5E38\u7B49\uFF09\u3002",
    emptyFindings: "\u6682\u65E0\u5F02\u5E38",
    calls: "\u8C03\u7528\u660E\u7EC6\uFF08\u524D 50\uFF09",
    helpCalls: "\u6309\u65F6\u95F4\u5217\u51FA\u8BE5\u4EFB\u52A1\u7684\u6A21\u578B\u8C03\u7528\uFF0C\u6700\u591A\u663E\u793A 50 \u6761\uFF1B\u5B8C\u6574\u6570\u636E\u53EF\u5728\u300C\u8C03\u7528\u660E\u7EC6\u300D\u6807\u7B7E\u7B5B\u9009\u4EFB\u52A1\u67E5\u770B\u3002",
    emptyCalls: "\u6682\u65E0\u8C03\u7528",
    export: "\u5BFC\u51FA",
    writesTitle: "\u4FEE\u6539\u6587\u4EF6 / \u547D\u4EE4\u805A\u5408"
  },
  summary: {
    task: {
      objective: "\u672C\u6B21\u76EE\u6807",
      completed: "\u5B9E\u9645\u5B8C\u6210\u5185\u5BB9",
      decisions: "\u5173\u952E\u6280\u672F\u51B3\u7B56",
      files: "\u4FEE\u6539\u6587\u4EF6",
      apiChanges: "\u63A5\u53E3\u53D8\u5316",
      tests: "\u6D4B\u8BD5\u7ED3\u679C",
      pending: "\u672A\u5B8C\u6210\u4E8B\u9879",
      nextSteps: "\u4E0B\u4E00\u6B65\u8BA1\u5212",
      tokenStats: "Token \u4F7F\u7528\u7EDF\u8BA1"
    }
  },
  projects: {
    title: "\u9879\u76EE",
    help: {
      list: "\u9879\u76EE\u6309\u5DE5\u4F5C\u76EE\u5F55\u805A\u5408\u4F1A\u8BDD\u4E0E\u4EFB\u52A1\uFF1B\u6458\u8981\u72B6\u6001\u8868\u793A\u662F\u5426\u4FDD\u5B58\u8FC7\u9879\u76EE\u6458\u8981\u7248\u672C\uFF0C\u8349\u7A3F\u5EFA\u8BAE\u6765\u81EA\u672C\u5730\u81EA\u52A8\u751F\u6210\u3002"
    },
    empty: "\u8FD8\u6CA1\u6709\u9879\u76EE\u8BB0\u5F55\uFF0C\u4EA7\u751F\u4E00\u6B21\u5BF9\u8BDD\u540E\u81EA\u52A8\u51FA\u73B0",
    open: "\u6253\u5F00\u9879\u76EE\u6458\u8981",
    table: {
      project: "\u9879\u76EE\u8DEF\u5F84",
      sessions: "\u4F1A\u8BDD\u6570",
      tasks: "\u4EFB\u52A1\u6570",
      calls: "\u8C03\u7528\u6570",
      tokens: "tokens",
      cost: "\u8D39\u7528",
      lastActivity: "\u6700\u8FD1\u6D3B\u52A8",
      summary: "\u6458\u8981\u72B6\u6001"
    },
    summary: {
      saved: "\u5DF2\u4FDD\u5B58",
      draft: "\u8349\u7A3F",
      none: "\u65E0\u6458\u8981"
    },
    editor: {
      title: "\u9879\u76EE\u6458\u8981",
      help: "8 \u6BB5\u9879\u76EE\u6458\u8981\u4FDD\u5B58\u5728\u672C\u5730\u6570\u636E\u5E93\uFF0C\u7528\u4E8E\u8BB0\u5F55\u9879\u76EE\u73B0\u72B6\u4E0E\u7EA6\u675F\uFF1B\u8349\u7A3F\u6765\u81EA\u672C\u5730\u81EA\u52A8\u751F\u6210\uFF0C\u624B\u52A8\u7F16\u8F91\u5E76\u4FDD\u5B58\u540E\u751F\u6210\u65B0\u7248\u672C\uFF08\u7248\u672C\u53F7\u81EA\u589E\uFF0C\u5386\u53F2\u8349\u7A3F\u4F1A\u88AB\u66FF\u6362\uFF09\u3002\u5185\u5BB9\u4E0D\u4F1A\u5199\u5165 mnemon \u6216\u4F1A\u8BDD\u65E5\u5FD7\u3002",
      close: "\u5173\u95ED",
      save: "\u4FDD\u5B58\u6458\u8981",
      savedNote: "\u5DF2\u4FDD\u5B58",
      draftHint: "\u5F53\u524D\u663E\u793A\u7684\u662F\u672C\u5730\u81EA\u52A8\u8349\u7A3F\u5EFA\u8BAE\uFF0C\u7F16\u8F91\u540E\u4FDD\u5B58\u624D\u4F1A\u751F\u6210\u7248\u672C",
      draftSuggestions: "\u8349\u7A3F\u5EFA\u8BAE",
      applyDraft: "\u91C7\u7528\u5168\u90E8\u8349\u7A3F",
      helpDraft: "\u8349\u7A3F\u5EFA\u8BAE\u662F\u672C\u5730\u81EA\u52A8\u751F\u6210\u7684\u53C2\u8003\u5185\u5BB9\uFF0C\u91C7\u7528\u540E\u4F1A\u586B\u5165\u5BF9\u5E94\u6BB5\u843D\uFF1B\u4ECD\u9700\u4FDD\u5B58\u624D\u4F1A\u751F\u6548\u3002"
    },
    section: {
      overview: "\u9879\u76EE\u57FA\u672C\u60C5\u51B5",
      architecture: "\u6280\u672F\u67B6\u6784",
      database: "\u6570\u636E\u5E93\u7ED3\u6784",
      apis: "\u5173\u952E\u63A5\u53E3",
      completed: "\u5DF2\u5B8C\u6210\u6A21\u5757",
      status: "\u5F53\u524D\u5F00\u53D1\u72B6\u6001",
      pending: "\u672A\u5B8C\u6210\u4E8B\u9879",
      constraints: "\u7528\u6237\u660E\u786E\u9650\u5236"
    }
  },
  auto: {
    help: "AUTO \u81EA\u52A8\u63A8\u7406\uFF1A\u6309\u6BCF\u4E2A\u4EFB\u52A1\u7684\u5B9E\u9645\u4FE1\u53F7\u5224\u65AD\u96BE\u5EA6\uFF0C\u4ECE OFF/LOW \u8D77\u6B65\uFF1B\u53EA\u6709\u63A8\u7406\u6027\u5931\u8D25\u624D\u4F1A\u9010\u7EA7\u5347\u7EA7\uFF08OFF \u2192 LOW \u2192 HIGH \u2192 MAX\uFF09\uFF0C\u73AF\u5883\u7C7B\u5931\u8D25\uFF08\u8DEF\u5F84\u3001\u6743\u9650\u3001\u4F9D\u8D56\u3001\u7F51\u7EDC\u7B49\uFF09\u4E0D\u5347\u7EA7\u3002\u5168\u7A0B\u53EA\u7528\u672C\u5730\u89C4\u5219\uFF0C\u4E0D\u989D\u5916\u8C03\u7528\u6A21\u578B\uFF1B\u624B\u52A8\u9009\u62E9\u6863\u4F4D\u540E\u4F1A\u9000\u51FA AUTO\u3002",
    chipTitle: "AUTO \u72B6\u6001\uFF1A\u6309\u4EFB\u52A1\u96BE\u5EA6\u81EA\u52A8\u9009\u62E9\u63A8\u7406\u6863\u4F4D\uFF1B\u624B\u52A8\u9009\u62E9\u6863\u4F4D\u540E\u9000\u51FA AUTO",
    mode: {
      auto: "AUTO",
      manual: "\u624B\u52A8",
      off: "\u5173\u95ED",
      unknown: "\u672A\u77E5"
    },
    effort: {
      off: "\u5173\u95ED\u63A8\u7406",
      low: "\u4F4E\u63A8\u7406",
      high: "\u9AD8\u63A8\u7406",
      max: "\u6700\u9AD8\u63A8\u7406"
    },
    effortShort: {
      off: "\u5173",
      low: "\u4F4E",
      high: "\u9AD8",
      max: "\u6700\u9AD8"
    },
    menu: {
      aria: "\u6253\u5F00 AUTO \u81EA\u52A8\u63A8\u7406\u83DC\u5355",
      title: "AUTO \u81EA\u52A8\u63A8\u7406",
      groupAuto: "\u81EA\u52A8",
      auto: "AUTO",
      autoHint: "\u6309\u4EFB\u52A1\u96BE\u5EA6\u81EA\u52A8\u9009\u62E9\u6863\u4F4D\uFF0C\u4EC5\u63A8\u7406\u6027\u5931\u8D25\u5347\u7EA7",
      manual: "\u624B\u52A8\u6863\u4F4D",
      decision: "\u6700\u8FD1\u51B3\u7B56",
      stage: "\u9636\u6BB5",
      noDecision: "\u6682\u65E0\u51B3\u7B56\u8BB0\u5F55",
      unavailable: "AUTO \u670D\u52A1\u672A\u5C31\u7EEA\uFF08host \u63A5\u53E3\u5C1A\u672A\u542F\u7528\uFF09",
      working: "\u5904\u7406\u4E2D\u2026"
    },
    manualFallback: "\u5DF2\u9000\u51FA AUTO\uFF0C\u4F46\u5B98\u65B9\u6863\u4F4D\u5165\u53E3\u6682\u4E0D\u53EF\u7528\uFF1B\u8BF7\u7528\u6A21\u578B\u9009\u62E9\u5668\u786E\u8BA4\u6863\u4F4D\u3002",
    manualFailed: "\u9000\u51FA AUTO \u5931\u8D25\uFF0C\u4E14\u5B98\u65B9\u6863\u4F4D\u5165\u53E3\u4E0D\u53EF\u7528\uFF1B\u8BF7\u68C0\u67E5\u670D\u52A1\u72B6\u6001\u3002",
    estimated: "\u4F30\u7B97",
    kpi: {
      saved: "\u8282\u7701",
      extra: "\u591A\u8017",
      savedVsManual: "\u8F83\u624B\u52A8\u8282\u7701",
      extraVsManual: "\u8F83\u624B\u52A8\u591A\u8017",
      autoManual: "AUTO / \u624B\u52A8",
      savedHint: "\u624B\u52A8 \u2212 AUTO\uFF1B\u6B63\u6570\u8868\u793A AUTO \u66F4\u7701",
      savedHelp: "\u624B\u52A8\u4E0E AUTO \u5E73\u5747\u6BCF\u4EFB\u52A1 Token \u4E4B\u5DEE\uFF1B\u6B63\u6570\u8868\u793A AUTO \u66F4\u7701\u3002",
      noBaseline: "\u6682\u65E0\u57FA\u51C6"
    },
    unavailable: "AUTO \u6570\u636E\u672A\u5C31\u7EEA\uFF1Ahost \u7684 /auto/* \u63A5\u53E3\u5C1A\u672A\u542F\u7528\u3002",
    action: {
      classify: "\u521D\u59CB\u5224\u5B9A",
      escalate: "\u5347\u7EA7",
      hold: "\u4FDD\u6301",
      reset: "\u590D\u4F4D",
      "manual-exit": "\u624B\u52A8\u9000\u51FA",
      skip: "\u8DF3\u8FC7"
    },
    compare: {
      title: "AUTO vs \u624B\u52A8",
      metric: "\u6307\u6807",
      tasks: "\u4EFB\u52A1\u6570",
      calls: "\u8C03\u7528\u6570",
      inputTokens: "\u672A\u547D\u4E2D\u8F93\u5165",
      cacheReadTokens: "\u7F13\u5B58\u547D\u4E2D",
      outputTokens: "\u8F93\u51FA",
      reasoningTokens: "\u63A8\u7406 Token",
      reasoningNote: "\u63A8\u7406 Token\uFF1A\u4F18\u5148\u4F7F\u7528 API \u8FD4\u56DE\u503C\uFF1BAPI \u672A\u8FD4\u56DE\u65F6\u6309 reasoning \u5185\u5BB9\u5757\u4F30\u7B97\u5E76\u6807\u6CE8\u300C\u4F30\u7B97\u300D\u3002",
      estimatedSuffix: "\uFF08\u4F30\u7B97\uFF09",
      estimatedTitle: "\u4F30\u7B97\u503C\uFF1AAPI \u672A\u8FD4\u56DE\u63A8\u7406 token\uFF0C\u6309 reasoning \u5185\u5BB9\u5757\u4F30\u7B97\uFF08\u975E API \u503C\uFF09",
      groupUsage: "\u7528\u91CF",
      groupEfficiency: "\u6548\u7387",
      totalHelp: "AUTO \u4E0E\u624B\u52A8\u6A21\u5F0F\u7684 Token \u5408\u8BA1\u5BF9\u6BD4\uFF1BAUTO \u5217\u542B\u4F30\u7B97\u63A8\u7406 token \u65F6\u5E26\u300C\u4F30\u7B97\u300D\u5FBD\u6807\u3002",
      callsHelp: "\u8C03\u7528\u6B21\u6570\uFF1BAUTO \u4E00\u4E2A\u4EFB\u52A1\u53EF\u80FD\u5305\u542B\u591A\u6B65\u8C03\u7528\uFF0C\u56E0\u6B64\u4E0E\u4EFB\u52A1\u6570\u4E0D\u540C\u3002",
      successHint: "\u5DF2\u5B8C\u6210 \xF7 \u603B\u8F6E\u6B21",
      tableTitle: "\u6307\u6807\u5BF9\u6BD4",
      totalTokens: "Token \u5408\u8BA1",
      cost: "\u4F30\u7B97\u8D39\u7528",
      successRate: "\u4EFB\u52A1\u6210\u529F\u7387",
      avgTokensPerTask: "\u5E73\u5747\u6BCF\u4EFB\u52A1",
      effortDistribution: "\u6863\u4F4D\u5206\u5E03",
      noEffort: "\u6682\u65E0\u6863\u4F4D\u6570\u636E",
      estimates: "\u542B\u4F30\u7B97\u503C",
      decisionsUnit: "\u6761\u51B3\u7B56",
      escalationsUnit: "\u6B21\u5347\u7EA7"
    },
    history: {
      empty: "\u6682\u65E0 AUTO \u51B3\u7B56\u8BB0\u5F55",
      time: "\u65F6\u95F4",
      session: "\u4F1A\u8BDD",
      task: "\u4EFB\u52A1",
      action: "\u52A8\u4F5C",
      effort: "\u6863\u4F4D",
      stage: "\u9636\u6BB5",
      reason: "\u539F\u56E0",
      applied: "\u751F\u6548",
      appliedYes: "\u5DF2\u751F\u6548",
      appliedNo: "\u4EC5\u8BB0\u5F55"
    }
  },
  "live.today": "\u4ECA\u65E5",
  "live.session": "\u672C\u4F1A\u8BDD",
  "live.saved": "\u9884\u8BA1\u8282\u7701 Token",
  "live.savedCost": "\u9884\u8BA1\u8282\u7701\u8D39\u7528",
  "live.priceUnset": "\u4EF7\u683C\u672A\u914D\u7F6E",
  "live.loadReference": "\u8F7D\u5165\u53C2\u8003\u4EF7",
  "live.referenceNone": "\u65E0\u5339\u914D\u53C2\u8003\u4EF7\uFF0C\u8BF7\u5230\u8BBE\u7F6E\u624B\u52A8\u586B\u5199",
  "live.hide": "\u9690\u85CF\u5B9E\u65F6\u6761",
  "live.hint": "\u70B9\u51FB\u6253\u5F00 Token \u7BA1\u5BB6\u9762\u677F",
  "live.loading": "\u2026",
  "live.calls": "\u8C03\u7528",
  "live.sessionTokens": "\u672C\u4F1A\u8BDD",
  "live.context": "\u4E0A\u4E0B\u6587",
  "live.ofWindow": "\u5360\u7A97\u53E3",
  "live.compressMarker": "\u538B\u7F29\u89E6\u53D1\u7EBF\uFF08\u4EC5\u63D0\u793A\uFF09\uFF1A\u672C\u63D2\u4EF6\u4E0D\u81EA\u52A8\u538B\u7F29\u4F1A\u8BDD\u5386\u53F2",
  "live.show": "\u663E\u793A\u7528\u91CF\u6761",
  "auto.labelTagTitle": "AUTO \u81EA\u52A8\u63A8\u7406\u6B63\u5728\u63A5\u7BA1\u63A8\u7406\u6863\u4F4D",
  brand: {
    zhName: "\u667A\u63A7\u5F15\u64CE",
    enName: "ControlX",
    tagline: "AI Resource Optimization Engine",
    slogan: "\u8BA9 AI \u66F4\u806A\u660E\u5730\u4F7F\u7528\u8D44\u6E90\u3002"
  },
  "overview.scopeNote": "\u8303\u56F4\u53EA\u5F71\u54CD\u4E0B\u6392\u6D3E\u751F\u6307\u6807\uFF1B\u4E0A\u6392\u7D2F\u8BA1\u603B\u91CF\u59CB\u7EC8\u53EF\u67E5",
  "overview.trend.expand": "\u5C55\u5F00",
  "overview.trend.collapse": "\u6536\u8D77",
  "auto.inline.title": "AUTO\uFF1A\u6309\u4EFB\u52A1\u96BE\u5EA6\u81EA\u52A8\u9009\u62E9\u63A8\u7406\u6863\u4F4D\uFF08OFF/LOW/HIGH/MAX \u4ECD\u5728\u65C1\u8FB9\u83DC\u5355\u91CC\u624B\u52A8\u9009\uFF09",
  "live.savedShort": "\u5DF2\u7701",
  "live.balance": "\u4F59\u989D",
  "live.metric.input": "\u7D2F\u8BA1",
  "live.metric.compressed": "\u538B\u7F29",
  "live.metric.cacheHit": "\u7F13\u5B58",
  "live.metric.billable": "\u8BA1\u8D39",
  "live.metric.context": "\u4E0A\u4E0B\u6587",
  "live.noData": "\u6682\u65E0\u6570\u636E",
  "live.zero": "0",
  "live.hint.input": "\u672C\u4F1A\u8BDD\uFF08\u542B\u5B50 Agent\uFF09\u6240\u6709\u771F\u5B9E\u6A21\u578B\u8BF7\u6C42\u53D1\u9001\u7684\u8F93\u5165 Token \u603B\u91CF\uFF0C\u6765\u81EA\u4F9B\u5E94\u5546\u8FD4\u56DE\u7684 Usage\u3002",
  "live.hint.compressed": "ControlX \u771F\u5B9E\u6267\u884C\u5E76\u5DF2\u7528\u4E8E\u6A21\u578B\u8BF7\u6C42\u7684\u5DE5\u5177\u7ED3\u679C\u538B\u7F29\u6240\u51CF\u5C11\u7684 Token\uFF08\u5B98\u65B9\u4F30\u7B97\u5668\u53E3\u5F84\uFF09\u3002",
  "live.hint.cacheHit": "\u4F9B\u5E94\u5546\u8FD4\u56DE\u7684\u7F13\u5B58\u547D\u4E2D\u8F93\u5165 Token\uFF08cache_read_input_tokens\uFF09\uFF1B\u672A\u63D0\u4F9B\u65F6\u663E\u793A\u300C\u6682\u65E0\u6570\u636E\u300D\u3002",
  "live.hint.billable": "\u6309\u5168\u4EF7\u8BA1\u8D39\u7684\u8F93\u5165 Token = \u672A\u547D\u4E2D\u8F93\u5165 + \u7F13\u5B58\u5199\u5165\uFF1B\u7F13\u5B58\u8BFB\u53D6\u6309\u66F4\u4F4E\u5355\u4EF7\u5355\u72EC\u8BA1\u8D39\u3002",
  "live.hint.context": "\u4E0B\u4E00\u6B21\u6A21\u578B\u8BF7\u6C42\u51C6\u5907\u53D1\u9001\u7684\u4E0A\u4E0B\u6587 Token\uFF0C\u672C\u5730\u8BA1\u7B97\uFF08\u5B98\u65B9 tokenMeter \u4F30\u7B97\uFF09\uFF0C\u975E API \u56DE\u4F20\u503C\u3002",
  "benefit.unavailable": "\u6536\u76CA\u4F30\u7B97\u6682\u4E0D\u53EF\u7528\uFF08\u7EDF\u8BA1\u670D\u52A1\u672A\u5C31\u7EEA\uFF09",
  budget: {
    title: "\u9884\u7B97",
    help: "\u8BBE\u7F6E Token \u6216\u91D1\u989D\u4E0A\u9650\uFF1BControlX \u5728\u4E0B\u4E00\u6B21\u6A21\u578B\u8BF7\u6C42\u524D\u68C0\u67E5\uFF0C\u8FBE\u5230\u95F8\u95E8\u65F6\u6682\u505C\u4E0B\u4E00\u6B65\uFF0C\u7531\u4F60\u51B3\u5B9A\u3002\u91D1\u989D\u6309\u4EF7\u683C\u8868\u5728\u672C\u5730\u4F30\u7B97\uFF0C\u4E0D\u662F\u4F9B\u5E94\u5546\u8D26\u5355\u3002",
    status: {
      off: "\u5DF2\u5173\u95ED",
      unset: "\u672A\u8BBE\u9650",
      ok: "\u6B63\u5E38",
      warn: "\u9884\u8B66",
      gate: "\u9884\u7B97\u95F8\u95E8",
      unavailable: "\u6682\u4E0D\u53EF\u7528"
    },
    scope: {
      day: "\u4ECA\u65E5",
      session: "\u5F53\u524D\u4F1A\u8BDD",
      task: "\u5F53\u524D\u4EFB\u52A1"
    },
    unit: {
      tokens: "Token\uFF08M\uFF09",
      money: "\u91D1\u989D"
    },
    todayLimit: "\u4ECA\u65E5\u9884\u7B97",
    todayUsed: "\u4ECA\u65E5\u5DF2\u7528",
    todayRemaining: "\u4ECA\u65E5\u5269\u4F59",
    nextEstimate: "\u4E0B\u4E00\u6B65\u9884\u4F30",
    nextEstimateHelp: "\u8F93\u5165\u53D6\u5F53\u524D\u4E0A\u4E0B\u6587\u6216\u6700\u8FD1\u4E00\u6B21 usage\uFF1B\u8F93\u51FA\u53D6\u540C\u6A21\u578B\u3001\u540C\u7C7B\u4EFB\u52A1\u5386\u53F2 p50\u2013p80\u3002\u6709\u6548\u6837\u672C\u5C11\u4E8E 3 \u6761\u65F6\u663E\u793A \u2014\uFF1B\u4E0D\u4F1A\u8C03\u7528\u5916\u90E8\u6A21\u578B\u3002",
    progress: "\u9884\u7B97\u8FDB\u5EA6",
    progressHelp: "\u4ECA\u65E5\u6309\u672C\u5730\u81EA\u7136\u65E5\u91CD\u7F6E\uFF1B\u5F53\u524D\u4F1A\u8BDD\u5305\u542B\u5B50 Agent\uFF1B\u5F53\u524D\u4EFB\u52A1\u5728\u9884\u7B97\u95F8\u95E8\u6682\u505C\u5E76\u7EE7\u7EED\u540E\u4ECD\u4FDD\u7559\u5F52\u5C5E\u3002\u4EFB\u4E00\u8303\u56F4\u89E6\u53D1\u5373\u751F\u6548\u3002",
    unlimited: "\u4E0D\u9650\u989D",
    unavailable: "\u4E0D\u53EF\u7528",
    line80: "80% \u9884\u8B66",
    line100: "100% \u95F8\u95E8",
    used: "\u5DF2\u7528",
    remaining: "\u5269\u4F59",
    estimate: {
      input: "\u8F93\u5165",
      output: "\u8F93\u51FA",
      range: "\u9884\u8BA1\u4E0B\u4E00\u6B65",
      samples: "\u6837\u672C",
      source: "\u6765\u6E90",
      estimated: "\u9884\u4F30",
      unavailable: "\u9884\u4F30\u4E0D\u53EF\u7528",
      reason: {
        insufficient_samples: "\u6709\u6548\u6837\u672C\u5C11\u4E8E 3 \u6761",
        no_model: "\u6682\u65E0\u6A21\u578B\u8C03\u7528\u8BB0\u5F55",
        no_input: "\u6682\u65E0\u4E0A\u4E0B\u6587\u6570\u636E",
        price_unavailable: "\u4EF7\u683C\u8868\u4E0D\u5B8C\u6574",
        no_session: "\u6682\u65E0\u4F1A\u8BDD",
        samples_unavailable: "\u65E0\u6CD5\u8BFB\u53D6\u5386\u53F2",
        disabled: "\u9884\u4F30\u5DF2\u5173\u95ED"
      }
    },
    source: {
      same_model_same_task: "\u540C\u6A21\u578B \xB7 \u540C\u4EFB\u52A1\u7C7B\u578B",
      same_model_fallback: "\u540C\u6A21\u578B \xB7 \u5176\u4ED6\u4EFB\u52A1"
    },
    estimatedNotice: "\u672C\u5730\u4F30\u7B97\uFF0C\u4E0D\u662F\u4F9B\u5E94\u5546\u8D26\u5355",
    priceIncomplete: "\u91D1\u989D\u9884\u7B97\u4E0D\u53EF\u7528\uFF1A\u4EF7\u683C\u8868\u4E0D\u5B8C\u6574\u3002\u8BF7\u5148\u8865\u9F50\u4EF7\u683C\uFF0C\u6216\u6539\u7528 Token \u9884\u7B97\u3002",
    lastError: "\u9884\u7B97\u68C0\u67E5\u5F02\u5E38\uFF0C\u5DF2\u653E\u884C\u539F\u6709\u4EFB\u52A1\uFF1B\u9884\u7B97\u4FDD\u62A4\u6682\u4E0D\u53EF\u7528\u3002",
    events: "\u9884\u7B97\u4E8B\u4EF6",
    eventsHelp: "\u4EC5\u4FDD\u5B58\u672C\u5730\uFF0C\u6700\u591A\u4FDD\u7559\u6700\u8FD1 1000 \u6761\u3002\u9884\u8B66\u3001\u95F8\u95E8\u3001\u5904\u7406\u65B9\u5F0F\u4E0E\u8BBE\u7F6E\u53D8\u66F4\u90FD\u4F1A\u8BB0\u5F55\u3002",
    eventsEmpty: "\u8FD8\u6CA1\u6709\u9884\u7B97\u4E8B\u4EF6",
    eventsHeader: {
      time: "\u65F6\u95F4",
      event: "\u4E8B\u4EF6",
      detail: "\u52A8\u4F5C"
    },
    event: {
      warn: "80% \u9884\u8B66",
      gate: "\u95F8\u95E8\u7B49\u5F85\u786E\u8BA4",
      pause: "\u6682\u505C\u4EFB\u52A1",
      downgrade: "\u964D\u6863\u7EE7\u7EED",
      continue_once: "\u672C\u6B21\u7EE7\u7EED",
      over_limit: "\u5B9E\u9645\u8D85\u9650",
      budget_changed: "\u9884\u7B97\u8C03\u6574",
      check_error: "\u9884\u7B97\u68C0\u67E5\u5F02\u5E38"
    },
    settings: "\u9884\u7B97\u8BBE\u7F6E",
    settingsHelp: "\u9884\u7B97\u95F8\u95E8\u9ED8\u8BA4\u5173\u95ED\uFF1B\u5173\u95ED\u540E\u7ACB\u5373\u6062\u590D 1.4.0 \u539F\u6709\u884C\u4E3A\u3002Token \u9884\u7B97\u4E0D\u4F9D\u8D56\u4EF7\u683C\u8868\uFF1B\u91D1\u989D\u9884\u7B97\u9700\u8981\u5B8C\u6574\u4EF7\u683C\u3002\u7559\u7A7A\u8868\u793A\u8BE5\u8303\u56F4\u4E0D\u9650\u989D\u3002",
    enable: "\u542F\u7528\u9884\u7B97",
    unitLabel: "\u9884\u7B97\u5355\u4F4D",
    unitHelp: "Token \u76F4\u63A5\u4F7F\u7528\u73B0\u6709 usage \u5408\u8BA1\uFF0C\u8F93\u5165\u6309 M\uFF081 = 1M\uFF09\uFF1B\u663E\u793A\u81EA\u52A8\u6309 K / M / B\u3002\u91D1\u989D\u4F7F\u7528\u5F53\u524D\u4EF7\u683C\u8868\u8BA1\u4EF7\u3002\u4E24\u79CD\u5355\u4F4D\u4E8C\u9009\u4E00\uFF0C\u4E0D\u6DF7\u7B97\u3002",
    limit: {
      day: "\u4ECA\u65E5\u4E0A\u9650",
      session: "\u5F53\u524D\u4F1A\u8BDD\u4E0A\u9650",
      task: "\u5F53\u524D\u4EFB\u52A1\u4E0A\u9650"
    },
    limitHelp: "\u6BCF\u4E2A\u8303\u56F4\u53EF\u5355\u72EC\u7559\u7A7A\u3002\u5F00\u542F\u9884\u7B97\u95F8\u95E8\u65F6\u81F3\u5C11\u8BBE\u7F6E\u4E00\u4E2A\u4E0A\u9650\uFF1B\u7559\u7A7A\u4E0D\u662F 0\u3002",
    warnEnabled: "80% \u9884\u8B66",
    estimateEnabled: "\u4E0B\u4E00\u6B65\u9884\u4F30",
    save: "\u4FDD\u5B58",
    saving: "\u4FDD\u5B58\u4E2D\u2026",
    reset: "\u6062\u590D\u9ED8\u8BA4",
    resetDone: "\u5DF2\u6062\u590D\u9ED8\u8BA4",
    savedOk: "\u5DF2\u4FDD\u5B58",
    error: {
      noLimit: "\u5F00\u542F\u9884\u7B97\u95F8\u95E8\u65F6\u81F3\u5C11\u8BBE\u7F6E\u4E00\u4E2A\u9884\u7B97\u4E0A\u9650",
      invalidNumber: "\u9884\u7B97\u4E0A\u9650\u5FC5\u987B\u662F\u5927\u4E8E\u6216\u7B49\u4E8E 0 \u7684\u6570\u5B57\u6216\u7559\u7A7A",
      invalid: "\u9884\u7B97\u8BBE\u7F6E\u4E0D\u5408\u6CD5",
      save: "\u9884\u7B97\u8BBE\u7F6E\u4FDD\u5B58\u5931\u8D25",
      load: "\u9884\u7B97\u6570\u636E\u8BFB\u53D6\u5931\u8D25"
    },
    gate: {
      title: "\u4E0B\u4E00\u6B65\u4F1A\u8D85\u8FC7{scope}\u9884\u7B97",
      used: "\u5DF2\u7528",
      limit: "\u4E0A\u9650",
      remaining: "\u5269\u4F59",
      estimate: "\u8FD9\u4E00\u6B65\u9884\u8BA1",
      reserved: "\u5E76\u53D1\u8BF7\u6C42\u5DF2\u9884\u7559 {amount}",
      pause: "\u6682\u505C\u4EFB\u52A1",
      pauseHint: "\u505C\u6B62\u4E0B\u4E00\u6B65\u6A21\u578B\u8BF7\u6C42\uFF0C\u4E0D\u81EA\u52A8\u6062\u590D",
      downgrade: "\u964D\u4E00\u6863\u7EE7\u7EED",
      downgradeHint: "\u4EC5 AUTO \u4EFB\u52A1\uFF1B{from} \u2192 {to}\uFF0C\u4E0B\u4E00\u6B65\u751F\u6548",
      once: "\u672C\u6B21\u7EE7\u7EED",
      onceHint: "\u53EA\u653E\u884C\u8FD9\u4E00\u6B21\uFF0C\u4E0B\u4E00\u6B65\u524D\u91CD\u65B0\u68C0\u67E5",
      later: "\u5173\u95ED\uFF0C\u7A0D\u540E\u51B3\u5B9A",
      resumeUnavailable: "\u5F53\u524D\u4F1A\u8BDD\u65E0\u6CD5\u81EA\u52A8\u6062\u590D\uFF1A\u8BF7\u6682\u505C\uFF0C\u7136\u540E\u624B\u52A8\u91CD\u65B0\u53D1\u9001\u3002",
      actionFailed: "\u5904\u7406\u5931\u8D25\uFF1A{message}",
      resumedOnce: "\u5DF2\u653E\u884C\u4E00\u6B21\uFF1A\u4E0B\u4E00\u6B65\u524D\u91CD\u65B0\u68C0\u67E5\u9884\u7B97",
      resumedDowngrade: "\u5DF2\u964D\u4E00\u6863\uFF1A\u4E0B\u4E00\u6B65\u751F\u6548\uFF0C\u4E4B\u540E\u6062\u590D AUTO \u6863\u4F4D",
      paused: "\u5DF2\u6682\u505C\uFF1A\u4E0B\u4E00\u6B65\u4E0D\u4F1A\u53D1\u8D77\u6A21\u578B\u8BF7\u6C42",
      close: "\u5173\u95ED"
    },
    usage: {
      title: "\u4F1A\u8BDD\u7528\u91CF\u660E\u7EC6",
      total: "\u5B98\u65B9\u603B\u4F1A\u8BDD Token",
      input: "\u7D2F\u8BA1\u8F93\u5165",
      cacheHit: "\u7F13\u5B58\u547D\u4E2D",
      billable: "\u8BA1\u8D39\u8F93\u5165",
      output: "\u8F93\u51FA",
      compressed: "\u538B\u7F29\u51CF\u5C11",
      context: "\u5F53\u524D\u4E0A\u4E0B\u6587"
    },
    usageHelp: "\u6765\u81EA\u5B98\u65B9\u4F1A\u8BDD\u6295\u5F71\u6C47\u603B\uFF0C\u548C\u5B98\u65B9\u5E95\u680F\u540C\u6E90\uFF1A\u5B98\u65B9\u603B\u4F1A\u8BDD Token = \u7D2F\u8BA1\u8F93\u5165\uFF08\u672A\u547D\u4E2D + \u7F13\u5B58\u8BFB\u53D6 + \u7F13\u5B58\u5199\u5165\uFF09+ \u8F93\u51FA\u3002",
    topbar: {
      day: "\u4ECA\u65E5\u9884\u7B97",
      session: "\u5F53\u524D\u4F1A\u8BDD\u9884\u7B97",
      task: "\u5F53\u524D\u4EFB\u52A1\u9884\u7B97"
    }
  },
  "live.peak": "\u5CF0",
  "live.offpeak": "\u8C37",
  "live.periodHelp": "DeepSeek \u6309\u5317\u4EAC\u65F6\u95F4\u8BA1\u8D39\uFF1A\u5DE5\u4F5C\u65E5 09:00\u201312:00 \u4E0E 14:00\u201318:00 \u4E3A\u5CF0\u65F6\uFF08= UTC 01:00\u201304:00 / 06:00\u201310:00\uFF09\uFF0C\u5176\u4F59\u4E3A\u8C37\u65F6\u3002",
  "live.toggle": "\u5C55\u5F00\u6216\u6536\u8D77\u7528\u91CF\u660E\u7EC6",
  "detour.title": "\u5F2F\u8DEF\u5B88\u536B",
  "detour.enable": "\u542F\u7528\u5F2F\u8DEF\u5B88\u536B",
  "detour.status.off": "\u5DF2\u5173\u95ED",
  "detour.status.ok": "\u6B63\u5E38",
  "detour.status.warn": "\u9884\u8B66",
  "detour.status.gate": "\u5DF2\u62E6\u622A",
  "detour.steps": "\u672C\u8F6E\u6B65\u6570",
  "detour.idle": "\u8FDE\u7EED\u65E0\u8FDB\u5C55",
  "detour.repeat": "\u91CD\u590D\u52A8\u4F5C",
  "detour.turn": "\u8F6E\u6B21",
  "detour.limitSteps": "\u6B65\u6570\u4E0A\u9650",
  "detour.limitIdle": "\u65E0\u8FDB\u5C55\u4E0A\u9650",
  "detour.limitRepeat": "\u91CD\u590D\u4E0A\u9650",
  "detour.warn": "\u9884\u8B66",
  "detour.gate": "\u62E6\u622A",
  "detour.savedOk": "\u5DF2\u4FDD\u5B58",
  "detour.reason.step_budget": "\u672C\u8F6E\u6B65\u6570\u8D85\u9650",
  "detour.reason.no_progress": "\u8FDE\u7EED\u65E0\u8FDB\u5C55",
  "detour.reason.repeated_action": "\u91CD\u590D\u52A8\u4F5C",
  "detour.gate.title": "\u5DF2\u8FDE\u7EED\u8D70\u5F2F\u8DEF",
  "detour.gate.steps": "\u672C\u8F6E\u5DF2\u8D70\u6B65\u6570",
  "detour.gate.pause": "\u6682\u505C\u4EFB\u52A1",
  "detour.gate.once": "\u7EE7\u7EED\u4E00\u6B21",
  overviewPage: {
    usageHelp: "{label} = \u672A\u7F13\u5B58\u8F93\u5165 {input} + \u7F13\u5B58\u8BFB\u53D6 {cache} + \u8F93\u51FA {output} = {total}\uFF08\u4E0E\u5B98\u65B9\u300C\u672C\u8F6E\u7528\u91CF\u300D\u540C\u53E3\u5F84\uFF09",
    unknownDirectory: "\u672A\u77E5\u76EE\u5F55",
    tip: {
      tokens: "{date}\uFF1A{value}",
      call: "{date}\uFF1A{value} \u6B21"
    },
    sessionWithLabel: "\u672C\u4F1A\u8BDD \xB7 {label}",
    currentSessionFallback: "\u5F53\u524D\u9875\u9762\u6240\u5728\u4F1A\u8BDD",
    help: {
      sessionUsage: "\u672C\u4F1A\u8BDD\uFF08{name}\uFF09Token \u7528\u91CF",
      taskUsage: "\u672C\u4EFB\u52A1 Token \u7528\u91CF",
      todayUsage: "\u4ECA\u65E5 Token \u7528\u91CF",
      allTimeUsage: "\u5386\u53F2\u7D2F\u8BA1 Token \u7528\u91CF",
      cacheHitRate: "\u7F13\u5B58\u8BFB\u53D6 \xF7\uFF08\u7F13\u5B58\u8BFB\u53D6 + \u672A\u7F13\u5B58\u8F93\u5165\uFF09\uFF0C\u4E0E\u5B98\u65B9\u5E95\u680F\u7684\u767E\u5206\u6BD4\u4E00\u81F4\u3002",
      calls: "\u5F53\u524D\u8303\u56F4\uFF08{range}\uFF09\u5185\u7684\u8BF7\u6C42\u6B21\u6570\u3002",
      input: "\u5B98\u65B9\u300C\u672A\u7F13\u5B58\u8F93\u5165\u300D\uFF1A\u771F\u6B63\u65B0\u53D1\u51FA\u53BB\u3001\u6CA1\u6709\u547D\u4E2D\u7F13\u5B58\u7684\u90E8\u5206\u3002",
      cacheRead: "\u5B98\u65B9\u300C\u7F13\u5B58\u8BFB\u53D6\u300D\uFF1A\u547D\u4E2D\u7F13\u5B58\u7684\u8F93\u5165\uFF08\u5355\u4EF7\u4F4E\uFF0C\u4F46\u4ECD\u8BA1\u5165 Token \u7528\u91CF\uFF09\u3002",
      output: "\u5B98\u65B9\u300C\u8F93\u51FA\u300D\uFF1A\u6A21\u578B\u751F\u6210\u7684 Token\u3002",
      cost: "\u6309\u8BBE\u7F6E\u91CC\u7684\u4EF7\u683C\u8868\u4F30\u7B97\uFF0C\u4E0D\u662F\u5B9E\u65F6\u8D26\u5355\uFF1B\u672A\u914D\u4EF7\u683C\u65F6\u663E\u793A\u300C\u4EF7\u683C\u672A\u914D\u7F6E\u300D\u3002"
    },
    label: {
      allTime: "\u5386\u53F2\u7D2F\u8BA1",
      cacheHitRate: "\u7F13\u5B58\u547D\u4E2D\u7387",
      calls: "\u6A21\u578B\u8C03\u7528",
      input: "\u672A\u7F13\u5B58\u8F93\u5165",
      cacheRead: "\u7F13\u5B58\u547D\u4E2D",
      output: "\u8F93\u51FA",
      cost: "\u4F30\u7B97\u8D39\u7528",
      dailyTokens: "\u6BCF\u5929 Token \u7528\u91CF",
      dailyCalls: "\u6BCF\u5929\u8C03\u7528\u6B21\u6570"
    },
    callSuffix: "{value} \u6B21",
    callsSuffix: "{value} \u6B21",
    panel: {
      auto: "AUTO \u81EA\u52A8\u63A8\u7406",
      benefit: "\u6536\u76CA\u4F30\u7B97",
      trend: "\u6BCF\u65E5\u7528\u91CF",
      models: "\u6A21\u578B\u5360\u6BD4",
      projects: "\u9879\u76EE\u6392\u884C",
      tasks: "\u4EFB\u52A1\u6392\u884C"
    },
    days: {
      "7": "7 \u5929",
      "30": "30 \u5929"
    },
    aria: {
      panel: "\u603B\u89C8\u9762\u677F",
      days: "\u5929\u6570",
      range: "\u7EDF\u8BA1\u8303\u56F4"
    },
    trend: {
      collapse: "\u6536\u8D77",
      expand: "\u653E\u5927"
    }
  },
  benefitPage: {
    scenario: {
      conservative: "\u4FDD\u5B88\uFF08\u771F\u5B9E\u53EF\u8BA1\u91CF\uFF09",
      neutral: "\u4E2D\u6027\uFF08\u771F\u5B9E\u4E8B\u4EF6 \xD7 \u771F\u5B9E\u590D\u7528\uFF09",
      optimistic: "\u4E50\u89C2\u4E0A\u9650\uFF08\u542B\u5B57\u8282\u8BB0\u5F55\u6362\u7B97\uFF09"
    },
    basis: {
      conservative: "\u771F\u5B9E\u8BB0\u5F55",
      neutral: "\u57FA\u4E8E\u771F\u5B9E\u8BB0\u5F55\u7684\u63A8\u7B97",
      optimistic: "\u63A8\u7B97\uFF08\u5047\u8BBE\u8F83\u591A\uFF09"
    },
    real: {
      title: "\u5F53\u524D\u771F\u5B9E\u8868\u73B0",
      help: "\u5168\u90E8\u6765\u81EA\u672C\u63D2\u4EF6 usage_records \u4E0E tool_results\uFF1A\u6D88\u8017 = \u672A\u547D\u4E2D\u8F93\u5165 + \u7F13\u5B58\u8BFB\u53D6 + \u8F93\u51FA\uFF1B\n\u300C\u771F\u5B9E\u538B\u7F29\u51CF\u5C11\u300D\u53EA\u7EDF\u8BA1\u538B\u7F29\u524D\u540E\u90FD\u7ECF\u8FC7\u5B98\u65B9 token \u4F30\u7B97\u3001\u4E14\u771F\u5B9E\u751F\u6548\uFF08mode=on\uFF09\u7684\u5DE5\u5177\u7ED3\u679C\u538B\u7F29\u3002",
      sessionConsumed: "\u672C\u4F1A\u8BDD\u6D88\u8017",
      sessionConsumedHelp: "\u672C\u4F1A\u8BDD\uFF08\u542B\u5B50 Agent\uFF09\u771F\u5B9E\u6D88\u8017\uFF1A{consumed} token\uFF0C\u5171 {calls} \u6B21\u8BF7\u6C42\u3002",
      realSaved: "\u771F\u5B9E\u538B\u7F29\u51CF\u5C11",
      compressionEvents: "{count} \u6B21\u751F\u6548\u538B\u7F29",
      realSavedHelp: "\u672C\u4F1A\u8BDD\u4E2D\u300C\u538B\u7F29\u524D\u540E\u90FD\u6709\u5B98\u65B9 token \u4F30\u7B97\u300D\u7684\u771F\u5B9E\u538B\u7F29\u4E8B\u4EF6\u8282\u7701\u91CF\uFF08token\uFF09\u3002",
      input: "\u672A\u547D\u4E2D\u8F93\u5165",
      inputHelp: "\u771F\u5B9E API usage \u4E2D\u7684\u672A\u547D\u4E2D\u8F93\u5165 token\u3002",
      cacheRead: "\u7F13\u5B58\u547D\u4E2D",
      cacheReadHelp: "\u771F\u5B9E API usage \u4E2D\u7684\u7F13\u5B58\u8BFB\u53D6 token\uFF1B\u8FD9\u662F\u8BA1\u8D39\u9879\uFF0C\u4E0D\u662F\u8282\u7701\u91CF\u3002",
      output: "\u6A21\u578B\u8F93\u51FA",
      outputHelp: "\u771F\u5B9E API usage \u4E2D\u7684\u8F93\u51FA token\u3002",
      corpusLine: "\u5168\u5E93\u6837\u672C\uFF1A{calls} \u6B21\u8BF7\u6C42 / \u6D88\u8017 {consumed} tok\uFF1B\u771F\u5B9E\u53EF\u8BA1\u91CF\u8282\u7701 {saved} tok\uFF08{events} \u6B21\u4E8B\u4EF6\uFF09\uFF1B\n\u53E6\u6709 {bytesEvents} \u6B21\u4EC5\u8BB0\u5F55\u5B57\u8282\u7684\u5386\u53F2\u538B\u7F29\uFF08{bytes} B\uFF09\uFF0C\u672A\u8BA1\u5165\u771F\u5B9E\u503C\u3002"
    },
    table: {
      scenario: "\u53E3\u5F84",
      basis: "\u6570\u636E\u5C5E\u6027",
      savedPerM: "\u6BCF\u767E\u4E07\u6D88\u8017\u53EF\u7701",
      ratio: "\u8282\u7701\u6BD4\u4F8B",
      cost: "\u9884\u8BA1\u8282\u7701\u8D39\u7528"
    },
    money: "{value} \u5143",
    perMillion: {
      title: "\u6BCF 100 \u4E07 Token \u7684\u9884\u8BA1\u8282\u7701",
      help: "\u4EE5\u300C\u5DF2\u6D88\u8017 1,000,000 token\u300D\u4E3A\u57FA\u51C6\uFF0C\u6309\u4E09\u79CD\u53E3\u5F84\u6298\u7B97\u53EF\u8282\u7701\u7684 token \u4E0E\u8D39\u7528\uFF08\u8D39\u7528\u6309\u7F13\u5B58\u8BFB\u53D6\u4EF7 0.5 \u5143/\u767E\u4E07 token\uFF0C\u4FDD\u5B88\u53E3\u5F84\uFF0C\u4E0D\u662F\u8D26\u5355\uFF09\u3002",
      same: "\u5F53\u524D\u6837\u672C\u7684\u4E09\u6863\u53E3\u5F84\u76F8\u540C\uFF1A\u5E93\u91CC\u53EA\u6709\u300C\u538B\u7F29\u524D\u540E\u90FD\u7ECF\u8FC7\u5B98\u65B9 token \u4F30\u7B97\u300D\u7684\u4E8B\u4EF6\uFF0C\u5C1A\u65E0\u4EC5\u5B57\u8282\u7684\u5386\u53F2\u538B\u7F29\u53EF\u6298\u7B97\u3002",
      factor: "\u6362\u7B97\u7CFB\u6570\uFF1A\u5B9E\u6D4B {ratio} token/byte\uFF08\u6765\u81EA {events} \u6B21\u5E26\u5B98\u65B9\u4F30\u7B97\u7684\u771F\u5B9E\u538B\u7F29\u4E8B\u4EF6\uFF09\u3002"
    },
    projects: {
      title: "\u9879\u76EE\u6210\u672C\u6536\u76CA\u4F30\u7B97\uFF08\u4E2D\u6027\u53E3\u5F84\uFF09",
      help: "\u57FA\u7EBF\u6D88\u8017\u4F18\u5148\u53D6\u672C\u673A\u771F\u5B9E\u9879\u76EE\u6837\u672C\uFF1B\u5927\u578B SaaS \u65E0\u771F\u5B9E\u6837\u672C\uFF0C\u4E3A\u533A\u95F4\u63A8\u7B97\u3002\u8282\u7701\u91D1\u989D\u6309\u7F13\u5B58\u8BFB\u53D6\u4EF7 0.5 \u5143/\u767E\u4E07 token \u6298\u7B97\u3002",
      colScale: "\u9879\u76EE\u89C4\u6A21",
      colBefore: "\u65E0 ControlX \u9884\u8BA1",
      colAfter: "\u4F7F\u7528\u540E\u9884\u8BA1",
      colNeutral: "\u9884\u8BA1\u8282\u7701\uFF08\u4E2D\u6027\uFF09",
      colOptimistic: "\u9884\u8BA1\u8282\u7701\uFF08\u4E50\u89C2\u4E0A\u9650\uFF09",
      basisReal: "\u771F\u5B9E\u6837\u672C",
      basisExtrapolated: "\u63A8\u7B97",
      typical: "\uFF08\u5178\u578B {value}\uFF09",
      costSub: "\uFF08{value} \u5143\uFF09",
      sources: "\u53C2\u8003\u6765\u6E90\uFF1A",
      sourceSeparator: "\uFF1B"
    }
  },
  apiError: {
    INVALID_PARAM: "\u53C2\u6570\u65E0\u6548",
    PAYLOAD_TOO_LARGE: "\u8BF7\u6C42\u4F53\u8FC7\u5927",
    INVALID_JSON: "\u8BF7\u6C42\u4F53\u4E0D\u662F\u5408\u6CD5 JSON",
    INVALID_BODY: "\u8BF7\u6C42\u4F53\u683C\u5F0F\u65E0\u6548",
    MISSING_PARAM: "\u7F3A\u5C11\u5FC5\u586B\u53C2\u6570",
    CACHE_UNAVAILABLE: "\u5DE5\u5177\u7F13\u5B58\u670D\u52A1\u672A\u5C31\u7EEA",
    CONTEXT_UNAVAILABLE: "\u4E0A\u4E0B\u6587\u5206\u6790\u670D\u52A1\u672A\u5C31\u7EEA",
    TASK_SERVICE_UNAVAILABLE: "\u4EFB\u52A1\u670D\u52A1\u672A\u5C31\u7EEA",
    PROJECT_SERVICE_UNAVAILABLE: "\u9879\u76EE\u670D\u52A1\u672A\u5C31\u7EEA",
    INVALID_URL: "\u8BF7\u6C42 URL \u65E0\u6548",
    AUTO_UNAVAILABLE: "AUTO \u670D\u52A1\u672A\u5C31\u7EEA",
    NOT_FOUND: "\u63A5\u53E3\u4E0D\u5B58\u5728",
    BUDGET_UNAVAILABLE: "\u9884\u7B97\u670D\u52A1\u672A\u5C31\u7EEA",
    DETOUR_UNAVAILABLE: "\u5F2F\u8DEF\u5B88\u536B\u670D\u52A1\u672A\u5C31\u7EEA",
    METHOD_NOT_ALLOWED: "\u8BF7\u6C42\u65B9\u6CD5\u4E0D\u53D7\u652F\u6301",
    INVALID_RANGE: "\u7EDF\u8BA1\u8303\u56F4\u65E0\u6548",
    BUDGET_NO_LIMIT: "\u6CA1\u6709\u53EF\u7528\u7684\u9884\u7B97\u4E0A\u9650",
    BUDGET_SAVE_FAILED: "\u4FDD\u5B58\u9884\u7B97\u8BBE\u7F6E\u5931\u8D25",
    DETOUR_SAVE_FAILED: "\u4FDD\u5B58\u5F2F\u8DEF\u5B88\u536B\u8BBE\u7F6E\u5931\u8D25",
    DOWNGRADE_UNAVAILABLE: "\u5F53\u524D\u65E0\u6CD5\u964D\u6863",
    GATE_NOT_FOUND: "\u8BE5\u62E6\u622A\u5DF2\u5931\u6548",
    INVALID_ACTION: "\u4E0D\u652F\u6301\u7684\u5904\u7406\u65B9\u5F0F",
    INVALID_BUDGET: "\u9884\u7B97\u8BBE\u7F6E\u4E0D\u5408\u6CD5",
    INVALID_DETOUR: "\u5F2F\u8DEF\u5B88\u536B\u8BBE\u7F6E\u4E0D\u5408\u6CD5",
    RESOLVE_FAILED: "\u5904\u7406\u95F8\u95E8\u5931\u8D25",
    RESUME_FAILED: "\u6062\u590D\u8FC7\u7A0B\u5931\u8D25",
    RESUME_UNAVAILABLE: "\u65E0\u6CD5\u6062\u590D\u8BE5\u8BF7\u6C42",
    FORBIDDEN: "\u65E0\u8BBF\u95EE\u6743\u9650",
    INTERNAL: "\u63D2\u4EF6\u5185\u90E8\u9519\u8BEF",
    HTTP_ERROR: "\u8BF7\u6C42\u5931\u8D25\uFF08HTTP {status}\uFF09",
    NETWORK: "\u7F51\u7EDC\u4E0D\u53EF\u7528\uFF0C\u8BF7\u68C0\u67E5\u672C\u5730\u670D\u52A1\u662F\u5426\u5728\u8FD0\u884C",
    BAD_RESPONSE: "\u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6548\u54CD\u5E94"
  }
};

// locale/en.json
var en_default = {
  panel: {
    label: "ControlX",
    title: "ControlX \xB7 AI Resource Optimization Engine",
    help: "ControlX monitors token usage, chooses the reasoning effort automatically (AUTO), compresses and reuses tool output, and analyses cost and waste. All data stays local.",
    localStatus: "Local"
  },
  tabs: {
    label: "Tabs",
    overview: "Overview",
    calls: "Calls",
    tasks: "Tasks",
    report: "Cost analysis",
    settings: "Settings",
    cache: "Tool cache",
    context: "Context analysis",
    budget: "Budget"
  },
  common: {
    all: "All",
    allTasks: "All tasks",
    analysisOnly: "Read-only",
    callsShort: "calls",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    exportCsv: "Export CSV",
    help: "Help",
    loading: "Loading\u2026",
    next: "Next",
    noPrice: "Price not configured",
    prev: "Prev",
    refresh: "Refresh",
    retry: "Retry",
    rows: "rows",
    save: "Save",
    saved: "Saved",
    saving: "Saving\u2026",
    sessions: "sessions",
    unknown: "Unknown",
    untitled: "Untitled task"
  },
  error: {
    generic: "Request failed, please retry",
    network: "Network unavailable; check that the local service is running"
  },
  footer: {
    poweredBy: "Powered by ZHIRAI",
    copyright: "\xA9 2026 ZHIRAI Technology"
  },
  chart: {
    empty: "No data yet",
    trend: "Token trend chart",
    calls: "Daily calls chart",
    share: "Share chart"
  },
  overview: {
    rangeLabel: "Range",
    range: {
      today: "Today",
      session: "Session",
      task: "Task",
      all: "All"
    },
    cards: {
      todayTokens: "Tokens today",
      sessionTokens: "Session tokens",
      taskTokens: "Task tokens",
      cacheHitRate: "Cache hit rate",
      missInput: "Cache-miss input",
      output: "Output tokens",
      calls: "Calls",
      cost: "Estimated cost",
      findings: "Findings",
      allTime: "All-time tokens"
    },
    help: {
      todayTokens: "Total tokens since local midnight (sum of the four buckets).",
      sessionTokens: "Total tokens of the active session; falls back to the most recent session when no session id is supplied.",
      taskTokens: "Total tokens of the latest turn (auto task).",
      cacheHitRate: "Cache hit rate = cache-read tokens \xF7 (cache-read + cache-miss input).",
      missInput: "Cache-miss input tokens: the newly sent part that did not hit the prompt cache.",
      output: "Total model output tokens; reasoning tokens are tracked separately.",
      calls: "Number of model calls in the range (deduplicated final records per turn/step).",
      cost: "Locally estimated from the price table, not a real bill. When no price is configured this shows \u201CPrice not configured\u201D instead of 0.",
      findings: "Findings produced by tasks in the range (repeated read, repeated build, step inflation, cost anomaly, \u2026).",
      trend: "Daily aggregates: line = total tokens, bars = calls. Switch between 7 and 30 days.",
      rankModels: "Token share by model (top 5).",
      rankProjects: "Token ranking by project.",
      rankTasks: "Token ranking by task; click a task to open its cost report.",
      allTime: "Total tokens across all history, including sessions imported from the projection cache."
    },
    trend: {
      title: "Trend",
      tokens: "Token trend",
      calls: "Daily calls"
    },
    rank: {
      models: "Model share",
      projects: "Project ranking",
      tasks: "Task ranking"
    },
    days: {
      "7": "7 days",
      "30": "30 days"
    },
    empty: "No calls yet \u2014 run one model call and data appears here",
    emptyRank: "No ranking data yet",
    importedSessions: "Imported {n} historical sessions",
    auto: {
      title: "AUTO reasoning",
      help: "AUTO versus manual token / cost / success-rate comparison, plus the effort distribution of AUTO decisions. Shows an empty state until the host endpoints are ready."
    }
  },
  calls: {
    filter: {
      range: "Time range",
      model: "Model",
      task: "Task",
      flaggedOnly: "Flagged only"
    },
    range: {
      "7": "Last 7 days",
      "30": "Last 30 days",
      all: "All",
      today: "Today"
    },
    table: {
      time: "Time",
      model: "Model",
      task: "Task",
      missInput: "Cache-miss",
      cacheRead: "Cache read",
      cacheWrite: "Cache write",
      output: "Output",
      total: "Total",
      cost: "Cost",
      duration: "Duration",
      flag: "Flag"
    },
    flagged: "Flagged",
    normal: "OK",
    empty: "No calls recorded yet \u2014 they appear after the next model call"
  },
  tasks: {
    filter: {
      type: "Task type",
      status: "Status"
    },
    table: {
      name: "Task",
      project: "Project",
      type: "Type",
      status: "Status",
      calls: "Calls",
      missInput: "Cache-miss",
      cacheRead: "Cache read",
      cacheWrite: "Cache write",
      output: "Output",
      total: "Total",
      cost: "Cost",
      findings: "Findings",
      started: "Started",
      select: "Select"
    },
    empty: "No tasks yet \u2014 a conversation turn creates one automatically",
    help: {
      subview: "Tasks and Projects are two sub-views inside the same tab: tasks are created per turn, projects aggregate by working directory. Switching sub-views never changes the seven top-level tabs.",
      create: "Create a task manually: the name is required, the type decides the baseline it compares against, and the session defaults to the latest active one.",
      merge: "Merging folds the selected tasks into one; calls and cost statistics merge too. Only tasks from the same session can be merged."
    },
    subview: {
      tasks: "Tasks",
      projects: "Projects"
    },
    newTask: "New task",
    newTaskTitle: "New task",
    newTaskName: "Task name",
    newTaskType: "Task type",
    newTaskSession: "Session",
    newTaskCreate: "Create",
    created: "Task created",
    merge: "Merge",
    mergeTitle: "Merge tasks",
    mergeName: "Merged name",
    mergeConfirm: "Merge",
    mergeSelected: "Selected tasks",
    mergeHint: "Select two or more tasks from the same session to merge",
    merged: "Merged",
    exportReport: "Export report",
    selectOneForExport: "Select exactly one task before exporting",
    nameEmpty: "Name is required",
    openDetail: "Open task detail",
    subviewLabel: "Sub-view",
    helpList: "Tasks are created per turn. Type and status can be edited directly in the table; click any row to open the detail drawer, and select tasks to merge or export a report."
  },
  status: {
    pending: "Pending",
    running: "Running",
    completed: "Completed",
    paused: "Paused",
    failed: "Failed"
  },
  type: {
    "simple-edit": "Simple edit",
    "normal-dev": "Normal development",
    "complex-dev": "Complex development",
    troubleshoot: "Troubleshooting",
    "project-analysis": "Project analysis"
  },
  finding: {
    repeated_read: "Repeated file read",
    repeated_tool: "Repeated tool call",
    repeated_build: "Repeated build",
    repeated_test: "Repeated test run",
    repeated_deploy: "Repeated deploy",
    confirmation_rounds: "Possible extra confirmation rounds",
    repeated_plan: "Possible repeated planning",
    repeated_summary: "Possible repeated summary",
    step_inflation: "Step count above baseline",
    cache_hit_drop: "Cache hit rate dropped",
    task_cost_anomaly: "Task cost anomaly"
  },
  severity: {
    info: "Info",
    warn: "Warn",
    high: "High"
  },
  report: {
    taskLabel: "Task",
    pickTask: "Select a task",
    empty: "Select a task above to see its cost report",
    notFound: "This task has no cost data",
    metrics: {
      calls: "Calls",
      tokens: "Total tokens",
      cost: "Estimated cost",
      duration: "Duration",
      steps: "Model steps",
      toolCalls: "Tool calls"
    },
    percentile: {
      calls: "Call percentile",
      tokens: "Token percentile"
    },
    help: {
      percentile: "Percentile against the same task-type baseline (0\u2013100, higher means costlier). Empty when there are too few samples.",
      baseline: "Median and p80 of completed tasks with the same project and task type. No conclusion below 5 samples.",
      findings: "Read-only analysis results: repeated reads, repeated build/test, step inflation, cache drop, cost anomaly, etc. Each check can be disabled in Settings.",
      topCalls: "The costliest model calls of this task with the reason (large input / low cache hit / large output / retry).",
      suggestions: "Suggestions only, never executed automatically. Phase 1 performs no intervention."
    },
    baseline: {
      metric: "Metric",
      median: "Median",
      p80: "p80",
      samples: "Samples"
    },
    baselineInsufficient: "Not enough samples for a baseline conclusion",
    baselineInsufficientShort: "Too few samples",
    interference: "Concurrent interference",
    findings: "Findings",
    noFindings: "No findings",
    topCalls: {
      turn: "Turn/Step",
      reason: "Reason"
    },
    noCalls: "No calls",
    suggestions: "Suggestions",
    noSuggestions: "No suggestions",
    baselineTitle: "Baseline",
    topCallsTitle: "Top cost calls",
    auto: {
      title: "AUTO vs manual",
      help: "Input / output / reasoning / cache-read tokens, cost, task success rate and average tokens per task, split by whether a call ran under AUTO or manual mode. Cost needs the price table on the Settings page; without a price it shows 'Price not configured'.",
      historyTitle: "Recent AUTO decisions",
      historyHelp: "The latest 20 AUTO decisions: session, turn/step, action, effort change, stage, reasons and whether it was applied. In monitor-only mode applied reads 'Recorded only'.",
      globalHint: "No task selected: below is the global AUTO comparison"
    }
  },
  settings: {
    savedState: "Save state",
    notChanged: "Unchanged",
    export: "Export CSV",
    reset: "Reset defaults",
    resetConfirm: "Reset all settings to their defaults?",
    section: {
      capture: "Capture",
      analytics: "Analyses",
      thresholds: "Thresholds",
      prices: "Prices",
      data: "Data",
      compression: "Tool output cache",
      context: "Context analysis",
      auto: "AUTO reasoning"
    },
    help: {
      capture: "The capture switch controls whether usage is recorded. Observe-only keeps analysis non-intervening. The evidence limit caps how much text findings may keep.",
      analytics: "Each analysis can be disabled individually; disabling it stops that finding type from being produced.",
      thresholds: "Numeric thresholds used by the checks; changes take effect immediately.",
      prices: "Configure the four bucket prices per provider + model. The unit is the billing unit (default 1,000,000 tokens). Costs are local estimates, not real bills.",
      data: "The projection-cache import is read-only and never modifies sessions. CSV export includes a UTF-8 BOM and formula-injection escaping.",
      compression: "Compresses long tool results and replaces them with a summary to save context tokens. Replacements are written to the session log (visible in history), while the full original stays in a local blob and can be restored any time. Observe mode records and stores without replacing what the model sees. Phase 2 defaults to observe mode.",
      context: "Detect only, never rewrite. Analyses duplicate content in the current context and estimates savings versus KV-cache risk; dry-run by default. Thresholds and the risk factor drive candidate and risk decisions; when no price is configured the cache-read ratio estimates risk cost.",
      auto: "AUTO classifies task difficulty from local events only and never calls a model for this. Picking a tier manually exits AUTO. Initial effort may only be OFF/LOW and escalation is one level at a time; environment failures (path, permission, dependency, network) never escalate. Monitor-only records decisions without switching the tier."
    },
    enabled: "Capture usage",
    observeOnly: "Observe only",
    alertOnly: "Alert only",
    evidenceTextLimit: "Evidence text limit",
    analytics: {
      repeatedRead: "Repeated file read",
      repeatedTool: "Repeated tool call",
      repeatedBuild: "Repeated build",
      repeatedTest: "Repeated test run",
      repeatedDeploy: "Repeated deploy",
      confirmationRounds: "Confirmation rounds",
      repeatedPlan: "Repeated planning",
      repeatedSummary: "Repeated summary",
      stepInflation: "Step inflation",
      cacheHitDrop: "Cache hit drop",
      taskCostAnomaly: "Task cost anomaly"
    },
    thresholds: {
      repeatedReadCount: "Repeated read count",
      repeatedToolCount: "Repeated tool count",
      repeatedCommandCount: "Repeated command count",
      confirmationMaxChars: "Confirmation max chars",
      confirmationRounds: "Confirmation rounds",
      repeatedTextCount: "Repeated text count",
      inflationFactor: "Inflation factor",
      simpleEditCallCap: "Simple-edit call cap",
      normalDevCallCap: "Normal-dev call cap",
      cacheDropFactor: "Cache drop factor",
      costAnomalyFactor: "Cost anomaly factor",
      minBaselineSamples: "Min baseline samples"
    },
    auto: {
      on: "Enabled",
      off: "Disabled",
      monitorBadge: "Monitor only",
      enabled: "Enable AUTO reasoning",
      includeSubagents: "Include subagent sessions",
      monitorOnly: "Monitor only (record, do not apply)",
      resetOnNewTurn: "Re-classify on each new task",
      initial: "Initial effort",
      initialHelp: "Per task type, set AUTO's starting effort. Only OFF/LOW are allowed: a task never starts at HIGH/MAX. The initial cap applies to every type.",
      maxInitial: "Initial effort cap",
      reasoningFailuresToEscalate: "Reasoning failures to escalate",
      filesForComplex: "Files for a complex task",
      maxStepsWithoutProgress: "Max steps without progress",
      maxEscalationsPerTask: "Max escalations per task"
    },
    price: {
      provider: "Provider",
      model: "Model",
      input: "Cache-miss price",
      cacheRead: "Cache-read price",
      cacheWrite: "Cache-write price",
      output: "Output price",
      currency: "Currency",
      unitTokens: "Unit tokens",
      effectiveAt: "Effective at",
      actions: "Actions",
      add: "Add price",
      invalid: "Provider and model are required"
    },
    pricesEmpty: "No prices yet \u2014 add one to estimate costs",
    import: {
      button: "Import projection cache",
      idle: "Not imported",
      result: "Import finished"
    },
    compression: {
      mode: "Mode",
      blobs: "Blobs",
      usage: "Usage",
      missing: "Missing",
      statsIdle: "Loading storage state\u2026",
      minBytes: "Min bytes",
      selectiveBytes: "Selective summary threshold",
      smartBytes: "Smart compression threshold",
      maxCacheMB: "Cache limit (MB)",
      ttlDays: "Retention days",
      type: {
        text: "Plain text",
        "build-log": "Build log",
        "test-output": "Test output",
        json: "JSON",
        xml: "XML",
        "file-list": "File list",
        "zip-list": "ZIP & other text"
      },
      verify: "Verify",
      clear: "Clear cache",
      verifyMissing: "missing",
      verifyOrphan: "orphan",
      verifyMismatch: "hash mismatch",
      clearConfirm: "Clear the entire tool output cache? This cannot be undone.",
      cleared: "Cleared",
      storageIdle: "Not checked"
    },
    context: {
      mode: "Mode",
      modeNote: "Detect only, never rewrites",
      minOccurrences: "Min occurrences",
      minSurfaceNodes: "Min surface nodes",
      maxCandidates: "Max candidates",
      riskFactor: "Risk factor",
      assumedCacheReadRatio: "Assumed cache-read ratio"
    }
  },
  cache: {
    cards: {
      entries: "Cached results",
      original: "Original size",
      compressed: "Compressed size",
      saved: "Estimated saved"
    },
    help: {
      entries: "Number of raw tool outputs recorded (repeated calls count separately; dedupe hits are counted on their own).",
      original: "Sum of the original bytes of every cached tool output.",
      compressed: "Sum of the compressed bytes actually written to disk.",
      saved: "Estimated saving = original size \u2212 compressed size (bytes and percentage). This estimates disk usage, not billing savings.",
      table: "Cached tool outputs newest first. Click any row to read the original text. \u201CNot recoverable\u201D means the blob file was pruned or is missing.",
      viewer: "The drawer reads the local original blob 8 KB at a time with previous/next paging. It is read-only and never modifies sessions or cache content."
    },
    dedupe: "Dedupe hits",
    missingWarn: "Missing blobs",
    filter: {
      tool: "Tool",
      toolPlaceholder: "Filter by tool name",
      recoverable: "Recoverable",
      all: "All",
      recoverableOnly: "Recoverable",
      notRecoverable: "Not recoverable"
    },
    table: {
      tool: "Tool",
      original: "Original",
      compressed: "Compressed",
      compression: "Compression",
      mode: "Mode",
      session: "Session",
      time: "Time",
      recoverable: "Recoverable"
    },
    mode: {
      off: "Off",
      observe: "Observe",
      on: "Auto-compress"
    },
    recoverable: {
      yes: "Recoverable",
      no: "Not recoverable"
    },
    empty: "No cached tool outputs yet \u2014 one large tool output records automatically",
    openViewer: "Open original",
    viewer: {
      title: "Tool output source",
      blobId: "Blob ID",
      hash: "Hash",
      size: "Size",
      type: "Type",
      tool: "Tool",
      session: "Session",
      time: "Time",
      summary: "Summary",
      summaryEmpty: "(Summary appears once content loads)",
      notRecoverable: "The original blob is missing or was pruned, so it cannot be shown.",
      emptyContent: "This segment has no content to show.",
      range: "Range",
      total: "Total",
      prev: "Previous",
      next: "Next",
      close: "Close"
    }
  },
  context: {
    sessionLabel: "Session",
    sessionDefault: "Latest active session",
    refreshAnalysis: "Refresh analysis",
    mode: {
      off: "Off",
      "dry-run": "Detect only (dry-run)"
    },
    readOnly: "Read-only",
    protected: "Protected",
    cards: {
      nodes: "Surface nodes",
      tokens: "Estimated tokens",
      candidates: "Candidates",
      savings: "Potential savings",
      riskyHint: "risky"
    },
    help: {
      page: "Detect only, never rewrite. This page analyses duplicate content and KV-cache risk in the current context and defaults to dry-run. Rewriting context breaks the cached prefix, which usually costs more than the tokens saved, so Phase 3 ships no automatic rewriting. \u201CRecord dry-run suggestions\u201D only writes candidates to local records and never touches the session.",
      nodes: "Surface nodes = number of messages or segments in this request context (system / developer / user / assistant / tool).",
      tokens: "Context tokens estimated from character counts, not an official billing figure.",
      candidates: "Removable duplicated content items; a contentHash must reach the minimum occurrence threshold to be counted.",
      savings: "Estimated tokens saved if every candidate were removed; the extra cost of an invalidated KV cache is not deducted.",
      composition: "Context share by role and by source. Protected sources (system / user / dsh-mnemon \u2026) can never become removal candidates.",
      candidateTable: "Click a candidate row to expand where it appears (turn / step / seq / tokens). The risk badge shows safe / risky / unknown plus the reason.",
      history: "History of recorded dry-run suggestions. Local records only; nothing is ever rewritten."
    },
    section: {
      composition: "Context composition",
      candidates: "Duplicate candidates",
      history: "Optimization history"
    },
    roleBar: "By role",
    sources: "By source",
    role: {
      system: "System",
      developer: "Developer",
      user: "User",
      assistant: "Assistant",
      tool: "Tool"
    },
    kind: {
      "tool-result": "Tool result",
      "file-content": "File content"
    },
    table: {
      kind: "Kind",
      subject: "Subject",
      occurrences: "Occurrences",
      removable: "Removable",
      risk: "Cache risk",
      advice: "Advice"
    },
    risk: {
      safe: "Safe",
      risky: "Risky",
      unknown: "Unknown"
    },
    advice: {
      recommend: "Recommended",
      avoid: "Not advised"
    },
    occ: {
      title: "Occurrences",
      riskLine: "Risk reason",
      seq: "seq",
      turn: "Turn",
      step: "Step",
      role: "Role",
      source: "Source",
      tokens: "tokens",
      bytes: "Bytes",
      costLine: "Saving / extra cost"
    },
    totalRows: "Total",
    recordDryRun: "Record dry-run suggestions",
    recordedNote: "Recorded {n} suggestions",
    emptySession: "This session has no analysable context yet \u2014 send a turn, then refresh",
    emptyCandidates: "No removable duplicates found",
    emptyHistory: "No dry-run records yet \u2014 use the button above to record one",
    emptyComposition: "No composition data yet",
    verified: "verified",
    history: {
      time: "Time",
      type: "Type",
      original: "Original",
      optimized: "Optimized",
      savings: "Estimated savings",
      cacheImpact: "Cache impact",
      status: "Status"
    }
  },
  taskdetail: {
    title: "Task detail",
    help: "This drawer summarises the task metrics, the nine summary fields, write/command aggregation, findings and call details. \u201CAuto-generated (local)\u201D means the text came from a local draft; saving turns it into an edited version. Exports read local data only.",
    openReport: "Cost analysis",
    close: "Close",
    notFound: "Task not found or has no detail data",
    name: "Task name",
    metrics: {
      calls: "Calls",
      total: "Total tokens",
      cost: "Estimated cost",
      duration: "Duration"
    },
    buckets: {
      missInput: "Cache-miss input",
      cacheRead: "Cache read",
      cacheWrite: "Cache write",
      output: "Output"
    },
    summary: "Task summary",
    summaryHelp: "The nine summary fields record the objective, output and next steps of the task. They stay in the local database and can be exported as JSON/Markdown/CSV; nothing is written to the session log or mnemon.",
    autoDraft: "Auto-generated (local)",
    edited: "Edited",
    unsaved: "Unsaved",
    savedState: "Saved",
    saved: "Summary saved",
    saveSummary: "Save summary",
    writes: {
      tool: "Tool",
      target: "Target",
      command: "Command",
      count: "Count"
    },
    helpWrites: "Aggregates files written and commands executed by this task, grouped by tool and target, for reviewing the actual change scope.",
    toolCalls: "tool calls",
    emptyWrites: "No file or command changes yet",
    findings: "Findings",
    helpFindings: "Read-only analysis results for this task (repeated reads, repeated builds, step inflation, cost anomalies \u2026).",
    emptyFindings: "No findings",
    calls: "Calls (first 50)",
    helpCalls: "Lists the model calls of this task by time, up to 50 rows. Use the Calls tab filtered by task for the full list.",
    emptyCalls: "No calls",
    export: "Export",
    writesTitle: "Writes / commands"
  },
  summary: {
    task: {
      objective: "Objective",
      completed: "Completed work",
      decisions: "Key decisions",
      files: "Changed files",
      apiChanges: "API changes",
      tests: "Test results",
      pending: "Open items",
      nextSteps: "Next steps",
      tokenStats: "Token usage"
    }
  },
  projects: {
    title: "Projects",
    help: {
      list: "Projects aggregate sessions and tasks by working directory. The summary status shows whether a saved summary version exists; draft suggestions are generated locally."
    },
    empty: "No projects yet \u2014 they appear after the first conversation",
    open: "Open project summary",
    table: {
      project: "Project path",
      sessions: "Sessions",
      tasks: "Tasks",
      calls: "Calls",
      tokens: "Tokens",
      cost: "Cost",
      lastActivity: "Last activity",
      summary: "Summary"
    },
    summary: {
      saved: "Saved",
      draft: "Draft",
      none: "No summary"
    },
    editor: {
      title: "Project summary",
      help: "The eight project summary sections are stored locally to record the project state and constraints. Drafts are generated locally; saving an edited version creates a new version with an incremented number and replaces the previous draft. Nothing is written to mnemon or the session log.",
      close: "Close",
      save: "Save summary",
      savedNote: "Saved",
      draftHint: "These are locally generated draft suggestions; save to create a version",
      draftSuggestions: "Draft suggestions",
      applyDraft: "Apply all drafts",
      helpDraft: "Draft suggestions are local reference text; applying fills the sections, and saving is still required."
    },
    section: {
      overview: "Overview",
      architecture: "Architecture",
      database: "Database",
      apis: "Key APIs",
      completed: "Completed modules",
      status: "Current status",
      pending: "Open items",
      constraints: "User constraints"
    }
  },
  auto: {
    help: "AUTO reasoning: classifies each task from local signals and starts at OFF/LOW; only reasoning failures escalate one level (OFF \u2192 LOW \u2192 HIGH \u2192 MAX), while environment failures (path, permission, dependency, network) never escalate. Local rules only, no extra model calls; picking a tier manually exits AUTO.",
    chipTitle: "AUTO status: the reasoning tier follows task difficulty; choosing a tier manually exits AUTO",
    mode: {
      auto: "AUTO",
      manual: "Manual",
      off: "Off",
      unknown: "Unknown"
    },
    effort: {
      off: "Off",
      low: "Low",
      high: "High",
      max: "Max"
    },
    effortShort: {
      off: "Off",
      low: "Low",
      high: "High",
      max: "Max"
    },
    menu: {
      aria: "Open the AUTO reasoning menu",
      title: "AUTO reasoning",
      groupAuto: "Automatic",
      auto: "AUTO",
      autoHint: "Pick a tier per task; escalate only on reasoning failures",
      manual: "Manual tier",
      decision: "Latest decision",
      stage: "stage",
      noDecision: "No decisions yet",
      unavailable: "AUTO service is not ready (host endpoints disabled)",
      working: "Working\u2026"
    },
    manualFallback: "AUTO exited, but the official tier entry is unavailable; confirm the tier in the model selector.",
    manualFailed: "Exiting AUTO failed and the official tier entry is unavailable; check the service state.",
    estimated: "Est.",
    kpi: {
      saved: "Saved",
      extra: "Extra",
      savedVsManual: "Saved vs manual",
      extraVsManual: "Extra vs manual",
      autoManual: "AUTO / manual",
      savedHint: "Manual \u2212 AUTO; positive means AUTO saves",
      savedHelp: "Difference in average tokens per task (manual \u2212 AUTO); positive means AUTO saves.",
      noBaseline: "No baseline"
    },
    unavailable: "AUTO data is not ready: the host /auto/* endpoints are not enabled yet.",
    action: {
      classify: "Classify",
      escalate: "Escalate",
      hold: "Hold",
      reset: "Reset",
      "manual-exit": "Manual exit",
      skip: "Skip"
    },
    compare: {
      title: "AUTO vs manual",
      metric: "Metric",
      tasks: "Tasks",
      calls: "Calls",
      inputTokens: "Cache-miss input",
      cacheReadTokens: "Cache read",
      outputTokens: "Output",
      reasoningTokens: "Reasoning tokens",
      reasoningNote: "Reasoning tokens: use the API value when available; otherwise estimate them from reasoning content blocks and mark them as estimated.",
      estimatedSuffix: "(est.)",
      estimatedTitle: "Estimated value: the API did not return reasoning tokens, so this is estimated from reasoning content blocks (not an API value).",
      groupUsage: "Usage",
      groupEfficiency: "Efficiency",
      totalHelp: "Total-token comparison between AUTO and manual. The AUTO column carries an 'Est.' badge when it includes estimated reasoning tokens.",
      callsHelp: "Number of calls. One AUTO task may span several calls, so this differs from the task count.",
      successHint: "Completed \xF7 total turns",
      tableTitle: "Metrics",
      totalTokens: "Total tokens",
      cost: "Estimated cost",
      successRate: "Task success rate",
      avgTokensPerTask: "Avg tokens / task",
      effortDistribution: "Effort distribution",
      noEffort: "No effort data yet",
      estimates: "Includes estimates",
      decisionsUnit: "decisions",
      escalationsUnit: "escalations"
    },
    history: {
      empty: "No AUTO decisions yet",
      time: "Time",
      session: "Session",
      task: "Task",
      action: "Action",
      effort: "Effort",
      stage: "Stage",
      reason: "Reason",
      applied: "Applied",
      appliedYes: "Applied",
      appliedNo: "Recorded only"
    }
  },
  "live.today": "Today",
  "live.session": "Session",
  "live.saved": "Saved (est.)",
  "live.savedCost": "Saved cost",
  "live.priceUnset": "Price not set",
  "live.loadReference": "Load reference prices",
  "live.referenceNone": "No matching reference price \u2014 set it manually in Settings",
  "live.hide": "Hide live strip",
  "live.hint": "Open the token manager panel",
  "live.loading": "\u2026",
  "live.calls": "Calls",
  "live.sessionTokens": "Session",
  "live.context": "Context",
  "live.ofWindow": "of window",
  "live.compressMarker": "Compression line (hint only): this plugin never compacts history",
  "live.show": "Show usage strip",
  "auto.labelTagTitle": "AUTO is choosing the reasoning effort",
  brand: {
    zhName: "\u667A\u63A7\u5F15\u64CE",
    enName: "ControlX",
    tagline: "AI Resource Optimization Engine",
    slogan: "Make AI Work Smarter, Not Harder."
  },
  "overview.scopeNote": "Scope applies to the derived row; running totals stay visible",
  "overview.trend.expand": "Expand",
  "overview.trend.collapse": "Collapse",
  "auto.inline.title": "AUTO: choose the reasoning effort per task difficulty (manual OFF/LOW/HIGH/MAX stays in the menu)",
  "live.savedShort": "Saved",
  "live.balance": "Balance",
  "live.metric.input": "Input",
  "live.metric.compressed": "Saved",
  "live.metric.cacheHit": "Cache",
  "live.metric.billable": "Billed",
  "live.metric.context": "Context",
  "live.noData": "no data",
  "live.zero": "0",
  "live.hint.input": "Total input tokens of every real request in this session (subagents included), from provider usage.",
  "live.hint.compressed": "Tokens removed by tool-result compression that was actually applied to model requests (official estimator).",
  "live.hint.cacheHit": "Cache-hit input tokens reported by the provider (cache_read_input_tokens); shows no data when absent.",
  "live.hint.billable": "Full-price input tokens = uncached input + cache write; cache reads are billed separately at a lower rate.",
  "live.hint.context": "Context tokens the next request will send, computed locally with the official tokenMeter estimator.",
  "benefit.unavailable": "Benefit estimate unavailable (statistics service not ready)",
  budget: {
    title: "Budget",
    help: "Set a Token or cost limit. ControlX checks before the next model request and pauses the step at the guard so you choose. Cost is estimated locally from the price table, not a provider bill.",
    status: {
      off: "Off",
      unset: "No limit",
      ok: "OK",
      warn: "Warning",
      gate: "Budget guard",
      unavailable: "Unavailable"
    },
    scope: {
      day: "today",
      session: "this session",
      task: "this task"
    },
    unit: {
      tokens: "Token (M)",
      money: "Money"
    },
    todayLimit: "Today\u2019s budget",
    todayUsed: "Used today",
    todayRemaining: "Remaining today",
    nextEstimate: "Next request estimate",
    nextEstimateHelp: "Input uses the current context or latest usage; output uses p50\u2013p80 history for the same model and task type. Fewer than 3 valid samples shows \u2014. No external model is called.",
    progress: "Budget usage",
    progressHelp: "Today resets at local midnight; this session includes subagents; the task keeps its attribution after a budget pause and resume. Any scope reaching its limit applies.",
    unlimited: "Unlimited",
    unavailable: "Unavailable",
    line80: "80% warning",
    line100: "100% guard",
    used: "Used",
    remaining: "Remaining",
    estimate: {
      input: "Input",
      output: "Output",
      range: "Next request",
      samples: "Samples",
      source: "Source",
      estimated: "Estimate",
      unavailable: "Estimate unavailable",
      reason: {
        insufficient_samples: "Fewer than 3 valid samples",
        no_model: "No model request recorded yet",
        no_input: "No context data yet",
        price_unavailable: "Price table is incomplete",
        no_session: "No session yet",
        samples_unavailable: "History unavailable",
        disabled: "Estimate is off"
      }
    },
    source: {
      same_model_same_task: "Same model \xB7 same task type",
      same_model_fallback: "Same model \xB7 other tasks"
    },
    estimatedNotice: "Local estimate, not a provider bill",
    priceIncomplete: "Money budget unavailable: the price table is incomplete. Fill in prices or switch to Token budget.",
    lastError: "Budget check failed; the original task continues. Budget protection is temporarily unavailable.",
    events: "Budget events",
    eventsHelp: "Stored locally only, capped at the latest 1000 rows. Warnings, gates, decisions and setting changes are recorded.",
    eventsEmpty: "No budget events yet",
    eventsHeader: {
      time: "Time",
      event: "Event",
      detail: "Action"
    },
    event: {
      warn: "80% warning",
      gate: "Guard waiting",
      pause: "Task paused",
      downgrade: "Continue one level down",
      continue_once: "Continue once",
      over_limit: "Actual over-limit",
      budget_changed: "Budget changed",
      check_error: "Budget check error"
    },
    settings: "Budget settings",
    settingsHelp: "The guard is off by default; when off, 1.4.0 behavior is immediately restored. Token budgets do not need prices; money budgets need complete prices. Blank means unlimited for that scope.",
    enable: "Enable budget",
    unitLabel: "Budget unit",
    unitHelp: "Tokens use existing usage totals, entered in M (1 = 1M); display scales K / M / B automatically. Money uses the current price table. Pick one unit; they are never mixed.",
    limit: {
      day: "Daily limit",
      session: "Current session limit",
      task: "Current task limit"
    },
    limitHelp: "Each scope may be left blank. Enabling the guard needs at least one limit; blank is not zero.",
    warnEnabled: "80% warning",
    estimateEnabled: "Next request estimate",
    save: "Save",
    saving: "Saving\u2026",
    reset: "Restore defaults",
    resetDone: "Defaults restored",
    savedOk: "Saved",
    error: {
      noLimit: "Set at least one budget limit before enabling the guard",
      invalidNumber: "A budget limit must be a number greater than or equal to 0, or blank",
      invalid: "Invalid budget settings",
      save: "Failed to save budget settings",
      load: "Failed to load budget data"
    },
    gate: {
      title: "The next step would exceed the budget for {scope}",
      used: "Used",
      limit: "Limit",
      remaining: "Remaining",
      estimate: "This step estimates",
      reserved: "Concurrent requests reserved {amount}",
      pause: "Pause task",
      pauseHint: "Stop the next model request; no automatic resume",
      downgrade: "Continue one level down",
      downgradeHint: "AUTO tasks only; {from} \u2192 {to}, next step only",
      once: "Continue once",
      onceHint: "Allow this request only; re-check before the next one",
      later: "Close and decide later",
      resumeUnavailable: "This session cannot resume automatically: pause, then resend manually.",
      actionFailed: "Action failed: {message}",
      resumedOnce: "Allowed once; budget is checked again before the next step",
      resumedDowngrade: "Lowered one level for the next step; AUTO restores its effort afterwards",
      paused: "Paused; no model request will be sent for the next step",
      close: "Close"
    },
    usage: {
      title: "Session usage details",
      total: "Official session tokens",
      input: "Cumulative input",
      cacheHit: "Cache hit",
      billable: "Billable input",
      output: "Output",
      compressed: "Compression saved",
      context: "Current context"
    },
    usageHelp: "Official session projection totals, the same source as the bottom bar: official session tokens = cumulative input (uncached + cache read + cache write) + output.",
    topbar: {
      day: "Today budget",
      session: "Session budget",
      task: "Task budget"
    }
  },
  "live.peak": "Peak",
  "live.offpeak": "Off-peak",
  "live.periodHelp": "DeepSeek bills peak hours on Beijing time: 09:00-12:00 and 14:00-18:00 on weekdays (= UTC 01:00-04:00 / 06:00-10:00); everything else is off-peak.",
  "live.toggle": "Expand or collapse usage details",
  "detour.title": "Detour guard",
  "detour.enable": "Enable detour guard",
  "detour.status.off": "Off",
  "detour.status.ok": "Normal",
  "detour.status.warn": "Warning",
  "detour.status.gate": "Blocked",
  "detour.steps": "Steps this turn",
  "detour.idle": "No progress",
  "detour.repeat": "Repeated action",
  "detour.turn": "Turn",
  "detour.limitSteps": "Step limit",
  "detour.limitIdle": "No-progress limit",
  "detour.limitRepeat": "Repeat limit",
  "detour.warn": "Warn",
  "detour.gate": "Block",
  "detour.savedOk": "Saved",
  "detour.reason.step_budget": "Step budget exceeded",
  "detour.reason.no_progress": "No progress",
  "detour.reason.repeated_action": "Repeated action",
  "detour.gate.title": "Detour detected",
  "detour.gate.steps": "Steps this turn",
  "detour.gate.pause": "Pause task",
  "detour.gate.once": "Continue once",
  overviewPage: {
    usageHelp: "{label} = uncached input {input} + cache read {cache} + output {output} = {total} (same basis as the official session usage)",
    unknownDirectory: "Unknown directory",
    tip: {
      tokens: "{date}: {value}",
      call: "{date}: {value} calls"
    },
    sessionWithLabel: "This session \xB7 {label}",
    currentSessionFallback: "the session shown on this page",
    help: {
      sessionUsage: "Token usage for this session ({name})",
      taskUsage: "Token usage for this task",
      todayUsage: "Token usage today",
      allTimeUsage: "All-time token usage",
      cacheHitRate: "Cache read \xF7 (cache read + uncached input); matches the percentage in the official status strip.",
      calls: "Number of requests in the current scope ({range}).",
      input: "Official \u201Cuncached input\u201D: tokens actually sent without hitting the cache.",
      cacheRead: "Official \u201Ccache read\u201D: input that hit the cache (cheap, but still counts toward token usage).",
      output: "Official \u201Coutput\u201D: tokens generated by the model.",
      cost: "Estimated from the price table in Settings, not a live bill; shows \u201CPrice not configured\u201D when no price is set."
    },
    label: {
      allTime: "All time",
      cacheHitRate: "Cache hit rate",
      calls: "Model calls",
      input: "Uncached input",
      cacheRead: "Cache read",
      output: "Output",
      cost: "Estimated cost",
      dailyTokens: "Daily token usage",
      dailyCalls: "Daily calls"
    },
    callSuffix: "{value} calls",
    callsSuffix: "{value} calls",
    panel: {
      auto: "AUTO reasoning",
      benefit: "Savings estimate",
      trend: "Daily usage",
      models: "Model share",
      projects: "Project ranking",
      tasks: "Task ranking"
    },
    days: {
      "7": "7 days",
      "30": "30 days"
    },
    aria: {
      panel: "Overview panels",
      days: "Days",
      range: "Scope"
    },
    trend: {
      collapse: "Collapse",
      expand: "Expand"
    }
  },
  benefitPage: {
    scenario: {
      conservative: "Conservative (measured)",
      neutral: "Neutral (measured events \xD7 measured reuse)",
      optimistic: "Optimistic ceiling (includes byte-based estimates)"
    },
    basis: {
      conservative: "Measured record",
      neutral: "Projection from measured records",
      optimistic: "Projection (more assumptions)"
    },
    real: {
      title: "Current measured performance",
      help: "All values come from this plugin's usage_records and tool_results: consumed = uncached input + cache read + output.\n\u201CMeasured compression savings\u201D only counts tool-result compression with official token estimates before and after that actually took effect (mode=on).",
      sessionConsumed: "Consumed this session",
      sessionConsumedHelp: "Actual consumption for this session (including subagents): {consumed} tokens across {calls} requests.",
      realSaved: "Measured compression savings",
      compressionEvents: "{count} effective compressions",
      realSavedHelp: "Tokens saved by measured compression events in this session where both before and after had official token estimates.",
      input: "Uncached input",
      inputHelp: "Uncached input tokens from actual API usage.",
      cacheRead: "Cache read",
      cacheReadHelp: "Cache-read tokens from actual API usage; these are billed, not savings.",
      output: "Model output",
      outputHelp: "Output tokens from actual API usage.",
      corpusLine: "Full corpus: {calls} requests / {consumed} tok consumed; measured savings {saved} tok ({events} events);\nplus {bytesEvents} legacy byte-only compressions ({bytes} B), not included in the measured value."
    },
    table: {
      scenario: "Scenario",
      basis: "Basis",
      savedPerM: "Saved per 1M consumed",
      ratio: "Savings rate",
      cost: "Estimated cost saved"
    },
    money: "CNY {value}",
    perMillion: {
      title: "Estimated savings per 1M tokens",
      help: "Based on 1,000,000 tokens consumed, projects savings in tokens and cost under three scenarios (cost valued at the cache-read price of CNY 0.5 per million tokens; an estimate, not a bill).",
      same: "All three scenarios are identical for this sample: the database only holds events with official token estimates before and after; no byte-only legacy compressions are available.",
      factor: "Conversion factor: measured {ratio} token/byte (from {events} measured compression events with official estimates)."
    },
    projects: {
      title: "Projected cost and savings (neutral scenario)",
      help: "Baseline usage prefers real local project samples; large SaaS projects have no real sample and use a range projection. Savings are valued at the cache-read price of CNY 0.5 per million tokens.",
      colScale: "Project scale",
      colBefore: "Without ControlX",
      colAfter: "With ControlX",
      colNeutral: "Savings (neutral)",
      colOptimistic: "Savings (optimistic ceiling)",
      basisReal: "Measured sample",
      basisExtrapolated: "Projection",
      typical: "(typical {value})",
      costSub: "(CNY {value})",
      sources: "Sources: ",
      sourceSeparator: "; "
    }
  },
  apiError: {
    INVALID_PARAM: "Invalid parameter",
    PAYLOAD_TOO_LARGE: "Request body too large",
    INVALID_JSON: "Request body is not valid JSON",
    INVALID_BODY: "Invalid request body",
    MISSING_PARAM: "Missing required parameter",
    CACHE_UNAVAILABLE: "Tool cache service unavailable",
    CONTEXT_UNAVAILABLE: "Context analysis service unavailable",
    TASK_SERVICE_UNAVAILABLE: "Task service unavailable",
    PROJECT_SERVICE_UNAVAILABLE: "Project service unavailable",
    INVALID_URL: "Invalid request URL",
    AUTO_UNAVAILABLE: "AUTO service unavailable",
    NOT_FOUND: "Not found",
    BUDGET_UNAVAILABLE: "Budget service unavailable",
    DETOUR_UNAVAILABLE: "Detour guard service unavailable",
    METHOD_NOT_ALLOWED: "Method not allowed",
    INVALID_RANGE: "Invalid range",
    BUDGET_NO_LIMIT: "No budget limit set",
    BUDGET_SAVE_FAILED: "Failed to save budget settings",
    DETOUR_SAVE_FAILED: "Failed to save detour guard settings",
    DOWNGRADE_UNAVAILABLE: "Downgrade unavailable",
    GATE_NOT_FOUND: "This gate is no longer active",
    INVALID_ACTION: "Unsupported action",
    INVALID_BUDGET: "Invalid budget settings",
    INVALID_DETOUR: "Invalid detour guard settings",
    RESOLVE_FAILED: "Failed to resolve the gate",
    RESUME_FAILED: "Failed to resume",
    RESUME_UNAVAILABLE: "Resume unavailable",
    FORBIDDEN: "Forbidden",
    INTERNAL: "Internal plugin error",
    HTTP_ERROR: "Request failed (HTTP {status})",
    NETWORK: "Network unavailable \u2014 check that the local service is running",
    BAD_RESPONSE: "Invalid response from the service"
  }
};

// locale/ja.json
var ja_default = {
  panel: {
    label: "ControlX",
    title: "ControlX \xB7 AI \u30EA\u30BD\u30FC\u30B9\u6700\u9069\u5316\u30A8\u30F3\u30B8\u30F3",
    help: "ControlX \u306F\u30C8\u30FC\u30AF\u30F3\u4F7F\u7528\u91CF\u3092\u76E3\u8996\u3057\u3001\u63A8\u8AD6\u30EC\u30D9\u30EB\u3092\u81EA\u52D5\u9078\u629E\u3057\uFF08AUTO\uFF09\u3001\u30C4\u30FC\u30EB\u51FA\u529B\u3092\u5727\u7E2E\u30FB\u518D\u5229\u7528\u3057\u3066\u30B3\u30B9\u30C8\u3068\u7121\u99C4\u3092\u5206\u6790\u3057\u307E\u3059\u3002\u3059\u3079\u3066\u306E\u30C7\u30FC\u30BF\u306F\u30ED\u30FC\u30AB\u30EB\u306B\u4FDD\u6301\u3055\u308C\u307E\u3059\u3002",
    localStatus: "\u30ED\u30FC\u30AB\u30EB"
  },
  tabs: {
    label: "\u30BF\u30D6",
    overview: "\u6982\u8981",
    calls: "\u547C\u3073\u51FA\u3057",
    tasks: "\u30BF\u30B9\u30AF",
    report: "\u30B3\u30B9\u30C8\u5206\u6790",
    settings: "\u8A2D\u5B9A",
    cache: "\u30C4\u30FC\u30EB\u30AD\u30E3\u30C3\u30B7\u30E5",
    context: "\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u5206\u6790",
    budget: "\u4E88\u7B97"
  },
  common: {
    all: "\u3059\u3079\u3066",
    allTasks: "\u3059\u3079\u3066\u306E\u30BF\u30B9\u30AF",
    analysisOnly: "\u8AAD\u307F\u53D6\u308A\u5C02\u7528",
    callsShort: "\u56DE",
    cancel: "\u30AD\u30E3\u30F3\u30BB\u30EB",
    delete: "\u524A\u9664",
    edit: "\u7DE8\u96C6",
    exportCsv: "CSV \u3092\u30A8\u30AF\u30B9\u30DD\u30FC\u30C8",
    help: "\u30D8\u30EB\u30D7",
    loading: "\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026",
    next: "\u6B21\u3078",
    noPrice: "\u4FA1\u683C\u672A\u8A2D\u5B9A",
    prev: "\u524D\u3078",
    refresh: "\u66F4\u65B0",
    retry: "\u518D\u8A66\u884C",
    rows: "\u884C",
    save: "\u4FDD\u5B58",
    saved: "\u4FDD\u5B58\u6E08\u307F",
    saving: "\u4FDD\u5B58\u4E2D\u2026",
    sessions: "\u30BB\u30C3\u30B7\u30E7\u30F3",
    unknown: "\u4E0D\u660E",
    untitled: "\u7121\u984C\u306E\u30BF\u30B9\u30AF"
  },
  error: {
    generic: "\u30EA\u30AF\u30A8\u30B9\u30C8\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002\u518D\u8A66\u884C\u3057\u3066\u304F\u3060\u3055\u3044",
    network: "\u30CD\u30C3\u30C8\u30EF\u30FC\u30AF\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093\u3002\u30ED\u30FC\u30AB\u30EB\u30B5\u30FC\u30D3\u30B9\u304C\u5B9F\u884C\u4E2D\u304B\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044"
  },
  footer: {
    poweredBy: "Powered by ZHIRAI",
    copyright: "\xA9 2026 ZHIRAI Technology"
  },
  chart: {
    empty: "\u30C7\u30FC\u30BF\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093",
    trend: "\u30C8\u30FC\u30AF\u30F3\u63A8\u79FB\u30B0\u30E9\u30D5",
    calls: "\u65E5\u5225\u547C\u3073\u51FA\u3057\u30B0\u30E9\u30D5",
    share: "\u5272\u5408\u30B0\u30E9\u30D5"
  },
  overview: {
    rangeLabel: "\u671F\u9593",
    range: {
      today: "\u4ECA\u65E5",
      session: "\u30BB\u30C3\u30B7\u30E7\u30F3",
      task: "\u30BF\u30B9\u30AF",
      all: "\u3059\u3079\u3066"
    },
    cards: {
      todayTokens: "\u4ECA\u65E5\u306E\u30C8\u30FC\u30AF\u30F3",
      sessionTokens: "\u30BB\u30C3\u30B7\u30E7\u30F3\u306E\u30C8\u30FC\u30AF\u30F3",
      taskTokens: "\u30BF\u30B9\u30AF\u306E\u30C8\u30FC\u30AF\u30F3",
      cacheHitRate: "\u30AD\u30E3\u30C3\u30B7\u30E5\u30D2\u30C3\u30C8\u7387",
      missInput: "\u30AD\u30E3\u30C3\u30B7\u30E5\u30DF\u30B9\u5165\u529B",
      output: "\u51FA\u529B\u30C8\u30FC\u30AF\u30F3",
      calls: "\u547C\u3073\u51FA\u3057\u56DE\u6570",
      cost: "\u63A8\u5B9A\u30B3\u30B9\u30C8",
      findings: "\u691C\u51FA\u4E8B\u9805",
      allTime: "\u5168\u671F\u9593\u306E\u30C8\u30FC\u30AF\u30F3"
    },
    help: {
      todayTokens: "\u30ED\u30FC\u30AB\u30EB\u306E 0 \u6642\u4EE5\u964D\u306E\u30C8\u30FC\u30AF\u30F3\u5408\u8A08\uFF084 \u533A\u5206\u306E\u5408\u8A08\uFF09\u3002",
      sessionTokens: "\u30A2\u30AF\u30C6\u30A3\u30D6\u306A\u30BB\u30C3\u30B7\u30E7\u30F3\u306E\u30C8\u30FC\u30AF\u30F3\u5408\u8A08\u3002\u30BB\u30C3\u30B7\u30E7\u30F3 ID \u304C\u6307\u5B9A\u3055\u308C\u306A\u3044\u5834\u5408\u306F\u76F4\u8FD1\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u4F7F\u7528\u3057\u307E\u3059\u3002",
      taskTokens: "\u76F4\u8FD1\u306E\u30BF\u30FC\u30F3\uFF08\u81EA\u52D5\u30BF\u30B9\u30AF\uFF09\u306E\u30C8\u30FC\u30AF\u30F3\u5408\u8A08\u3002",
      cacheHitRate: "\u30AD\u30E3\u30C3\u30B7\u30E5\u30D2\u30C3\u30C8\u7387 = \u30AD\u30E3\u30C3\u30B7\u30E5\u8AAD\u307F\u53D6\u308A\u30C8\u30FC\u30AF\u30F3 \xF7\uFF08\u30AD\u30E3\u30C3\u30B7\u30E5\u8AAD\u307F\u53D6\u308A + \u30AD\u30E3\u30C3\u30B7\u30E5\u30DF\u30B9\u5165\u529B\uFF09\u3002",
      missInput: "\u30AD\u30E3\u30C3\u30B7\u30E5\u30DF\u30B9\u5165\u529B\u30C8\u30FC\u30AF\u30F3\uFF1A\u30D7\u30ED\u30F3\u30D7\u30C8\u30AD\u30E3\u30C3\u30B7\u30E5\u306B\u30D2\u30C3\u30C8\u3057\u306A\u304B\u3063\u305F\u3001\u65B0\u305F\u306B\u9001\u4FE1\u3055\u308C\u305F\u90E8\u5206\u3002",
      output: "\u30E2\u30C7\u30EB\u306E\u51FA\u529B\u30C8\u30FC\u30AF\u30F3\u5408\u8A08\u3002\u63A8\u8AD6\u30C8\u30FC\u30AF\u30F3\u306F\u5225\u9014\u8A18\u9332\u3055\u308C\u307E\u3059\u3002",
      calls: "\u671F\u9593\u5185\u306E\u30E2\u30C7\u30EB\u547C\u3073\u51FA\u3057\u56DE\u6570\uFF08\u30BF\u30FC\u30F3/\u30B9\u30C6\u30C3\u30D7\u3054\u3068\u306B\u91CD\u8907\u3092\u9664\u3044\u305F\u78BA\u5B9A\u30EC\u30B3\u30FC\u30C9\uFF09\u3002",
      cost: "\u4FA1\u683C\u8868\u304B\u3089\u30ED\u30FC\u30AB\u30EB\u3067\u63A8\u5B9A\u3057\u305F\u5024\u3067\u3001\u5B9F\u969B\u306E\u8ACB\u6C42\u984D\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u4FA1\u683C\u304C\u672A\u8A2D\u5B9A\u306E\u5834\u5408\u306F 0 \u3067\u306F\u306A\u304F\u300C\u4FA1\u683C\u672A\u8A2D\u5B9A\u300D\u3068\u8868\u793A\u3057\u307E\u3059\u3002",
      findings: "\u671F\u9593\u5185\u306E\u30BF\u30B9\u30AF\u3067\u691C\u51FA\u3055\u308C\u305F\u4E8B\u9805\uFF08\u91CD\u8907\u8AAD\u307F\u53D6\u308A\u3001\u91CD\u8907\u30D3\u30EB\u30C9\u3001\u30B9\u30C6\u30C3\u30D7\u6570\u5897\u52A0\u3001\u30B3\u30B9\u30C8\u7570\u5E38\u306A\u3069\uFF09\u3002",
      trend: "\u65E5\u5225\u96C6\u8A08\uFF1A\u6298\u308C\u7DDA\u306F\u30C8\u30FC\u30AF\u30F3\u5408\u8A08\u3001\u68D2\u306F\u547C\u3073\u51FA\u3057\u56DE\u6570\u30027 \u65E5\u3068 30 \u65E5\u3092\u5207\u308A\u66FF\u3048\u3089\u308C\u307E\u3059\u3002",
      rankModels: "\u30E2\u30C7\u30EB\u5225\u306E\u30C8\u30FC\u30AF\u30F3\u5272\u5408\uFF08\u4E0A\u4F4D 5 \u4EF6\uFF09\u3002",
      rankProjects: "\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u5225\u306E\u30C8\u30FC\u30AF\u30F3\u30E9\u30F3\u30AD\u30F3\u30B0\u3002",
      rankTasks: "\u30BF\u30B9\u30AF\u5225\u306E\u30C8\u30FC\u30AF\u30F3\u30E9\u30F3\u30AD\u30F3\u30B0\u3002\u30BF\u30B9\u30AF\u3092\u30AF\u30EA\u30C3\u30AF\u3059\u308B\u3068\u30B3\u30B9\u30C8\u30EC\u30DD\u30FC\u30C8\u3092\u958B\u304D\u307E\u3059\u3002",
      allTime: "\u5168\u5C65\u6B74\u306E\u30C8\u30FC\u30AF\u30F3\u5408\u8A08\uFF08\u30D7\u30ED\u30B8\u30A7\u30AF\u30B7\u30E7\u30F3\u30AD\u30E3\u30C3\u30B7\u30E5\u304B\u3089\u30A4\u30F3\u30DD\u30FC\u30C8\u3057\u305F\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u542B\u3080\uFF09\u3002"
    },
    trend: {
      title: "\u63A8\u79FB",
      tokens: "\u30C8\u30FC\u30AF\u30F3\u63A8\u79FB",
      calls: "\u65E5\u5225\u547C\u3073\u51FA\u3057"
    },
    rank: {
      models: "\u30E2\u30C7\u30EB\u5272\u5408",
      projects: "\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u30E9\u30F3\u30AD\u30F3\u30B0",
      tasks: "\u30BF\u30B9\u30AF\u30E9\u30F3\u30AD\u30F3\u30B0"
    },
    days: {
      "7": "7 \u65E5",
      "30": "30 \u65E5"
    },
    empty: "\u547C\u3073\u51FA\u3057\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002\u30E2\u30C7\u30EB\u547C\u3073\u51FA\u3057\u3092 1 \u56DE\u884C\u3046\u3068\u3053\u3053\u306B\u30C7\u30FC\u30BF\u304C\u8868\u793A\u3055\u308C\u307E\u3059",
    emptyRank: "\u30E9\u30F3\u30AD\u30F3\u30B0\u30C7\u30FC\u30BF\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093",
    importedSessions: "\u5C65\u6B74\u30BB\u30C3\u30B7\u30E7\u30F3 {n} \u4EF6\u3092\u30A4\u30F3\u30DD\u30FC\u30C8\u3057\u307E\u3057\u305F",
    auto: {
      title: "AUTO \u63A8\u8AD6",
      help: "AUTO \u3068\u624B\u52D5\u306E\u30C8\u30FC\u30AF\u30F3\uFF0F\u30B3\u30B9\u30C8\uFF0F\u6210\u529F\u7387\u306E\u6BD4\u8F03\u3001\u304A\u3088\u3073 AUTO \u5224\u65AD\u306E\u63A8\u8AD6\u30EC\u30D9\u30EB\u5206\u5E03\u3002\u30DB\u30B9\u30C8\u306E\u30A8\u30F3\u30C9\u30DD\u30A4\u30F3\u30C8\u304C\u6E96\u5099\u3067\u304D\u308B\u307E\u3067\u7A7A\u72B6\u614B\u3092\u8868\u793A\u3057\u307E\u3059\u3002"
    }
  },
  calls: {
    filter: {
      range: "\u671F\u9593",
      model: "\u30E2\u30C7\u30EB",
      task: "\u30BF\u30B9\u30AF",
      flaggedOnly: "\u30D5\u30E9\u30B0\u4ED8\u304D\u306E\u307F"
    },
    range: {
      "7": "\u76F4\u8FD1 7 \u65E5",
      "30": "\u76F4\u8FD1 30 \u65E5",
      all: "\u3059\u3079\u3066",
      today: "\u4ECA\u65E5"
    },
    table: {
      time: "\u6642\u523B",
      model: "\u30E2\u30C7\u30EB",
      task: "\u30BF\u30B9\u30AF",
      missInput: "\u30AD\u30E3\u30C3\u30B7\u30E5\u30DF\u30B9",
      cacheRead: "\u30AD\u30E3\u30C3\u30B7\u30E5\u8AAD\u307F\u53D6\u308A",
      cacheWrite: "\u30AD\u30E3\u30C3\u30B7\u30E5\u66F8\u304D\u8FBC\u307F",
      output: "\u51FA\u529B",
      total: "\u5408\u8A08",
      cost: "\u30B3\u30B9\u30C8",
      duration: "\u6240\u8981\u6642\u9593",
      flag: "\u30D5\u30E9\u30B0"
    },
    flagged: "\u30D5\u30E9\u30B0\u4ED8\u304D",
    normal: "OK",
    empty: "\u547C\u3073\u51FA\u3057\u306F\u307E\u3060\u8A18\u9332\u3055\u308C\u3066\u3044\u307E\u305B\u3093\u3002\u6B21\u306E\u30E2\u30C7\u30EB\u547C\u3073\u51FA\u3057\u5F8C\u306B\u8868\u793A\u3055\u308C\u307E\u3059"
  },
  tasks: {
    filter: {
      type: "\u30BF\u30B9\u30AF\u7A2E\u5225",
      status: "\u30B9\u30C6\u30FC\u30BF\u30B9"
    },
    table: {
      name: "\u30BF\u30B9\u30AF",
      project: "\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8",
      type: "\u7A2E\u5225",
      status: "\u30B9\u30C6\u30FC\u30BF\u30B9",
      calls: "\u547C\u3073\u51FA\u3057",
      missInput: "\u30AD\u30E3\u30C3\u30B7\u30E5\u30DF\u30B9",
      cacheRead: "\u30AD\u30E3\u30C3\u30B7\u30E5\u8AAD\u307F\u53D6\u308A",
      cacheWrite: "\u30AD\u30E3\u30C3\u30B7\u30E5\u66F8\u304D\u8FBC\u307F",
      output: "\u51FA\u529B",
      total: "\u5408\u8A08",
      cost: "\u30B3\u30B9\u30C8",
      findings: "\u691C\u51FA\u4E8B\u9805",
      started: "\u958B\u59CB",
      select: "\u9078\u629E"
    },
    empty: "\u30BF\u30B9\u30AF\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002\u4F1A\u8A71\u306E\u30BF\u30FC\u30F3\u3092\u4F5C\u6210\u3059\u308B\u3068\u81EA\u52D5\u7684\u306B\u4F5C\u6210\u3055\u308C\u307E\u3059",
    help: {
      subview: "\u30BF\u30B9\u30AF\u3068\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u306F\u540C\u3058\u30BF\u30D6\u5185\u306E 2 \u3064\u306E\u30B5\u30D6\u30D3\u30E5\u30FC\u3067\u3059\u3002\u30BF\u30B9\u30AF\u306F\u30BF\u30FC\u30F3\u3054\u3068\u306B\u4F5C\u6210\u3055\u308C\u3001\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u306F\u4F5C\u696D\u30C7\u30A3\u30EC\u30AF\u30C8\u30EA\u3054\u3068\u306B\u96C6\u8A08\u3055\u308C\u307E\u3059\u3002\u30B5\u30D6\u30D3\u30E5\u30FC\u3092\u5207\u308A\u66FF\u3048\u3066\u3082\u4E0A\u4F4D 7 \u3064\u306E\u30BF\u30D6\u306F\u5909\u308F\u308A\u307E\u305B\u3093\u3002",
      create: "\u30BF\u30B9\u30AF\u3092\u624B\u52D5\u3067\u4F5C\u6210\u3057\u307E\u3059\u3002\u540D\u524D\u306F\u5FC5\u9808\u3067\u3001\u7A2E\u5225\u306B\u3088\u308A\u6BD4\u8F03\u3059\u308B\u30D9\u30FC\u30B9\u30E9\u30A4\u30F3\u304C\u6C7A\u307E\u308A\u3001\u30BB\u30C3\u30B7\u30E7\u30F3\u306F\u65E2\u5B9A\u3067\u76F4\u8FD1\u306E\u30A2\u30AF\u30C6\u30A3\u30D6\u306A\u30BB\u30C3\u30B7\u30E7\u30F3\u306B\u306A\u308A\u307E\u3059\u3002",
      merge: "\u30DE\u30FC\u30B8\u3059\u308B\u3068\u9078\u629E\u3057\u305F\u30BF\u30B9\u30AF\u304C 1 \u3064\u306B\u307E\u3068\u3081\u3089\u308C\u3001\u547C\u3073\u51FA\u3057\u3068\u30B3\u30B9\u30C8\u306E\u7D71\u8A08\u3082\u7D71\u5408\u3055\u308C\u307E\u3059\u3002\u540C\u3058\u30BB\u30C3\u30B7\u30E7\u30F3\u306E\u30BF\u30B9\u30AF\u306E\u307F\u30DE\u30FC\u30B8\u3067\u304D\u307E\u3059\u3002"
    },
    subview: {
      tasks: "\u30BF\u30B9\u30AF",
      projects: "\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8"
    },
    newTask: "\u65B0\u898F\u30BF\u30B9\u30AF",
    newTaskTitle: "\u65B0\u898F\u30BF\u30B9\u30AF",
    newTaskName: "\u30BF\u30B9\u30AF\u540D",
    newTaskType: "\u30BF\u30B9\u30AF\u7A2E\u5225",
    newTaskSession: "\u30BB\u30C3\u30B7\u30E7\u30F3",
    newTaskCreate: "\u4F5C\u6210",
    created: "\u30BF\u30B9\u30AF\u3092\u4F5C\u6210\u3057\u307E\u3057\u305F",
    merge: "\u30DE\u30FC\u30B8",
    mergeTitle: "\u30BF\u30B9\u30AF\u3092\u30DE\u30FC\u30B8",
    mergeName: "\u30DE\u30FC\u30B8\u5F8C\u306E\u540D\u524D",
    mergeConfirm: "\u30DE\u30FC\u30B8",
    mergeSelected: "\u9078\u629E\u3057\u305F\u30BF\u30B9\u30AF",
    mergeHint: "\u540C\u3058\u30BB\u30C3\u30B7\u30E7\u30F3\u306E\u30BF\u30B9\u30AF\u3092 2 \u3064\u4EE5\u4E0A\u9078\u629E\u3057\u3066\u30DE\u30FC\u30B8\u3057\u3066\u304F\u3060\u3055\u3044",
    merged: "\u30DE\u30FC\u30B8\u3057\u307E\u3057\u305F",
    exportReport: "\u30EC\u30DD\u30FC\u30C8\u3092\u30A8\u30AF\u30B9\u30DD\u30FC\u30C8",
    selectOneForExport: "\u30A8\u30AF\u30B9\u30DD\u30FC\u30C8\u3059\u308B\u524D\u306B\u30BF\u30B9\u30AF\u3092 1 \u3064\u3060\u3051\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044",
    nameEmpty: "\u540D\u524D\u306F\u5FC5\u9808\u3067\u3059",
    openDetail: "\u30BF\u30B9\u30AF\u306E\u8A73\u7D30\u3092\u958B\u304F",
    subviewLabel: "\u30B5\u30D6\u30D3\u30E5\u30FC",
    helpList: "\u30BF\u30B9\u30AF\u306F\u30BF\u30FC\u30F3\u3054\u3068\u306B\u4F5C\u6210\u3055\u308C\u307E\u3059\u3002\u7A2E\u5225\u3068\u30B9\u30C6\u30FC\u30BF\u30B9\u306F\u8868\u5185\u3067\u76F4\u63A5\u7DE8\u96C6\u3067\u304D\u3001\u884C\u3092\u30AF\u30EA\u30C3\u30AF\u3059\u308B\u3068\u8A73\u7D30\u30C9\u30ED\u30EF\u30FC\u304C\u958B\u304D\u307E\u3059\u3002\u30BF\u30B9\u30AF\u3092\u9078\u629E\u3057\u3066\u30DE\u30FC\u30B8\u3084\u30EC\u30DD\u30FC\u30C8\u306E\u30A8\u30AF\u30B9\u30DD\u30FC\u30C8\u304C\u3067\u304D\u307E\u3059\u3002"
  },
  status: {
    pending: "\u4FDD\u7559\u4E2D",
    running: "\u5B9F\u884C\u4E2D",
    completed: "\u5B8C\u4E86",
    paused: "\u4E00\u6642\u505C\u6B62",
    failed: "\u5931\u6557"
  },
  type: {
    "simple-edit": "\u7C21\u5358\u306A\u7DE8\u96C6",
    "normal-dev": "\u901A\u5E38\u306E\u958B\u767A",
    "complex-dev": "\u8907\u96D1\u306A\u958B\u767A",
    troubleshoot: "\u30C8\u30E9\u30D6\u30EB\u30B7\u30E5\u30FC\u30C6\u30A3\u30F3\u30B0",
    "project-analysis": "\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u5206\u6790"
  },
  finding: {
    repeated_read: "\u540C\u3058\u30D5\u30A1\u30A4\u30EB\u306E\u91CD\u8907\u8AAD\u307F\u53D6\u308A",
    repeated_tool: "\u540C\u3058\u30C4\u30FC\u30EB\u547C\u3073\u51FA\u3057\u306E\u91CD\u8907",
    repeated_build: "\u30D3\u30EB\u30C9\u306E\u91CD\u8907\u5B9F\u884C",
    repeated_test: "\u30C6\u30B9\u30C8\u306E\u91CD\u8907\u5B9F\u884C",
    repeated_deploy: "\u30C7\u30D7\u30ED\u30A4\u306E\u91CD\u8907\u5B9F\u884C",
    confirmation_rounds: "\u8FFD\u52A0\u306E\u78BA\u8A8D\u30E9\u30A6\u30F3\u30C9\u306E\u53EF\u80FD\u6027",
    repeated_plan: "\u8A08\u753B\u306E\u91CD\u8907\u306E\u53EF\u80FD\u6027",
    repeated_summary: "\u8981\u7D04\u306E\u91CD\u8907\u306E\u53EF\u80FD\u6027",
    step_inflation: "\u30B9\u30C6\u30C3\u30D7\u6570\u304C\u30D9\u30FC\u30B9\u30E9\u30A4\u30F3\u3092\u8D85\u904E",
    cache_hit_drop: "\u30AD\u30E3\u30C3\u30B7\u30E5\u30D2\u30C3\u30C8\u7387\u304C\u4F4E\u4E0B",
    task_cost_anomaly: "\u30BF\u30B9\u30AF\u30B3\u30B9\u30C8\u306E\u7570\u5E38"
  },
  severity: {
    info: "\u60C5\u5831",
    warn: "\u8B66\u544A",
    high: "\u9AD8"
  },
  report: {
    taskLabel: "\u30BF\u30B9\u30AF",
    pickTask: "\u30BF\u30B9\u30AF\u3092\u9078\u629E",
    empty: "\u4E0A\u3067\u30BF\u30B9\u30AF\u3092\u9078\u629E\u3059\u308B\u3068\u30B3\u30B9\u30C8\u30EC\u30DD\u30FC\u30C8\u304C\u8868\u793A\u3055\u308C\u307E\u3059",
    notFound: "\u3053\u306E\u30BF\u30B9\u30AF\u306B\u306F\u30B3\u30B9\u30C8\u30C7\u30FC\u30BF\u304C\u3042\u308A\u307E\u305B\u3093",
    metrics: {
      calls: "\u547C\u3073\u51FA\u3057\u56DE\u6570",
      tokens: "\u5408\u8A08\u30C8\u30FC\u30AF\u30F3",
      cost: "\u63A8\u5B9A\u30B3\u30B9\u30C8",
      duration: "\u6240\u8981\u6642\u9593",
      steps: "\u30E2\u30C7\u30EB\u30B9\u30C6\u30C3\u30D7",
      toolCalls: "\u30C4\u30FC\u30EB\u547C\u3073\u51FA\u3057"
    },
    percentile: {
      calls: "\u547C\u3073\u51FA\u3057\u306E\u30D1\u30FC\u30BB\u30F3\u30BF\u30A4\u30EB",
      tokens: "\u30C8\u30FC\u30AF\u30F3\u306E\u30D1\u30FC\u30BB\u30F3\u30BF\u30A4\u30EB"
    },
    help: {
      percentile: "\u540C\u3058\u30BF\u30B9\u30AF\u7A2E\u5225\u306E\u30D9\u30FC\u30B9\u30E9\u30A4\u30F3\u306B\u5BFE\u3059\u308B\u30D1\u30FC\u30BB\u30F3\u30BF\u30A4\u30EB\uFF080\u2013100\u3001\u9AD8\u3044\u307B\u3069\u9AD8\u30B3\u30B9\u30C8\uFF09\u3002\u30B5\u30F3\u30D7\u30EB\u304C\u5C11\u306A\u3044\u5834\u5408\u306F\u7A7A\u306B\u306A\u308A\u307E\u3059\u3002",
      baseline: "\u540C\u3058\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u30FB\u540C\u3058\u30BF\u30B9\u30AF\u7A2E\u5225\u306E\u5B8C\u4E86\u6E08\u307F\u30BF\u30B9\u30AF\u306E\u4E2D\u9593\u5024\u3068 p80\u3002\u30B5\u30F3\u30D7\u30EB\u304C 5 \u4EF6\u672A\u6E80\u306E\u5834\u5408\u306F\u7D50\u8AD6\u3092\u793A\u3057\u307E\u305B\u3093\u3002",
      findings: "\u8AAD\u307F\u53D6\u308A\u5C02\u7528\u306E\u5206\u6790\u7D50\u679C\uFF1A\u91CD\u8907\u8AAD\u307F\u53D6\u308A\u3001\u91CD\u8907\u30D3\u30EB\u30C9/\u30C6\u30B9\u30C8\u3001\u30B9\u30C6\u30C3\u30D7\u5897\u52A0\u3001\u30AD\u30E3\u30C3\u30B7\u30E5\u4F4E\u4E0B\u3001\u30B3\u30B9\u30C8\u7570\u5E38\u306A\u3069\u3002\u5404\u30C1\u30A7\u30C3\u30AF\u306F\u8A2D\u5B9A\u3067\u500B\u5225\u306B\u7121\u52B9\u5316\u3067\u304D\u307E\u3059\u3002",
      topCalls: "\u3053\u306E\u30BF\u30B9\u30AF\u3067\u30B3\u30B9\u30C8\u304C\u6700\u3082\u9AD8\u3044\u30E2\u30C7\u30EB\u547C\u3073\u51FA\u3057\u3068\u305D\u306E\u7406\u7531\uFF08\u5927\u304D\u306A\u5165\u529B\uFF0F\u4F4E\u3044\u30AD\u30E3\u30C3\u30B7\u30E5\u30D2\u30C3\u30C8\u7387\uFF0F\u5927\u304D\u306A\u51FA\u529B\uFF0F\u30EA\u30C8\u30E9\u30A4\uFF09\u3002",
      suggestions: "\u63D0\u6848\u306E\u307F\u3067\u3001\u81EA\u52D5\u5B9F\u884C\u306F\u4E00\u5207\u3057\u307E\u305B\u3093\u3002\u30D5\u30A7\u30FC\u30BA 1 \u3067\u306F\u4ECB\u5165\u3092\u884C\u3044\u307E\u305B\u3093\u3002"
    },
    baseline: {
      metric: "\u6307\u6A19",
      median: "\u4E2D\u592E\u5024",
      p80: "p80",
      samples: "\u30B5\u30F3\u30D7\u30EB\u6570"
    },
    baselineInsufficient: "\u30D9\u30FC\u30B9\u30E9\u30A4\u30F3\u3092\u5224\u65AD\u3059\u308B\u306B\u306F\u30B5\u30F3\u30D7\u30EB\u304C\u4E0D\u8DB3\u3057\u3066\u3044\u307E\u3059",
    baselineInsufficientShort: "\u30B5\u30F3\u30D7\u30EB\u4E0D\u8DB3",
    interference: "\u540C\u6642\u5B9F\u884C\u306B\u3088\u308B\u5E72\u6E09",
    findings: "\u691C\u51FA\u4E8B\u9805",
    noFindings: "\u691C\u51FA\u4E8B\u9805\u306A\u3057",
    topCalls: {
      turn: "\u30BF\u30FC\u30F3/\u30B9\u30C6\u30C3\u30D7",
      reason: "\u7406\u7531"
    },
    noCalls: "\u547C\u3073\u51FA\u3057\u306A\u3057",
    suggestions: "\u63D0\u6848",
    noSuggestions: "\u63D0\u6848\u306A\u3057",
    baselineTitle: "\u30D9\u30FC\u30B9\u30E9\u30A4\u30F3",
    topCallsTitle: "\u9AD8\u30B3\u30B9\u30C8\u306E\u547C\u3073\u51FA\u3057",
    auto: {
      title: "AUTO \u3068\u624B\u52D5\u306E\u6BD4\u8F03",
      help: "\u5165\u529B\uFF0F\u51FA\u529B\uFF0F\u63A8\u8AD6\uFF0F\u30AD\u30E3\u30C3\u30B7\u30E5\u8AAD\u307F\u53D6\u308A\u306E\u30C8\u30FC\u30AF\u30F3\u3001\u30B3\u30B9\u30C8\u3001\u30BF\u30B9\u30AF\u6210\u529F\u7387\u30011 \u30BF\u30B9\u30AF\u3042\u305F\u308A\u306E\u5E73\u5747\u30C8\u30FC\u30AF\u30F3\u3092\u3001AUTO \u307E\u305F\u306F\u624B\u52D5\u30E2\u30FC\u30C9\u306E\u3069\u3061\u3089\u3067\u5B9F\u884C\u3055\u308C\u305F\u304B\u3067\u5206\u985E\u3057\u3066\u6BD4\u8F03\u3057\u307E\u3059\u3002\u30B3\u30B9\u30C8\u306B\u306F\u8A2D\u5B9A\u30DA\u30FC\u30B8\u306E\u4FA1\u683C\u8868\u304C\u5FC5\u8981\u3067\u3001\u4FA1\u683C\u304C\u306A\u3044\u5834\u5408\u306F\u300C\u4FA1\u683C\u672A\u8A2D\u5B9A\u300D\u3068\u8868\u793A\u3057\u307E\u3059\u3002",
      historyTitle: "\u6700\u8FD1\u306E AUTO \u5224\u65AD",
      historyHelp: "\u76F4\u8FD1 20 \u4EF6\u306E AUTO \u5224\u65AD\uFF1A\u30BB\u30C3\u30B7\u30E7\u30F3\u3001\u30BF\u30FC\u30F3/\u30B9\u30C6\u30C3\u30D7\u3001\u30A2\u30AF\u30B7\u30E7\u30F3\u3001\u63A8\u8AD6\u30EC\u30D9\u30EB\u306E\u5909\u66F4\u3001\u6BB5\u968E\u3001\u7406\u7531\u3001\u9069\u7528\u3055\u308C\u305F\u304B\u3069\u3046\u304B\u3002\u76E3\u8996\u306E\u307F\u306E\u30E2\u30FC\u30C9\u3067\u306F\u9069\u7528\u6E08\u307F\u304C\u300C\u8A18\u9332\u306E\u307F\u300D\u3068\u8868\u793A\u3055\u308C\u307E\u3059\u3002",
      globalHint: "\u30BF\u30B9\u30AF\u672A\u9078\u629E\uFF1A\u4EE5\u4E0B\u306F AUTO \u306E\u5168\u4F53\u6BD4\u8F03\u3067\u3059"
    }
  },
  settings: {
    savedState: "\u4FDD\u5B58\u72B6\u614B",
    notChanged: "\u5909\u66F4\u306A\u3057",
    export: "CSV \u3092\u30A8\u30AF\u30B9\u30DD\u30FC\u30C8",
    reset: "\u65E2\u5B9A\u5024\u306B\u623B\u3059",
    resetConfirm: "\u3059\u3079\u3066\u306E\u8A2D\u5B9A\u3092\u65E2\u5B9A\u5024\u306B\u623B\u3057\u307E\u3059\u304B\uFF1F",
    section: {
      capture: "\u53D6\u5F97",
      analytics: "\u5206\u6790",
      thresholds: "\u3057\u304D\u3044\u5024",
      prices: "\u4FA1\u683C",
      data: "\u30C7\u30FC\u30BF",
      compression: "\u30C4\u30FC\u30EB\u51FA\u529B\u30AD\u30E3\u30C3\u30B7\u30E5",
      context: "\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u5206\u6790",
      auto: "AUTO \u63A8\u8AD6"
    },
    help: {
      capture: "\u53D6\u5F97\u30B9\u30A4\u30C3\u30C1\u306F\u4F7F\u7528\u91CF\u3092\u8A18\u9332\u3059\u308B\u304B\u3069\u3046\u304B\u3092\u5236\u5FA1\u3057\u307E\u3059\u3002\u76E3\u8996\u306E\u307F\u3067\u306F\u5206\u6790\u304C\u4ECB\u5165\u3057\u307E\u305B\u3093\u3002\u8A3C\u62E0\u30C6\u30AD\u30B9\u30C8\u306E\u4E0A\u9650\u306F\u691C\u51FA\u4E8B\u9805\u304C\u4FDD\u6301\u3067\u304D\u308B\u30C6\u30AD\u30B9\u30C8\u91CF\u3092\u5236\u9650\u3057\u307E\u3059\u3002",
      analytics: "\u5404\u5206\u6790\u306F\u500B\u5225\u306B\u7121\u52B9\u5316\u3067\u304D\u307E\u3059\u3002\u7121\u52B9\u306B\u3059\u308B\u3068\u305D\u306E\u7A2E\u5225\u306E\u691C\u51FA\u4E8B\u9805\u306F\u751F\u6210\u3055\u308C\u306A\u304F\u306A\u308A\u307E\u3059\u3002",
      thresholds: "\u30C1\u30A7\u30C3\u30AF\u306B\u4F7F\u3046\u6570\u5024\u3057\u304D\u3044\u5024\u3002\u5909\u66F4\u306F\u3059\u3050\u306B\u9069\u7528\u3055\u308C\u307E\u3059\u3002",
      prices: "\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC + \u30E2\u30C7\u30EB\u3054\u3068\u306B 4 \u533A\u5206\u306E\u5358\u4FA1\u3092\u8A2D\u5B9A\u3057\u307E\u3059\u3002\u5358\u4F4D\u306F\u8AB2\u91D1\u5358\u4F4D\uFF08\u65E2\u5B9A\u306F 1,000,000 \u30C8\u30FC\u30AF\u30F3\uFF09\u3002\u30B3\u30B9\u30C8\u306F\u30ED\u30FC\u30AB\u30EB\u63A8\u5B9A\u3067\u3042\u308A\u3001\u5B9F\u969B\u306E\u8ACB\u6C42\u984D\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
      data: "\u30D7\u30ED\u30B8\u30A7\u30AF\u30B7\u30E7\u30F3\u30AD\u30E3\u30C3\u30B7\u30E5\u306E\u30A4\u30F3\u30DD\u30FC\u30C8\u306F\u8AAD\u307F\u53D6\u308A\u5C02\u7528\u3067\u3001\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u5909\u66F4\u3057\u307E\u305B\u3093\u3002CSV \u30A8\u30AF\u30B9\u30DD\u30FC\u30C8\u306B\u306F UTF-8 BOM \u3068\u6570\u5F0F\u30A4\u30F3\u30B8\u30A7\u30AF\u30B7\u30E7\u30F3\u306E\u30A8\u30B9\u30B1\u30FC\u30D7\u304C\u542B\u307E\u308C\u307E\u3059\u3002",
      compression: "\u9577\u3044\u30C4\u30FC\u30EB\u7D50\u679C\u3092\u8981\u7D04\u306B\u5727\u7E2E\u3057\u3066\u7F6E\u304D\u63DB\u3048\u3001\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u306E\u30C8\u30FC\u30AF\u30F3\u3092\u7BC0\u7D04\u3057\u307E\u3059\u3002\u7F6E\u63DB\u306F\u30BB\u30C3\u30B7\u30E7\u30F3\u30ED\u30B0\u306B\u66F8\u304D\u8FBC\u307E\u308C\uFF08\u5C65\u6B74\u3067\u78BA\u8A8D\u53EF\u80FD\uFF09\u3001\u5143\u306E\u5168\u6587\u306F\u30ED\u30FC\u30AB\u30EB\u306E blob \u306B\u4FDD\u6301\u3055\u308C\u3001\u3044\u3064\u3067\u3082\u5FA9\u5143\u3067\u304D\u307E\u3059\u3002\u76E3\u8996\u30E2\u30FC\u30C9\u3067\u306F\u8A18\u9332\u30FB\u4FDD\u5B58\u306E\u307F\u884C\u3044\u3001\u30E2\u30C7\u30EB\u306B\u898B\u3048\u308B\u5185\u5BB9\u306F\u7F6E\u304D\u63DB\u3048\u307E\u305B\u3093\u3002\u30D5\u30A7\u30FC\u30BA 2 \u306E\u65E2\u5B9A\u306F\u76E3\u8996\u30E2\u30FC\u30C9\u3067\u3059\u3002",
      context: "\u691C\u51FA\u306E\u307F\u3067\u3001\u66F8\u304D\u63DB\u3048\u306F\u3057\u307E\u305B\u3093\u3002\u73FE\u5728\u306E\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u5185\u306E\u91CD\u8907\u30B3\u30F3\u30C6\u30F3\u30C4\u3092\u5206\u6790\u3057\u3001KV \u30AD\u30E3\u30C3\u30B7\u30E5\u306E\u30EA\u30B9\u30AF\u3068\u6BD4\u8F03\u3057\u3066\u524A\u6E1B\u91CF\u3092\u898B\u7A4D\u3082\u308A\u307E\u3059\u3002\u65E2\u5B9A\u306F\u30C9\u30E9\u30A4\u30E9\u30F3\u3067\u3059\u3002\u3057\u304D\u3044\u5024\u3068\u30EA\u30B9\u30AF\u4FC2\u6570\u3067\u5019\u88DC\u3068\u30EA\u30B9\u30AF\u3092\u5224\u5B9A\u3057\u3001\u4FA1\u683C\u304C\u672A\u8A2D\u5B9A\u306E\u5834\u5408\u306F\u30AD\u30E3\u30C3\u30B7\u30E5\u8AAD\u307F\u53D6\u308A\u6BD4\u7387\u3067\u30EA\u30B9\u30AF\u30B3\u30B9\u30C8\u3092\u63A8\u5B9A\u3057\u307E\u3059\u3002",
      auto: "AUTO \u306F\u30ED\u30FC\u30AB\u30EB\u306E\u30A4\u30D9\u30F3\u30C8\u306E\u307F\u304B\u3089\u30BF\u30B9\u30AF\u96E3\u6613\u5EA6\u3092\u5206\u985E\u3057\u3001\u305D\u306E\u305F\u3081\u306B\u30E2\u30C7\u30EB\u3092\u547C\u3073\u51FA\u3059\u3053\u3068\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u624B\u52D5\u3067\u30EC\u30D9\u30EB\u3092\u9078\u3076\u3068 AUTO \u3092\u7D42\u4E86\u3057\u307E\u3059\u3002\u521D\u671F\u30EC\u30D9\u30EB\u306F OFF/LOW \u306E\u307F\u3067\u3001\u5F15\u304D\u4E0A\u3052\u306F 1 \u6BB5\u968E\u305A\u3064\u3002\u74B0\u5883\u306B\u8D77\u56E0\u3059\u308B\u5931\u6557\uFF08\u30D1\u30B9\u3001\u6A29\u9650\u3001\u4F9D\u5B58\u95A2\u4FC2\u3001\u30CD\u30C3\u30C8\u30EF\u30FC\u30AF\uFF09\u3067\u306F\u5F15\u304D\u4E0A\u3052\u307E\u305B\u3093\u3002\u76E3\u8996\u306E\u307F\u306E\u30E2\u30FC\u30C9\u306F\u5224\u65AD\u3092\u8A18\u9332\u3059\u308B\u3060\u3051\u3067\u3001\u30EC\u30D9\u30EB\u3092\u5207\u308A\u66FF\u3048\u307E\u305B\u3093\u3002"
    },
    enabled: "\u4F7F\u7528\u91CF\u3092\u53D6\u5F97",
    observeOnly: "\u76E3\u8996\u306E\u307F",
    alertOnly: "\u8B66\u544A\u306E\u307F",
    evidenceTextLimit: "\u8A3C\u62E0\u30C6\u30AD\u30B9\u30C8\u306E\u4E0A\u9650",
    analytics: {
      repeatedRead: "\u540C\u3058\u30D5\u30A1\u30A4\u30EB\u306E\u91CD\u8907\u8AAD\u307F\u53D6\u308A",
      repeatedTool: "\u540C\u3058\u30C4\u30FC\u30EB\u547C\u3073\u51FA\u3057\u306E\u91CD\u8907",
      repeatedBuild: "\u30D3\u30EB\u30C9\u306E\u91CD\u8907\u5B9F\u884C",
      repeatedTest: "\u30C6\u30B9\u30C8\u306E\u91CD\u8907\u5B9F\u884C",
      repeatedDeploy: "\u30C7\u30D7\u30ED\u30A4\u306E\u91CD\u8907\u5B9F\u884C",
      confirmationRounds: "\u78BA\u8A8D\u30E9\u30A6\u30F3\u30C9",
      repeatedPlan: "\u8A08\u753B\u306E\u91CD\u8907",
      repeatedSummary: "\u8981\u7D04\u306E\u91CD\u8907",
      stepInflation: "\u30B9\u30C6\u30C3\u30D7\u6570\u306E\u5897\u52A0",
      cacheHitDrop: "\u30AD\u30E3\u30C3\u30B7\u30E5\u30D2\u30C3\u30C8\u7387\u306E\u4F4E\u4E0B",
      taskCostAnomaly: "\u30BF\u30B9\u30AF\u30B3\u30B9\u30C8\u306E\u7570\u5E38"
    },
    thresholds: {
      repeatedReadCount: "\u91CD\u8907\u8AAD\u307F\u53D6\u308A\u56DE\u6570",
      repeatedToolCount: "\u91CD\u8907\u30C4\u30FC\u30EB\u547C\u3073\u51FA\u3057\u56DE\u6570",
      repeatedCommandCount: "\u91CD\u8907\u30B3\u30DE\u30F3\u30C9\u56DE\u6570",
      confirmationMaxChars: "\u78BA\u8A8D\u306E\u6700\u5927\u6587\u5B57\u6570",
      confirmationRounds: "\u78BA\u8A8D\u30E9\u30A6\u30F3\u30C9\u6570",
      repeatedTextCount: "\u91CD\u8907\u30C6\u30AD\u30B9\u30C8\u56DE\u6570",
      inflationFactor: "\u5897\u52A0\u4FC2\u6570",
      simpleEditCallCap: "\u7C21\u5358\u306A\u7DE8\u96C6\u306E\u547C\u3073\u51FA\u3057\u4E0A\u9650",
      normalDevCallCap: "\u901A\u5E38\u958B\u767A\u306E\u547C\u3073\u51FA\u3057\u4E0A\u9650",
      cacheDropFactor: "\u30AD\u30E3\u30C3\u30B7\u30E5\u4F4E\u4E0B\u4FC2\u6570",
      costAnomalyFactor: "\u30B3\u30B9\u30C8\u7570\u5E38\u4FC2\u6570",
      minBaselineSamples: "\u30D9\u30FC\u30B9\u30E9\u30A4\u30F3\u306E\u6700\u5C0F\u30B5\u30F3\u30D7\u30EB\u6570"
    },
    auto: {
      on: "\u6709\u52B9",
      off: "\u7121\u52B9",
      monitorBadge: "\u76E3\u8996\u306E\u307F",
      enabled: "AUTO \u63A8\u8AD6\u3092\u6709\u52B9\u306B\u3059\u308B",
      includeSubagents: "\u30B5\u30D6\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u542B\u3081\u308B",
      monitorOnly: "\u76E3\u8996\u306E\u307F\uFF08\u8A18\u9332\u3057\u3066\u9069\u7528\u3057\u306A\u3044\uFF09",
      resetOnNewTurn: "\u65B0\u3057\u3044\u30BF\u30B9\u30AF\u3054\u3068\u306B\u518D\u5206\u985E",
      initial: "\u521D\u671F\u63A8\u8AD6\u30EC\u30D9\u30EB",
      initialHelp: "\u30BF\u30B9\u30AF\u7A2E\u5225\u3054\u3068\u306B AUTO \u306E\u958B\u59CB\u30EC\u30D9\u30EB\u3092\u8A2D\u5B9A\u3057\u307E\u3059\u3002OFF/LOW \u306E\u307F\u8A31\u53EF\u3055\u308C\u3001\u30BF\u30B9\u30AF\u304C HIGH/MAX \u304B\u3089\u958B\u59CB\u3059\u308B\u3053\u3068\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u521D\u671F\u4E0A\u9650\u306F\u3059\u3079\u3066\u306E\u7A2E\u5225\u306B\u9069\u7528\u3055\u308C\u307E\u3059\u3002",
      maxInitial: "\u521D\u671F\u63A8\u8AD6\u30EC\u30D9\u30EB\u306E\u4E0A\u9650",
      reasoningFailuresToEscalate: "\u5F15\u304D\u4E0A\u3052\u308B\u63A8\u8AD6\u5931\u6557\u56DE\u6570",
      filesForComplex: "\u8907\u96D1\u306A\u30BF\u30B9\u30AF\u306E\u30D5\u30A1\u30A4\u30EB\u6570",
      maxStepsWithoutProgress: "\u9032\u6357\u306A\u3057\u306E\u6700\u5927\u30B9\u30C6\u30C3\u30D7\u6570",
      maxEscalationsPerTask: "\u30BF\u30B9\u30AF\u3042\u305F\u308A\u306E\u6700\u5927\u5F15\u304D\u4E0A\u3052\u56DE\u6570"
    },
    price: {
      provider: "\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC",
      model: "\u30E2\u30C7\u30EB",
      input: "\u30AD\u30E3\u30C3\u30B7\u30E5\u30DF\u30B9\u5358\u4FA1",
      cacheRead: "\u30AD\u30E3\u30C3\u30B7\u30E5\u8AAD\u307F\u53D6\u308A\u5358\u4FA1",
      cacheWrite: "\u30AD\u30E3\u30C3\u30B7\u30E5\u66F8\u304D\u8FBC\u307F\u5358\u4FA1",
      output: "\u51FA\u529B\u5358\u4FA1",
      currency: "\u901A\u8CA8",
      unitTokens: "\u5358\u4F4D\u30C8\u30FC\u30AF\u30F3\u6570",
      effectiveAt: "\u9069\u7528\u958B\u59CB",
      actions: "\u64CD\u4F5C",
      add: "\u4FA1\u683C\u3092\u8FFD\u52A0",
      invalid: "\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u3068\u30E2\u30C7\u30EB\u306F\u5FC5\u9808\u3067\u3059"
    },
    pricesEmpty: "\u4FA1\u683C\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002\u8FFD\u52A0\u3059\u308B\u3068\u30B3\u30B9\u30C8\u3092\u63A8\u5B9A\u3067\u304D\u307E\u3059",
    import: {
      button: "\u30D7\u30ED\u30B8\u30A7\u30AF\u30B7\u30E7\u30F3\u30AD\u30E3\u30C3\u30B7\u30E5\u3092\u30A4\u30F3\u30DD\u30FC\u30C8",
      idle: "\u672A\u30A4\u30F3\u30DD\u30FC\u30C8",
      result: "\u30A4\u30F3\u30DD\u30FC\u30C8\u5B8C\u4E86"
    },
    compression: {
      mode: "\u30E2\u30FC\u30C9",
      blobs: "Blob",
      usage: "\u4F7F\u7528\u91CF",
      missing: "\u6B20\u843D",
      statsIdle: "\u30B9\u30C8\u30EC\u30FC\u30B8\u72B6\u614B\u3092\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026",
      minBytes: "\u6700\u5C0F\u30D0\u30A4\u30C8\u6570",
      selectiveBytes: "\u9078\u629E\u7684\u8981\u7D04\u306E\u3057\u304D\u3044\u5024",
      smartBytes: "\u30B9\u30DE\u30FC\u30C8\u5727\u7E2E\u306E\u3057\u304D\u3044\u5024",
      maxCacheMB: "\u30AD\u30E3\u30C3\u30B7\u30E5\u4E0A\u9650\uFF08MB\uFF09",
      ttlDays: "\u4FDD\u6301\u65E5\u6570",
      type: {
        text: "\u30D7\u30EC\u30FC\u30F3\u30C6\u30AD\u30B9\u30C8",
        "build-log": "\u30D3\u30EB\u30C9\u30ED\u30B0",
        "test-output": "\u30C6\u30B9\u30C8\u51FA\u529B",
        json: "JSON",
        xml: "XML",
        "file-list": "\u30D5\u30A1\u30A4\u30EB\u4E00\u89A7",
        "zip-list": "ZIP \u3068\u305D\u306E\u4ED6\u306E\u30C6\u30AD\u30B9\u30C8"
      },
      verify: "\u691C\u8A3C",
      clear: "\u30AD\u30E3\u30C3\u30B7\u30E5\u3092\u30AF\u30EA\u30A2",
      verifyMissing: "\u6B20\u843D",
      verifyOrphan: "\u5B64\u7ACB",
      verifyMismatch: "\u30CF\u30C3\u30B7\u30E5\u4E0D\u4E00\u81F4",
      clearConfirm: "\u30C4\u30FC\u30EB\u51FA\u529B\u30AD\u30E3\u30C3\u30B7\u30E5\u3092\u3059\u3079\u3066\u6D88\u53BB\u3057\u307E\u3059\u304B\uFF1F\u3053\u306E\u64CD\u4F5C\u306F\u5143\u306B\u623B\u305B\u307E\u305B\u3093\u3002",
      cleared: "\u30AF\u30EA\u30A2\u3057\u307E\u3057\u305F",
      storageIdle: "\u672A\u78BA\u8A8D"
    },
    context: {
      mode: "\u30E2\u30FC\u30C9",
      modeNote: "\u691C\u51FA\u306E\u307F\u3067\u3001\u66F8\u304D\u63DB\u3048\u306F\u3057\u307E\u305B\u3093",
      minOccurrences: "\u6700\u5C0F\u51FA\u73FE\u56DE\u6570",
      minSurfaceNodes: "\u6700\u5C0F\u30B5\u30FC\u30D5\u30A7\u30B9\u30CE\u30FC\u30C9\u6570",
      maxCandidates: "\u6700\u5927\u5019\u88DC\u6570",
      riskFactor: "\u30EA\u30B9\u30AF\u4FC2\u6570",
      assumedCacheReadRatio: "\u60F3\u5B9A\u30AD\u30E3\u30C3\u30B7\u30E5\u8AAD\u307F\u53D6\u308A\u6BD4\u7387"
    }
  },
  cache: {
    cards: {
      entries: "\u30AD\u30E3\u30C3\u30B7\u30E5\u3055\u308C\u305F\u7D50\u679C",
      original: "\u5143\u306E\u30B5\u30A4\u30BA",
      compressed: "\u5727\u7E2E\u5F8C\u306E\u30B5\u30A4\u30BA",
      saved: "\u63A8\u5B9A\u524A\u6E1B\u91CF"
    },
    help: {
      entries: "\u8A18\u9332\u3055\u308C\u305F\u751F\u306E\u30C4\u30FC\u30EB\u51FA\u529B\u306E\u4EF6\u6570\uFF08\u91CD\u8907\u547C\u3073\u51FA\u3057\u306F\u500B\u5225\u306B\u6570\u3048\u3001\u91CD\u8907\u6392\u9664\u30D2\u30C3\u30C8\u306F\u5225\u9014\u6570\u3048\u307E\u3059\uFF09\u3002",
      original: "\u30AD\u30E3\u30C3\u30B7\u30E5\u3055\u308C\u305F\u5404\u30C4\u30FC\u30EB\u51FA\u529B\u306E\u5143\u306E\u30D0\u30A4\u30C8\u6570\u306E\u5408\u8A08\u3002",
      compressed: "\u30C7\u30A3\u30B9\u30AF\u306B\u5B9F\u969B\u306B\u66F8\u304D\u8FBC\u307E\u308C\u305F\u5727\u7E2E\u5F8C\u306E\u30D0\u30A4\u30C8\u6570\u306E\u5408\u8A08\u3002",
      saved: "\u63A8\u5B9A\u524A\u6E1B\u91CF = \u5143\u306E\u30B5\u30A4\u30BA \u2212 \u5727\u7E2E\u5F8C\u306E\u30B5\u30A4\u30BA\uFF08\u30D0\u30A4\u30C8\u6570\u3068\u5272\u5408\uFF09\u3002\u30C7\u30A3\u30B9\u30AF\u4F7F\u7528\u91CF\u306E\u63A8\u5B9A\u3067\u3042\u308A\u3001\u8ACB\u6C42\u984D\u306E\u524A\u6E1B\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
      table: "\u30AD\u30E3\u30C3\u30B7\u30E5\u3055\u308C\u305F\u30C4\u30FC\u30EB\u51FA\u529B\u3092\u65B0\u3057\u3044\u9806\u306B\u8868\u793A\u3002\u884C\u3092\u30AF\u30EA\u30C3\u30AF\u3059\u308B\u3068\u5143\u306E\u30C6\u30AD\u30B9\u30C8\u3092\u8868\u793A\u3057\u307E\u3059\u3002\u300C\u5FA9\u5143\u4E0D\u53EF\u300D\u306F blob \u30D5\u30A1\u30A4\u30EB\u304C\u524A\u9664\u3055\u308C\u305F\u304B\u6B20\u843D\u3057\u3066\u3044\u308B\u3053\u3068\u3092\u610F\u5473\u3057\u307E\u3059\u3002",
      viewer: "\u30C9\u30ED\u30EF\u30FC\u306F\u30ED\u30FC\u30AB\u30EB\u306E\u5143 blob \u3092 8 KB \u305A\u3064\u8AAD\u307F\u8FBC\u307F\u3001\u524D/\u6B21\u3067\u30DA\u30FC\u30B8\u3092\u5207\u308A\u66FF\u3048\u3089\u308C\u307E\u3059\u3002\u8AAD\u307F\u53D6\u308A\u5C02\u7528\u3067\u3001\u30BB\u30C3\u30B7\u30E7\u30F3\u3084\u30AD\u30E3\u30C3\u30B7\u30E5\u306E\u5185\u5BB9\u306F\u5909\u66F4\u3057\u307E\u305B\u3093\u3002"
    },
    dedupe: "\u91CD\u8907\u6392\u9664\u30D2\u30C3\u30C8",
    missingWarn: "\u6B20\u843D\u3057\u305F blob",
    filter: {
      tool: "\u30C4\u30FC\u30EB",
      toolPlaceholder: "\u30C4\u30FC\u30EB\u540D\u3067\u7D5E\u308A\u8FBC\u307F",
      recoverable: "\u5FA9\u5143\u53EF\u80FD",
      all: "\u3059\u3079\u3066",
      recoverableOnly: "\u5FA9\u5143\u53EF\u80FD",
      notRecoverable: "\u5FA9\u5143\u4E0D\u53EF"
    },
    table: {
      tool: "\u30C4\u30FC\u30EB",
      original: "\u5143\u306E\u30B5\u30A4\u30BA",
      compressed: "\u5727\u7E2E\u5F8C",
      compression: "\u5727\u7E2E",
      mode: "\u30E2\u30FC\u30C9",
      session: "\u30BB\u30C3\u30B7\u30E7\u30F3",
      time: "\u6642\u523B",
      recoverable: "\u5FA9\u5143\u53EF\u80FD"
    },
    mode: {
      off: "\u30AA\u30D5",
      observe: "\u76E3\u8996",
      on: "\u81EA\u52D5\u5727\u7E2E"
    },
    recoverable: {
      yes: "\u5FA9\u5143\u53EF\u80FD",
      no: "\u5FA9\u5143\u4E0D\u53EF"
    },
    empty: "\u30AD\u30E3\u30C3\u30B7\u30E5\u3055\u308C\u305F\u30C4\u30FC\u30EB\u51FA\u529B\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002\u5927\u304D\u306A\u30C4\u30FC\u30EB\u51FA\u529B\u304C 1 \u3064\u3042\u308B\u3068\u81EA\u52D5\u7684\u306B\u8A18\u9332\u3055\u308C\u307E\u3059",
    openViewer: "\u539F\u6587\u3092\u958B\u304F",
    viewer: {
      title: "\u30C4\u30FC\u30EB\u51FA\u529B\u306E\u539F\u6587",
      blobId: "Blob ID",
      hash: "\u30CF\u30C3\u30B7\u30E5",
      size: "\u30B5\u30A4\u30BA",
      type: "\u7A2E\u5225",
      tool: "\u30C4\u30FC\u30EB",
      session: "\u30BB\u30C3\u30B7\u30E7\u30F3",
      time: "\u6642\u523B",
      summary: "\u8981\u7D04",
      summaryEmpty: "\uFF08\u5185\u5BB9\u306E\u8AAD\u307F\u8FBC\u307F\u5F8C\u306B\u8981\u7D04\u304C\u8868\u793A\u3055\u308C\u307E\u3059\uFF09",
      notRecoverable: "\u5143\u306E blob \u306F\u6B20\u843D\u307E\u305F\u306F\u524A\u9664\u3055\u308C\u305F\u305F\u3081\u8868\u793A\u3067\u304D\u307E\u305B\u3093\u3002",
      emptyContent: "\u3053\u306E\u30BB\u30B0\u30E1\u30F3\u30C8\u306B\u8868\u793A\u3067\u304D\u308B\u5185\u5BB9\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
      range: "\u7BC4\u56F2",
      total: "\u5408\u8A08",
      prev: "\u524D\u3078",
      next: "\u6B21\u3078",
      close: "\u9589\u3058\u308B"
    }
  },
  context: {
    sessionLabel: "\u30BB\u30C3\u30B7\u30E7\u30F3",
    sessionDefault: "\u76F4\u8FD1\u306E\u30A2\u30AF\u30C6\u30A3\u30D6\u306A\u30BB\u30C3\u30B7\u30E7\u30F3",
    refreshAnalysis: "\u5206\u6790\u3092\u66F4\u65B0",
    mode: {
      off: "\u30AA\u30D5",
      "dry-run": "\u691C\u51FA\u306E\u307F\uFF08\u30C9\u30E9\u30A4\u30E9\u30F3\uFF09"
    },
    readOnly: "\u8AAD\u307F\u53D6\u308A\u5C02\u7528",
    protected: "\u4FDD\u8B77\u5BFE\u8C61",
    cards: {
      nodes: "\u30B5\u30FC\u30D5\u30A7\u30B9\u30CE\u30FC\u30C9",
      tokens: "\u63A8\u5B9A\u30C8\u30FC\u30AF\u30F3",
      candidates: "\u5019\u88DC",
      savings: "\u524A\u6E1B\u53EF\u80FD\u91CF",
      riskyHint: "\u30EA\u30B9\u30AF\u3042\u308A"
    },
    help: {
      page: "\u691C\u51FA\u306E\u307F\u3067\u3001\u66F8\u304D\u63DB\u3048\u306F\u3057\u307E\u305B\u3093\u3002\u3053\u306E\u30DA\u30FC\u30B8\u306F\u73FE\u5728\u306E\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u5185\u306E\u91CD\u8907\u30B3\u30F3\u30C6\u30F3\u30C4\u3068 KV \u30AD\u30E3\u30C3\u30B7\u30E5\u306E\u30EA\u30B9\u30AF\u3092\u5206\u6790\u3057\u3001\u65E2\u5B9A\u306F\u30C9\u30E9\u30A4\u30E9\u30F3\u3067\u3059\u3002\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u306E\u66F8\u304D\u63DB\u3048\u306F\u30AD\u30E3\u30C3\u30B7\u30E5\u3055\u308C\u305F\u30D7\u30EC\u30D5\u30A3\u30C3\u30AF\u30B9\u3092\u58CA\u3057\u3001\u901A\u5E38\u306F\u7BC0\u7D04\u3057\u305F\u30C8\u30FC\u30AF\u30F3\u3088\u308A\u9AD8\u304F\u3064\u304F\u305F\u3081\u3001\u30D5\u30A7\u30FC\u30BA 3 \u3067\u306F\u81EA\u52D5\u66F8\u304D\u63DB\u3048\u3092\u63D0\u4F9B\u3057\u307E\u305B\u3093\u3002\u300C\u30C9\u30E9\u30A4\u30E9\u30F3\u306E\u63D0\u6848\u3092\u8A18\u9332\u300D\u306F\u5019\u88DC\u3092\u30ED\u30FC\u30AB\u30EB\u8A18\u9332\u306B\u66F8\u304D\u8FBC\u3080\u3060\u3051\u3067\u3001\u30BB\u30C3\u30B7\u30E7\u30F3\u306B\u306F\u89E6\u308C\u307E\u305B\u3093\u3002",
      nodes: "\u30B5\u30FC\u30D5\u30A7\u30B9\u30CE\u30FC\u30C9 = \u3053\u306E\u30EA\u30AF\u30A8\u30B9\u30C8\u306E\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u5185\u306E\u30E1\u30C3\u30BB\u30FC\u30B8\u307E\u305F\u306F\u30BB\u30B0\u30E1\u30F3\u30C8\u306E\u6570\uFF08system / developer / user / assistant / tool\uFF09\u3002",
      tokens: "\u6587\u5B57\u6570\u304B\u3089\u63A8\u5B9A\u3057\u305F\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u30C8\u30FC\u30AF\u30F3\u3002\u516C\u5F0F\u306E\u8AB2\u91D1\u5024\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
      candidates: "\u524A\u9664\u53EF\u80FD\u306A\u91CD\u8907\u30B3\u30F3\u30C6\u30F3\u30C4\u306E\u9805\u76EE\u6570\u3002contentHash \u304C\u6700\u5C0F\u51FA\u73FE\u56DE\u6570\u306E\u3057\u304D\u3044\u5024\u306B\u9054\u3057\u305F\u3082\u306E\u3060\u3051\u3092\u6570\u3048\u307E\u3059\u3002",
      savings: "\u3059\u3079\u3066\u306E\u5019\u88DC\u3092\u524A\u9664\u3057\u305F\u5834\u5408\u306E\u63A8\u5B9A\u524A\u6E1B\u30C8\u30FC\u30AF\u30F3\u6570\u3002KV \u30AD\u30E3\u30C3\u30B7\u30E5\u304C\u7121\u52B9\u306B\u306A\u308B\u8FFD\u52A0\u30B3\u30B9\u30C8\u306F\u5DEE\u3057\u5F15\u3044\u3066\u3044\u307E\u305B\u3093\u3002",
      composition: "\u30ED\u30FC\u30EB\u3068\u30BD\u30FC\u30B9\u5225\u306E\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u5272\u5408\u3002\u4FDD\u8B77\u3055\u308C\u305F\u30BD\u30FC\u30B9\uFF08system / user / dsh-mnemon \u306A\u3069\uFF09\u306F\u524A\u9664\u5019\u88DC\u306B\u306A\u308A\u307E\u305B\u3093\u3002",
      candidateTable: "\u5019\u88DC\u306E\u884C\u3092\u30AF\u30EA\u30C3\u30AF\u3059\u308B\u3068\u3001\u51FA\u73FE\u7B87\u6240\uFF08\u30BF\u30FC\u30F3 / \u30B9\u30C6\u30C3\u30D7 / seq / \u30C8\u30FC\u30AF\u30F3\uFF09\u304C\u5C55\u958B\u3055\u308C\u307E\u3059\u3002\u30EA\u30B9\u30AF\u30D0\u30C3\u30B8\u306F safe / risky / unknown \u3068\u7406\u7531\u3092\u793A\u3057\u307E\u3059\u3002",
      history: "\u8A18\u9332\u3055\u308C\u305F\u30C9\u30E9\u30A4\u30E9\u30F3\u306E\u63D0\u6848\u306E\u5C65\u6B74\u3002\u30ED\u30FC\u30AB\u30EB\u8A18\u9332\u306E\u307F\u3067\u3001\u66F8\u304D\u63DB\u3048\u306F\u4E00\u5207\u884C\u3044\u307E\u305B\u3093\u3002"
    },
    section: {
      composition: "\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u69CB\u6210",
      candidates: "\u91CD\u8907\u5019\u88DC",
      history: "\u6700\u9069\u5316\u5C65\u6B74"
    },
    roleBar: "\u30ED\u30FC\u30EB\u5225",
    sources: "\u30BD\u30FC\u30B9\u5225",
    role: {
      system: "\u30B7\u30B9\u30C6\u30E0",
      developer: "\u958B\u767A\u8005",
      user: "\u30E6\u30FC\u30B6\u30FC",
      assistant: "\u30A2\u30B7\u30B9\u30BF\u30F3\u30C8",
      tool: "\u30C4\u30FC\u30EB"
    },
    kind: {
      "tool-result": "\u30C4\u30FC\u30EB\u7D50\u679C",
      "file-content": "\u30D5\u30A1\u30A4\u30EB\u5185\u5BB9"
    },
    table: {
      kind: "\u7A2E\u5225",
      subject: "\u5BFE\u8C61",
      occurrences: "\u51FA\u73FE\u56DE\u6570",
      removable: "\u524A\u9664\u53EF\u80FD",
      risk: "\u30AD\u30E3\u30C3\u30B7\u30E5\u30EA\u30B9\u30AF",
      advice: "\u30A2\u30C9\u30D0\u30A4\u30B9"
    },
    risk: {
      safe: "\u5B89\u5168",
      risky: "\u30EA\u30B9\u30AF\u3042\u308A",
      unknown: "\u4E0D\u660E"
    },
    advice: {
      recommend: "\u63A8\u5968",
      avoid: "\u975E\u63A8\u5968"
    },
    occ: {
      title: "\u51FA\u73FE\u7B87\u6240",
      riskLine: "\u30EA\u30B9\u30AF\u306E\u7406\u7531",
      seq: "seq",
      turn: "\u30BF\u30FC\u30F3",
      step: "\u30B9\u30C6\u30C3\u30D7",
      role: "\u30ED\u30FC\u30EB",
      source: "\u30BD\u30FC\u30B9",
      tokens: "\u30C8\u30FC\u30AF\u30F3",
      bytes: "\u30D0\u30A4\u30C8",
      costLine: "\u524A\u6E1B\u91CF / \u8FFD\u52A0\u30B3\u30B9\u30C8"
    },
    totalRows: "\u5408\u8A08",
    recordDryRun: "\u30C9\u30E9\u30A4\u30E9\u30F3\u306E\u63D0\u6848\u3092\u8A18\u9332",
    recordedNote: "{n} \u4EF6\u306E\u63D0\u6848\u3092\u8A18\u9332\u3057\u307E\u3057\u305F",
    emptySession: "\u3053\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u306B\u306F\u5206\u6790\u53EF\u80FD\u306A\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u304C\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002\u30BF\u30FC\u30F3\u3092\u9001\u4FE1\u3057\u3066\u304B\u3089\u66F4\u65B0\u3057\u3066\u304F\u3060\u3055\u3044",
    emptyCandidates: "\u524A\u9664\u53EF\u80FD\u306A\u91CD\u8907\u306F\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F",
    emptyHistory: "\u30C9\u30E9\u30A4\u30E9\u30F3\u306E\u8A18\u9332\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002\u4E0A\u306E\u30DC\u30BF\u30F3\u304B\u3089\u8A18\u9332\u3067\u304D\u307E\u3059",
    emptyComposition: "\u69CB\u6210\u30C7\u30FC\u30BF\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093",
    verified: "\u691C\u8A3C\u6E08\u307F",
    history: {
      time: "\u6642\u523B",
      type: "\u7A2E\u5225",
      original: "\u5143\u306E\u5024",
      optimized: "\u6700\u9069\u5316\u5F8C",
      savings: "\u63A8\u5B9A\u524A\u6E1B\u91CF",
      cacheImpact: "\u30AD\u30E3\u30C3\u30B7\u30E5\u3078\u306E\u5F71\u97FF",
      status: "\u30B9\u30C6\u30FC\u30BF\u30B9"
    }
  },
  taskdetail: {
    title: "\u30BF\u30B9\u30AF\u8A73\u7D30",
    help: "\u3053\u306E\u30C9\u30ED\u30EF\u30FC\u306F\u30BF\u30B9\u30AF\u306E\u6307\u6A19\u30019 \u3064\u306E\u8981\u7D04\u9805\u76EE\u3001\u66F8\u304D\u8FBC\u307F/\u30B3\u30DE\u30F3\u30C9\u306E\u96C6\u8A08\u3001\u691C\u51FA\u4E8B\u9805\u3001\u547C\u3073\u51FA\u3057\u8A73\u7D30\u3092\u307E\u3068\u3081\u307E\u3059\u3002\u300C\u81EA\u52D5\u751F\u6210\uFF08\u30ED\u30FC\u30AB\u30EB\uFF09\u300D\u306F\u30ED\u30FC\u30AB\u30EB\u306E\u4E0B\u66F8\u304D\u7531\u6765\u306E\u30C6\u30AD\u30B9\u30C8\u3067\u3042\u308B\u3053\u3068\u3092\u793A\u3057\u3001\u4FDD\u5B58\u3059\u308B\u3068\u7DE8\u96C6\u7248\u306B\u306A\u308A\u307E\u3059\u3002\u30A8\u30AF\u30B9\u30DD\u30FC\u30C8\u306F\u30ED\u30FC\u30AB\u30EB\u30C7\u30FC\u30BF\u306E\u307F\u3092\u8AAD\u307F\u53D6\u308A\u307E\u3059\u3002",
    openReport: "\u30B3\u30B9\u30C8\u5206\u6790",
    close: "\u9589\u3058\u308B",
    notFound: "\u30BF\u30B9\u30AF\u304C\u898B\u3064\u304B\u3089\u306A\u3044\u304B\u3001\u8A73\u7D30\u30C7\u30FC\u30BF\u304C\u3042\u308A\u307E\u305B\u3093",
    name: "\u30BF\u30B9\u30AF\u540D",
    metrics: {
      calls: "\u547C\u3073\u51FA\u3057\u56DE\u6570",
      total: "\u5408\u8A08\u30C8\u30FC\u30AF\u30F3",
      cost: "\u63A8\u5B9A\u30B3\u30B9\u30C8",
      duration: "\u6240\u8981\u6642\u9593"
    },
    buckets: {
      missInput: "\u30AD\u30E3\u30C3\u30B7\u30E5\u30DF\u30B9\u5165\u529B",
      cacheRead: "\u30AD\u30E3\u30C3\u30B7\u30E5\u8AAD\u307F\u53D6\u308A",
      cacheWrite: "\u30AD\u30E3\u30C3\u30B7\u30E5\u66F8\u304D\u8FBC\u307F",
      output: "\u51FA\u529B"
    },
    summary: "\u30BF\u30B9\u30AF\u8981\u7D04",
    summaryHelp: "9 \u3064\u306E\u8981\u7D04\u9805\u76EE\u306F\u30BF\u30B9\u30AF\u306E\u76EE\u7684\u3001\u6210\u679C\u3001\u6B21\u306E\u624B\u9806\u3092\u8A18\u9332\u3059\u308B\u3082\u306E\u3067\u3001\u30ED\u30FC\u30AB\u30EB\u30C7\u30FC\u30BF\u30D9\u30FC\u30B9\u306B\u4FDD\u5B58\u3055\u308C\u3001JSON/Markdown/CSV \u3068\u3057\u3066\u30A8\u30AF\u30B9\u30DD\u30FC\u30C8\u3067\u304D\u307E\u3059\u3002\u30BB\u30C3\u30B7\u30E7\u30F3\u30ED\u30B0\u3084 mnemon \u306B\u306F\u66F8\u304D\u8FBC\u307E\u308C\u307E\u305B\u3093\u3002",
    autoDraft: "\u81EA\u52D5\u751F\u6210\uFF08\u30ED\u30FC\u30AB\u30EB\uFF09",
    edited: "\u7DE8\u96C6\u6E08\u307F",
    unsaved: "\u672A\u4FDD\u5B58",
    savedState: "\u4FDD\u5B58\u6E08\u307F",
    saved: "\u8981\u7D04\u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F",
    saveSummary: "\u8981\u7D04\u3092\u4FDD\u5B58",
    writes: {
      tool: "\u30C4\u30FC\u30EB",
      target: "\u5BFE\u8C61",
      command: "\u30B3\u30DE\u30F3\u30C9",
      count: "\u56DE\u6570"
    },
    helpWrites: "\u3053\u306E\u30BF\u30B9\u30AF\u304C\u66F8\u304D\u8FBC\u3093\u3060\u30D5\u30A1\u30A4\u30EB\u3068\u5B9F\u884C\u3057\u305F\u30B3\u30DE\u30F3\u30C9\u3092\u3001\u30C4\u30FC\u30EB\u3068\u5BFE\u8C61\u3054\u3068\u306B\u96C6\u8A08\u3057\u3001\u5B9F\u969B\u306E\u5909\u66F4\u7BC4\u56F2\u3092\u78BA\u8A8D\u3059\u308B\u305F\u3081\u306E\u3082\u306E\u3067\u3059\u3002",
    toolCalls: "\u30C4\u30FC\u30EB\u547C\u3073\u51FA\u3057",
    emptyWrites: "\u30D5\u30A1\u30A4\u30EB\u3084\u30B3\u30DE\u30F3\u30C9\u306E\u5909\u66F4\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093",
    findings: "\u691C\u51FA\u4E8B\u9805",
    helpFindings: "\u3053\u306E\u30BF\u30B9\u30AF\u306E\u8AAD\u307F\u53D6\u308A\u5C02\u7528\u306E\u5206\u6790\u7D50\u679C\uFF08\u91CD\u8907\u8AAD\u307F\u53D6\u308A\u3001\u91CD\u8907\u30D3\u30EB\u30C9\u3001\u30B9\u30C6\u30C3\u30D7\u5897\u52A0\u3001\u30B3\u30B9\u30C8\u7570\u5E38\u306A\u3069\uFF09\u3002",
    emptyFindings: "\u691C\u51FA\u4E8B\u9805\u306A\u3057",
    calls: "\u547C\u3073\u51FA\u3057\uFF08\u5148\u982D 50 \u4EF6\uFF09",
    helpCalls: "\u3053\u306E\u30BF\u30B9\u30AF\u306E\u30E2\u30C7\u30EB\u547C\u3073\u51FA\u3057\u3092\u6642\u523B\u9806\u306B\u6700\u5927 50 \u4EF6\u8868\u793A\u3057\u307E\u3059\u3002\u5168\u4EF6\u306F\u300C\u547C\u3073\u51FA\u3057\u300D\u30BF\u30D6\u3067\u30BF\u30B9\u30AF\u3067\u7D5E\u308A\u8FBC\u3093\u3067\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    emptyCalls: "\u547C\u3073\u51FA\u3057\u306A\u3057",
    export: "\u30A8\u30AF\u30B9\u30DD\u30FC\u30C8",
    writesTitle: "\u66F8\u304D\u8FBC\u307F / \u30B3\u30DE\u30F3\u30C9"
  },
  summary: {
    task: {
      objective: "\u76EE\u7684",
      completed: "\u5B8C\u4E86\u3057\u305F\u4F5C\u696D",
      decisions: "\u4E3B\u306A\u5224\u65AD",
      files: "\u5909\u66F4\u3057\u305F\u30D5\u30A1\u30A4\u30EB",
      apiChanges: "API \u306E\u5909\u66F4",
      tests: "\u30C6\u30B9\u30C8\u7D50\u679C",
      pending: "\u672A\u5B8C\u4E86\u306E\u9805\u76EE",
      nextSteps: "\u6B21\u306E\u624B\u9806",
      tokenStats: "\u30C8\u30FC\u30AF\u30F3\u4F7F\u7528\u91CF"
    }
  },
  projects: {
    title: "\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8",
    help: {
      list: "\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u306F\u4F5C\u696D\u30C7\u30A3\u30EC\u30AF\u30C8\u30EA\u3054\u3068\u306B\u30BB\u30C3\u30B7\u30E7\u30F3\u3068\u30BF\u30B9\u30AF\u3092\u96C6\u8A08\u3057\u307E\u3059\u3002\u8981\u7D04\u306E\u30B9\u30C6\u30FC\u30BF\u30B9\u306F\u4FDD\u5B58\u6E08\u307F\u306E\u8981\u7D04\u30D0\u30FC\u30B8\u30E7\u30F3\u304C\u3042\u308B\u304B\u3069\u3046\u304B\u3092\u793A\u3057\u3001\u4E0B\u66F8\u304D\u306E\u63D0\u6848\u306F\u30ED\u30FC\u30AB\u30EB\u3067\u751F\u6210\u3055\u308C\u307E\u3059\u3002"
    },
    empty: "\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002\u6700\u521D\u306E\u4F1A\u8A71\u306E\u5F8C\u306B\u8868\u793A\u3055\u308C\u307E\u3059",
    open: "\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u8981\u7D04\u3092\u958B\u304F",
    table: {
      project: "\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u30D1\u30B9",
      sessions: "\u30BB\u30C3\u30B7\u30E7\u30F3",
      tasks: "\u30BF\u30B9\u30AF",
      calls: "\u547C\u3073\u51FA\u3057",
      tokens: "\u30C8\u30FC\u30AF\u30F3",
      cost: "\u30B3\u30B9\u30C8",
      lastActivity: "\u6700\u7D42\u30A2\u30AF\u30C6\u30A3\u30D3\u30C6\u30A3",
      summary: "\u8981\u7D04"
    },
    summary: {
      saved: "\u4FDD\u5B58\u6E08\u307F",
      draft: "\u4E0B\u66F8\u304D",
      none: "\u8981\u7D04\u306A\u3057"
    },
    editor: {
      title: "\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u8981\u7D04",
      help: "8 \u3064\u306E\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u8981\u7D04\u9805\u76EE\u306F\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u306E\u72B6\u614B\u3068\u5236\u7D04\u3092\u8A18\u9332\u3059\u308B\u305F\u3081\u30ED\u30FC\u30AB\u30EB\u306B\u4FDD\u5B58\u3055\u308C\u307E\u3059\u3002\u4E0B\u66F8\u304D\u306F\u30ED\u30FC\u30AB\u30EB\u3067\u751F\u6210\u3055\u308C\u3001\u7DE8\u96C6\u7248\u3092\u4FDD\u5B58\u3059\u308B\u3068\u756A\u53F7\u304C 1 \u3064\u5897\u3048\u305F\u65B0\u3057\u3044\u30D0\u30FC\u30B8\u30E7\u30F3\u304C\u4F5C\u6210\u3055\u308C\u3001\u4EE5\u524D\u306E\u4E0B\u66F8\u304D\u306F\u7F6E\u304D\u63DB\u3048\u3089\u308C\u307E\u3059\u3002mnemon \u3084\u30BB\u30C3\u30B7\u30E7\u30F3\u30ED\u30B0\u306B\u306F\u66F8\u304D\u8FBC\u307E\u308C\u307E\u305B\u3093\u3002",
      close: "\u9589\u3058\u308B",
      save: "\u8981\u7D04\u3092\u4FDD\u5B58",
      savedNote: "\u4FDD\u5B58\u6E08\u307F",
      draftHint: "\u3053\u308C\u3089\u306F\u30ED\u30FC\u30AB\u30EB\u3067\u751F\u6210\u3055\u308C\u305F\u4E0B\u66F8\u304D\u306E\u63D0\u6848\u3067\u3059\u3002\u4FDD\u5B58\u3059\u308B\u3068\u30D0\u30FC\u30B8\u30E7\u30F3\u3092\u4F5C\u6210\u3057\u307E\u3059",
      draftSuggestions: "\u4E0B\u66F8\u304D\u306E\u63D0\u6848",
      applyDraft: "\u4E0B\u66F8\u304D\u3092\u3059\u3079\u3066\u9069\u7528",
      helpDraft: "\u4E0B\u66F8\u304D\u306E\u63D0\u6848\u306F\u30ED\u30FC\u30AB\u30EB\u306E\u53C2\u8003\u30C6\u30AD\u30B9\u30C8\u3067\u3059\u3002\u9069\u7528\u3059\u308B\u3068\u5404\u9805\u76EE\u306B\u5165\u529B\u3055\u308C\u307E\u3059\u304C\u3001\u4FDD\u5B58\u306F\u5225\u9014\u5FC5\u8981\u3067\u3059\u3002"
    },
    section: {
      overview: "\u6982\u8981",
      architecture: "\u30A2\u30FC\u30AD\u30C6\u30AF\u30C1\u30E3",
      database: "\u30C7\u30FC\u30BF\u30D9\u30FC\u30B9",
      apis: "\u4E3B\u8981 API",
      completed: "\u5B8C\u4E86\u3057\u305F\u30E2\u30B8\u30E5\u30FC\u30EB",
      status: "\u73FE\u5728\u306E\u30B9\u30C6\u30FC\u30BF\u30B9",
      pending: "\u672A\u5B8C\u4E86\u306E\u9805\u76EE",
      constraints: "\u30E6\u30FC\u30B6\u30FC\u306E\u5236\u7D04"
    }
  },
  auto: {
    help: "AUTO \u63A8\u8AD6\uFF1A\u30ED\u30FC\u30AB\u30EB\u306E\u30B7\u30B0\u30CA\u30EB\u304B\u3089\u5404\u30BF\u30B9\u30AF\u3092\u5206\u985E\u3057\u3001OFF/LOW \u304B\u3089\u958B\u59CB\u3057\u307E\u3059\u3002\u63A8\u8AD6\u306E\u5931\u6557\u306E\u307F\u304C 1 \u6BB5\u968E\u305A\u3064\u5F15\u304D\u4E0A\u3052\u3089\u308C\uFF08OFF \u2192 LOW \u2192 HIGH \u2192 MAX\uFF09\u3001\u74B0\u5883\u306E\u5931\u6557\uFF08\u30D1\u30B9\u3001\u6A29\u9650\u3001\u4F9D\u5B58\u95A2\u4FC2\u3001\u30CD\u30C3\u30C8\u30EF\u30FC\u30AF\uFF09\u306F\u5F15\u304D\u4E0A\u3052\u307E\u305B\u3093\u3002\u30ED\u30FC\u30AB\u30EB\u30EB\u30FC\u30EB\u306E\u307F\u3067\u8FFD\u52A0\u306E\u30E2\u30C7\u30EB\u547C\u3073\u51FA\u3057\u306F\u306A\u304F\u3001\u624B\u52D5\u3067\u30EC\u30D9\u30EB\u3092\u9078\u3076\u3068 AUTO \u3092\u7D42\u4E86\u3057\u307E\u3059\u3002",
    chipTitle: "AUTO \u306E\u72B6\u614B\uFF1A\u63A8\u8AD6\u30EC\u30D9\u30EB\u306F\u30BF\u30B9\u30AF\u96E3\u6613\u5EA6\u306B\u5F93\u3044\u307E\u3059\u3002\u624B\u52D5\u3067\u30EC\u30D9\u30EB\u3092\u9078\u3076\u3068 AUTO \u3092\u7D42\u4E86\u3057\u307E\u3059",
    mode: {
      auto: "AUTO",
      manual: "\u624B\u52D5",
      off: "\u30AA\u30D5",
      unknown: "\u4E0D\u660E"
    },
    effort: {
      off: "\u30AA\u30D5",
      low: "\u4F4E",
      high: "\u9AD8",
      max: "\u6700\u5927"
    },
    effortShort: {
      off: "\u30AA\u30D5",
      low: "\u4F4E",
      high: "\u9AD8",
      max: "\u6700\u5927"
    },
    menu: {
      aria: "AUTO \u63A8\u8AD6\u30E1\u30CB\u30E5\u30FC\u3092\u958B\u304F",
      title: "AUTO \u63A8\u8AD6",
      groupAuto: "\u81EA\u52D5",
      auto: "AUTO",
      autoHint: "\u30BF\u30B9\u30AF\u3054\u3068\u306B\u30EC\u30D9\u30EB\u3092\u9078\u3073\u3001\u63A8\u8AD6\u306E\u5931\u6557\u6642\u306E\u307F\u5F15\u304D\u4E0A\u3052",
      manual: "\u624B\u52D5\u30EC\u30D9\u30EB",
      decision: "\u6700\u65B0\u306E\u5224\u65AD",
      stage: "\u6BB5\u968E",
      noDecision: "\u5224\u65AD\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093",
      unavailable: "AUTO \u30B5\u30FC\u30D3\u30B9\u306F\u6E96\u5099\u3067\u304D\u3066\u3044\u307E\u305B\u3093\uFF08\u30DB\u30B9\u30C8\u306E\u30A8\u30F3\u30C9\u30DD\u30A4\u30F3\u30C8\u304C\u7121\u52B9\uFF09",
      working: "\u51E6\u7406\u4E2D\u2026"
    },
    manualFallback: "AUTO \u3092\u7D42\u4E86\u3057\u307E\u3057\u305F\u304C\u3001\u516C\u5F0F\u306E\u30EC\u30D9\u30EB\u9078\u629E\u9805\u76EE\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093\u3002\u30E2\u30C7\u30EB\u9078\u629E\u3067\u30EC\u30D9\u30EB\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    manualFailed: "AUTO \u306E\u7D42\u4E86\u306B\u5931\u6557\u3057\u3001\u516C\u5F0F\u306E\u30EC\u30D9\u30EB\u9078\u629E\u9805\u76EE\u3082\u5229\u7528\u3067\u304D\u307E\u305B\u3093\u3002\u30B5\u30FC\u30D3\u30B9\u306E\u72B6\u614B\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    estimated: "\u63A8\u5B9A",
    kpi: {
      saved: "\u524A\u6E1B",
      extra: "\u5897\u52A0",
      savedVsManual: "\u624B\u52D5\u6BD4\u306E\u524A\u6E1B",
      extraVsManual: "\u624B\u52D5\u6BD4\u306E\u5897\u52A0",
      autoManual: "AUTO / \u624B\u52D5",
      savedHint: "\u624B\u52D5 \u2212 AUTO\u3002\u6B63\u306E\u5024\u306F AUTO \u306E\u524A\u6E1B\u3092\u793A\u3057\u307E\u3059",
      savedHelp: "1 \u30BF\u30B9\u30AF\u3042\u305F\u308A\u306E\u5E73\u5747\u30C8\u30FC\u30AF\u30F3\u6570\u306E\u5DEE\uFF08\u624B\u52D5 \u2212 AUTO\uFF09\u3002\u6B63\u306E\u5024\u306F AUTO \u306E\u524A\u6E1B\u3092\u793A\u3057\u307E\u3059\u3002",
      noBaseline: "\u30D9\u30FC\u30B9\u30E9\u30A4\u30F3\u306A\u3057"
    },
    unavailable: "AUTO \u30C7\u30FC\u30BF\u306F\u6E96\u5099\u3067\u304D\u3066\u3044\u307E\u305B\u3093\uFF1A\u30DB\u30B9\u30C8\u306E /auto/* \u30A8\u30F3\u30C9\u30DD\u30A4\u30F3\u30C8\u304C\u307E\u3060\u6709\u52B9\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
    action: {
      classify: "\u5206\u985E",
      escalate: "\u5F15\u304D\u4E0A\u3052",
      hold: "\u7DAD\u6301",
      reset: "\u30EA\u30BB\u30C3\u30C8",
      "manual-exit": "\u624B\u52D5\u3067\u7D42\u4E86",
      skip: "\u30B9\u30AD\u30C3\u30D7"
    },
    compare: {
      title: "AUTO \u3068\u624B\u52D5\u306E\u6BD4\u8F03",
      metric: "\u6307\u6A19",
      tasks: "\u30BF\u30B9\u30AF",
      calls: "\u547C\u3073\u51FA\u3057",
      inputTokens: "\u30AD\u30E3\u30C3\u30B7\u30E5\u30DF\u30B9\u5165\u529B",
      cacheReadTokens: "\u30AD\u30E3\u30C3\u30B7\u30E5\u8AAD\u307F\u53D6\u308A",
      outputTokens: "\u51FA\u529B",
      reasoningTokens: "\u63A8\u8AD6\u30C8\u30FC\u30AF\u30F3",
      reasoningNote: "\u63A8\u8AD6\u30C8\u30FC\u30AF\u30F3\uFF1AAPI \u306E\u5024\u304C\u5229\u7528\u3067\u304D\u308B\u5834\u5408\u306F\u305D\u308C\u3092\u4F7F\u7528\u3057\u3001\u306A\u3044\u5834\u5408\u306F\u63A8\u8AD6\u30B3\u30F3\u30C6\u30F3\u30C4\u30D6\u30ED\u30C3\u30AF\u304B\u3089\u63A8\u5B9A\u3057\u3066\u63A8\u5B9A\u5024\u3068\u793A\u3057\u307E\u3059\u3002",
      estimatedSuffix: "\uFF08\u63A8\u5B9A\uFF09",
      estimatedTitle: "\u63A8\u5B9A\u5024\uFF1AAPI \u304C\u63A8\u8AD6\u30C8\u30FC\u30AF\u30F3\u3092\u8FD4\u3055\u306A\u304B\u3063\u305F\u305F\u3081\u3001\u63A8\u8AD6\u30B3\u30F3\u30C6\u30F3\u30C4\u30D6\u30ED\u30C3\u30AF\u304B\u3089\u63A8\u5B9A\u3057\u305F\u5024\u3067\u3059\uFF08API \u306E\u5024\u3067\u306F\u3042\u308A\u307E\u305B\u3093\uFF09\u3002",
      groupUsage: "\u4F7F\u7528\u91CF",
      groupEfficiency: "\u52B9\u7387",
      totalHelp: "AUTO \u3068\u624B\u52D5\u306E\u5408\u8A08\u30C8\u30FC\u30AF\u30F3\u6BD4\u8F03\u3002AUTO \u5217\u306B\u63A8\u5B9A\u306E\u63A8\u8AD6\u30C8\u30FC\u30AF\u30F3\u304C\u542B\u307E\u308C\u308B\u5834\u5408\u306F\u300C\u63A8\u5B9A\u300D\u30D0\u30C3\u30B8\u304C\u4ED8\u304D\u307E\u3059\u3002",
      callsHelp: "\u547C\u3073\u51FA\u3057\u56DE\u6570\u30021 \u3064\u306E AUTO \u30BF\u30B9\u30AF\u304C\u8907\u6570\u306E\u547C\u3073\u51FA\u3057\u306B\u307E\u305F\u304C\u308B\u5834\u5408\u304C\u3042\u308B\u305F\u3081\u3001\u30BF\u30B9\u30AF\u6570\u3068\u306F\u7570\u306A\u308A\u307E\u3059\u3002",
      successHint: "\u5B8C\u4E86 \xF7 \u5168\u30BF\u30FC\u30F3",
      tableTitle: "\u6307\u6A19",
      totalTokens: "\u5408\u8A08\u30C8\u30FC\u30AF\u30F3",
      cost: "\u63A8\u5B9A\u30B3\u30B9\u30C8",
      successRate: "\u30BF\u30B9\u30AF\u6210\u529F\u7387",
      avgTokensPerTask: "1 \u30BF\u30B9\u30AF\u3042\u305F\u308A\u306E\u5E73\u5747\u30C8\u30FC\u30AF\u30F3",
      effortDistribution: "\u63A8\u8AD6\u30EC\u30D9\u30EB\u306E\u5206\u5E03",
      noEffort: "\u63A8\u8AD6\u30EC\u30D9\u30EB\u306E\u30C7\u30FC\u30BF\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093",
      estimates: "\u63A8\u5B9A\u5024\u3092\u542B\u3080",
      decisionsUnit: "\u4EF6\u306E\u5224\u65AD",
      escalationsUnit: "\u56DE\u306E\u5F15\u304D\u4E0A\u3052"
    },
    history: {
      empty: "AUTO \u306E\u5224\u65AD\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093",
      time: "\u6642\u523B",
      session: "\u30BB\u30C3\u30B7\u30E7\u30F3",
      task: "\u30BF\u30B9\u30AF",
      action: "\u30A2\u30AF\u30B7\u30E7\u30F3",
      effort: "\u63A8\u8AD6\u30EC\u30D9\u30EB",
      stage: "\u6BB5\u968E",
      reason: "\u7406\u7531",
      applied: "\u9069\u7528",
      appliedYes: "\u9069\u7528\u6E08\u307F",
      appliedNo: "\u8A18\u9332\u306E\u307F"
    }
  },
  "live.today": "\u4ECA\u65E5",
  "live.session": "\u30BB\u30C3\u30B7\u30E7\u30F3",
  "live.saved": "\u524A\u6E1B\uFF08\u63A8\u5B9A\uFF09",
  "live.savedCost": "\u524A\u6E1B\u30B3\u30B9\u30C8",
  "live.priceUnset": "\u4FA1\u683C\u672A\u8A2D\u5B9A",
  "live.loadReference": "\u53C2\u8003\u4FA1\u683C\u3092\u8AAD\u307F\u8FBC\u3080",
  "live.referenceNone": "\u4E00\u81F4\u3059\u308B\u53C2\u8003\u4FA1\u683C\u304C\u3042\u308A\u307E\u305B\u3093\u3002\u8A2D\u5B9A\u3067\u624B\u52D5\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044",
  "live.hide": "\u30E9\u30A4\u30D6\u30D0\u30FC\u3092\u975E\u8868\u793A",
  "live.hint": "\u30C8\u30FC\u30AF\u30F3\u30DE\u30CD\u30FC\u30B8\u30E3\u30FC\u30D1\u30CD\u30EB\u3092\u958B\u304F",
  "live.loading": "\u2026",
  "live.calls": "\u547C\u3073\u51FA\u3057",
  "live.sessionTokens": "\u30BB\u30C3\u30B7\u30E7\u30F3",
  "live.context": "\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8",
  "live.ofWindow": "\u30A6\u30A3\u30F3\u30C9\u30A6\u6BD4",
  "live.compressMarker": "\u5727\u7E2E\u30E9\u30A4\u30F3\uFF08\u30D2\u30F3\u30C8\u306E\u307F\uFF09\uFF1A\u3053\u306E\u30D7\u30E9\u30B0\u30A4\u30F3\u306F\u5C65\u6B74\u3092\u81EA\u52D5\u5727\u7E2E\u3057\u307E\u305B\u3093",
  "live.show": "\u4F7F\u7528\u91CF\u30D0\u30FC\u3092\u8868\u793A",
  "auto.labelTagTitle": "AUTO \u304C\u63A8\u8AD6\u30EC\u30D9\u30EB\u3092\u9078\u629E\u4E2D",
  brand: {
    zhName: "\u667A\u63A7\u5F15\u64CE",
    enName: "ControlX",
    tagline: "AI \u30EA\u30BD\u30FC\u30B9\u6700\u9069\u5316\u30A8\u30F3\u30B8\u30F3",
    slogan: "AI \u3092\u3088\u308A\u8CE2\u304F\u3001\u52B9\u7387\u7684\u306B\u52D5\u304B\u3059\u3002"
  },
  "overview.scopeNote": "\u7BC4\u56F2\u306F\u6D3E\u751F\u3057\u305F\u884C\u306E\u307F\u306B\u9069\u7528\u3055\u308C\u3001\u7D2F\u7A4D\u5408\u8A08\u306F\u8868\u793A\u3055\u308C\u305F\u307E\u307E\u3067\u3059",
  "overview.trend.expand": "\u5C55\u958B",
  "overview.trend.collapse": "\u6298\u308A\u305F\u305F\u3080",
  "auto.inline.title": "AUTO\uFF1A\u30BF\u30B9\u30AF\u96E3\u6613\u5EA6\u306B\u5FDC\u3058\u3066\u63A8\u8AD6\u30EC\u30D9\u30EB\u3092\u9078\u629E\uFF08\u624B\u52D5\u306E OFF/LOW/HIGH/MAX \u306F\u30E1\u30CB\u30E5\u30FC\u306B\u6B8B\u308A\u307E\u3059\uFF09",
  "live.savedShort": "\u524A\u6E1B",
  "live.balance": "\u6B8B\u9AD8",
  "live.metric.input": "\u5165\u529B",
  "live.metric.compressed": "\u524A\u6E1B",
  "live.metric.cacheHit": "\u30AD\u30E3\u30C3\u30B7\u30E5",
  "live.metric.billable": "\u8AB2\u91D1\u5BFE\u8C61",
  "live.metric.context": "\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8",
  "live.noData": "\u30C7\u30FC\u30BF\u306A\u3057",
  "live.zero": "0",
  "live.hint.input": "\u3053\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u306E\u3059\u3079\u3066\u306E\u5B9F\u969B\u306E\u30EA\u30AF\u30A8\u30B9\u30C8\uFF08\u30B5\u30D6\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8\u3092\u542B\u3080\uFF09\u306E\u5165\u529B\u30C8\u30FC\u30AF\u30F3\u5408\u8A08\u3002\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u306E\u4F7F\u7528\u91CF\u304B\u3089\u53D6\u5F97\u3002",
  "live.hint.compressed": "\u5B9F\u969B\u306B\u30E2\u30C7\u30EB\u30EA\u30AF\u30A8\u30B9\u30C8\u3078\u9069\u7528\u3055\u308C\u305F\u30C4\u30FC\u30EB\u7D50\u679C\u306E\u5727\u7E2E\u306B\u3088\u3063\u3066\u524A\u6E1B\u3055\u308C\u305F\u30C8\u30FC\u30AF\u30F3\uFF08\u516C\u5F0F\u63A8\u5B9A\u5024\uFF09\u3002",
  "live.hint.cacheHit": "\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u304C\u5831\u544A\u3057\u305F\u30AD\u30E3\u30C3\u30B7\u30E5\u30D2\u30C3\u30C8\u306E\u5165\u529B\u30C8\u30FC\u30AF\u30F3\uFF08cache_read_input_tokens\uFF09\u3002\u5024\u304C\u306A\u3044\u5834\u5408\u306F\u30C7\u30FC\u30BF\u306A\u3057\u3068\u8868\u793A\u3057\u307E\u3059\u3002",
  "live.hint.billable": "\u5168\u984D\u8AB2\u91D1\u306E\u5165\u529B\u30C8\u30FC\u30AF\u30F3 = \u30AD\u30E3\u30C3\u30B7\u30E5\u306A\u3057\u5165\u529B + \u30AD\u30E3\u30C3\u30B7\u30E5\u66F8\u304D\u8FBC\u307F\u3002\u30AD\u30E3\u30C3\u30B7\u30E5\u8AAD\u307F\u53D6\u308A\u306F\u3088\u308A\u4F4E\u3044\u5358\u4FA1\u3067\u5225\u9014\u8AB2\u91D1\u3055\u308C\u307E\u3059\u3002",
  "live.hint.context": "\u6B21\u56DE\u306E\u30EA\u30AF\u30A8\u30B9\u30C8\u3067\u9001\u4FE1\u3055\u308C\u308B\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u30C8\u30FC\u30AF\u30F3\u3002\u516C\u5F0F\u306E tokenMeter \u63A8\u5B9A\u3067\u30ED\u30FC\u30AB\u30EB\u306B\u7B97\u51FA\u3002",
  "benefit.unavailable": "\u52B9\u679C\u306E\u63A8\u5B9A\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093\uFF08\u7D71\u8A08\u30B5\u30FC\u30D3\u30B9\u304C\u6E96\u5099\u3067\u304D\u3066\u3044\u307E\u305B\u3093\uFF09",
  budget: {
    title: "\u4E88\u7B97",
    help: "\u30C8\u30FC\u30AF\u30F3\u307E\u305F\u306F\u91D1\u984D\u306E\u4E0A\u9650\u3092\u8A2D\u5B9A\u3057\u307E\u3059\u3002ControlX \u306F\u6B21\u306E\u30E2\u30C7\u30EB\u30EA\u30AF\u30A8\u30B9\u30C8\u306E\u524D\u306B\u78BA\u8A8D\u3057\u3001\u4E0A\u9650\u306B\u9054\u3059\u308B\u3068\u30B9\u30C6\u30C3\u30D7\u3092\u4E00\u6642\u505C\u6B62\u3057\u3066\u9078\u629E\u3092\u6C42\u3081\u307E\u3059\u3002\u91D1\u984D\u306F\u4FA1\u683C\u8868\u304B\u3089\u30ED\u30FC\u30AB\u30EB\u3067\u63A8\u5B9A\u3057\u305F\u5024\u3067\u3001\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u306E\u8ACB\u6C42\u984D\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
    status: {
      off: "\u30AA\u30D5",
      unset: "\u4E0A\u9650\u306A\u3057",
      ok: "OK",
      warn: "\u8B66\u544A",
      gate: "\u4E88\u7B97\u30AC\u30FC\u30C9",
      unavailable: "\u5229\u7528\u4E0D\u53EF"
    },
    scope: {
      day: "\u4ECA\u65E5",
      session: "\u3053\u306E\u30BB\u30C3\u30B7\u30E7\u30F3",
      task: "\u3053\u306E\u30BF\u30B9\u30AF"
    },
    unit: {
      tokens: "\u30C8\u30FC\u30AF\u30F3\uFF08M\uFF09",
      money: "\u91D1\u984D"
    },
    todayLimit: "\u4ECA\u65E5\u306E\u4E88\u7B97",
    todayUsed: "\u4ECA\u65E5\u306E\u4F7F\u7528\u91CF",
    todayRemaining: "\u4ECA\u65E5\u306E\u6B8B\u308A",
    nextEstimate: "\u6B21\u306E\u30EA\u30AF\u30A8\u30B9\u30C8\u306E\u63A8\u5B9A",
    nextEstimateHelp: "\u5165\u529B\u306F\u73FE\u5728\u306E\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u307E\u305F\u306F\u6700\u65B0\u306E\u4F7F\u7528\u91CF\u3092\u4F7F\u7528\u3057\u3001\u51FA\u529B\u306F\u540C\u3058\u30E2\u30C7\u30EB\u3068\u30BF\u30B9\u30AF\u7A2E\u5225\u306E\u5C65\u6B74 p50\u2013p80 \u3092\u4F7F\u7528\u3057\u307E\u3059\u3002\u6709\u52B9\u306A\u30B5\u30F3\u30D7\u30EB\u304C 3 \u4EF6\u672A\u6E80\u306E\u5834\u5408\u306F \u2014 \u3068\u8868\u793A\u3057\u307E\u3059\u3002\u5916\u90E8\u30E2\u30C7\u30EB\u306F\u547C\u3073\u51FA\u3057\u307E\u305B\u3093\u3002",
    progress: "\u4E88\u7B97\u306E\u4F7F\u7528\u72B6\u6CC1",
    progressHelp: "\u4ECA\u65E5\u306F\u30ED\u30FC\u30AB\u30EB\u306E 0 \u6642\u306B\u30EA\u30BB\u30C3\u30C8\u3002\u3053\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u306F\u30B5\u30D6\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8\u3092\u542B\u307F\u307E\u3059\u3002\u30BF\u30B9\u30AF\u306F\u4E88\u7B97\u505C\u6B62\u304B\u3089\u518D\u958B\u3057\u3066\u3082\u5E30\u5C5E\u3092\u4FDD\u6301\u3057\u307E\u3059\u3002\u3044\u305A\u308C\u304B\u306E\u7BC4\u56F2\u304C\u4E0A\u9650\u306B\u9054\u3059\u308B\u3068\u9069\u7528\u3055\u308C\u307E\u3059\u3002",
    unlimited: "\u7121\u5236\u9650",
    unavailable: "\u5229\u7528\u4E0D\u53EF",
    line80: "80% \u8B66\u544A",
    line100: "100% \u30AC\u30FC\u30C9",
    used: "\u4F7F\u7528\u6E08\u307F",
    remaining: "\u6B8B\u308A",
    estimate: {
      input: "\u5165\u529B",
      output: "\u51FA\u529B",
      range: "\u6B21\u306E\u30EA\u30AF\u30A8\u30B9\u30C8",
      samples: "\u30B5\u30F3\u30D7\u30EB",
      source: "\u30BD\u30FC\u30B9",
      estimated: "\u63A8\u5B9A",
      unavailable: "\u63A8\u5B9A\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093",
      reason: {
        insufficient_samples: "\u6709\u52B9\u306A\u30B5\u30F3\u30D7\u30EB\u304C 3 \u4EF6\u672A\u6E80",
        no_model: "\u30E2\u30C7\u30EB\u30EA\u30AF\u30A8\u30B9\u30C8\u306F\u307E\u3060\u8A18\u9332\u3055\u308C\u3066\u3044\u307E\u305B\u3093",
        no_input: "\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u30C7\u30FC\u30BF\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093",
        price_unavailable: "\u4FA1\u683C\u8868\u304C\u4E0D\u5B8C\u5168",
        no_session: "\u30BB\u30C3\u30B7\u30E7\u30F3\u304C\u307E\u3060\u3042\u308A\u307E\u305B\u3093",
        samples_unavailable: "\u5C65\u6B74\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093",
        disabled: "\u63A8\u5B9A\u304C\u30AA\u30D5\u3067\u3059"
      }
    },
    source: {
      same_model_same_task: "\u540C\u3058\u30E2\u30C7\u30EB \xB7 \u540C\u3058\u30BF\u30B9\u30AF\u7A2E\u5225",
      same_model_fallback: "\u540C\u3058\u30E2\u30C7\u30EB \xB7 \u4ED6\u306E\u30BF\u30B9\u30AF"
    },
    estimatedNotice: "\u30ED\u30FC\u30AB\u30EB\u63A8\u5B9A\u3067\u3042\u308A\u3001\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u306E\u8ACB\u6C42\u984D\u3067\u306F\u3042\u308A\u307E\u305B\u3093",
    priceIncomplete: "\u91D1\u984D\u4E88\u7B97\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093\uFF1A\u4FA1\u683C\u8868\u304C\u4E0D\u5B8C\u5168\u3067\u3059\u3002\u4FA1\u683C\u3092\u5165\u529B\u3059\u308B\u304B\u3001\u30C8\u30FC\u30AF\u30F3\u4E88\u7B97\u306B\u5207\u308A\u66FF\u3048\u3066\u304F\u3060\u3055\u3044\u3002",
    lastError: "\u4E88\u7B97\u306E\u78BA\u8A8D\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002\u5143\u306E\u30BF\u30B9\u30AF\u306F\u7D99\u7D9A\u3057\u307E\u3059\u3002\u4E88\u7B97\u4FDD\u8B77\u306F\u4E00\u6642\u7684\u306B\u5229\u7528\u3067\u304D\u307E\u305B\u3093\u3002",
    events: "\u4E88\u7B97\u30A4\u30D9\u30F3\u30C8",
    eventsHelp: "\u30ED\u30FC\u30AB\u30EB\u306B\u306E\u307F\u4FDD\u5B58\u3057\u3001\u6700\u65B0 1000 \u884C\u307E\u3067\u3067\u3059\u3002\u8B66\u544A\u3001\u30AC\u30FC\u30C9\u3001\u5224\u65AD\u3001\u8A2D\u5B9A\u5909\u66F4\u304C\u8A18\u9332\u3055\u308C\u307E\u3059\u3002",
    eventsEmpty: "\u4E88\u7B97\u30A4\u30D9\u30F3\u30C8\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093",
    eventsHeader: {
      time: "\u6642\u523B",
      event: "\u30A4\u30D9\u30F3\u30C8",
      detail: "\u30A2\u30AF\u30B7\u30E7\u30F3"
    },
    event: {
      warn: "80% \u8B66\u544A",
      gate: "\u30AC\u30FC\u30C9\u5F85\u6A5F\u4E2D",
      pause: "\u30BF\u30B9\u30AF\u3092\u4E00\u6642\u505C\u6B62",
      downgrade: "1 \u6BB5\u968E\u4E0B\u3052\u3066\u7D9A\u884C",
      continue_once: "1 \u56DE\u3060\u3051\u7D9A\u884C",
      over_limit: "\u5B9F\u969B\u306E\u8D85\u904E",
      budget_changed: "\u4E88\u7B97\u3092\u5909\u66F4",
      check_error: "\u4E88\u7B97\u78BA\u8A8D\u30A8\u30E9\u30FC"
    },
    settings: "\u4E88\u7B97\u8A2D\u5B9A",
    settingsHelp: "\u30AC\u30FC\u30C9\u306F\u65E2\u5B9A\u3067\u30AA\u30D5\u3067\u3059\u3002\u30AA\u30D5\u306B\u3059\u308B\u3068 1.4.0 \u306E\u52D5\u4F5C\u304C\u5373\u5EA7\u306B\u5FA9\u5143\u3055\u308C\u307E\u3059\u3002\u30C8\u30FC\u30AF\u30F3\u4E88\u7B97\u306B\u4FA1\u683C\u306F\u4E0D\u8981\u3067\u3001\u91D1\u984D\u4E88\u7B97\u306B\u306F\u5B8C\u5168\u306A\u4FA1\u683C\u304C\u5FC5\u8981\u3067\u3059\u3002\u7A7A\u6B04\u306F\u305D\u306E\u7BC4\u56F2\u306E\u4E0A\u9650\u306A\u3057\u3092\u610F\u5473\u3057\u307E\u3059\u3002",
    enable: "\u4E88\u7B97\u3092\u6709\u52B9\u306B\u3059\u308B",
    unitLabel: "\u4E88\u7B97\u306E\u5358\u4F4D",
    unitHelp: "\u30C8\u30FC\u30AF\u30F3\u306F\u65E2\u5B58\u306E\u4F7F\u7528\u91CF\u5408\u8A08\u3092\u4F7F\u7528\u3057\u3001M \u5358\u4F4D\u3067\u5165\u529B\u3057\u307E\u3059\uFF081 = 1M\uFF09\u3002\u8868\u793A\u306F K / M / B \u306B\u81EA\u52D5\u3067\u30B9\u30B1\u30FC\u30EB\u3057\u307E\u3059\u3002\u91D1\u984D\u306F\u73FE\u5728\u306E\u4FA1\u683C\u8868\u3092\u4F7F\u7528\u3057\u307E\u3059\u3002\u5358\u4F4D\u306F\u3069\u3061\u3089\u304B\u4E00\u65B9\u306E\u307F\u3067\u3001\u6DF7\u5728\u3057\u307E\u305B\u3093\u3002",
    limit: {
      day: "1 \u65E5\u306E\u4E0A\u9650",
      session: "\u73FE\u5728\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u306E\u4E0A\u9650",
      task: "\u73FE\u5728\u306E\u30BF\u30B9\u30AF\u306E\u4E0A\u9650"
    },
    limitHelp: "\u5404\u7BC4\u56F2\u306F\u7A7A\u6B04\u306B\u3067\u304D\u307E\u3059\u3002\u30AC\u30FC\u30C9\u3092\u6709\u52B9\u306B\u3059\u308B\u306B\u306F\u5C11\u306A\u304F\u3068\u3082 1 \u3064\u306E\u4E0A\u9650\u304C\u5FC5\u8981\u3067\u3059\u3002\u7A7A\u6B04\u306F 0 \u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
    warnEnabled: "80% \u8B66\u544A",
    estimateEnabled: "\u6B21\u306E\u30EA\u30AF\u30A8\u30B9\u30C8\u306E\u63A8\u5B9A",
    save: "\u4FDD\u5B58",
    saving: "\u4FDD\u5B58\u4E2D\u2026",
    reset: "\u65E2\u5B9A\u5024\u306B\u623B\u3059",
    resetDone: "\u65E2\u5B9A\u5024\u306B\u623B\u3057\u307E\u3057\u305F",
    savedOk: "\u4FDD\u5B58\u3057\u307E\u3057\u305F",
    error: {
      noLimit: "\u30AC\u30FC\u30C9\u3092\u6709\u52B9\u306B\u3059\u308B\u524D\u306B\u5C11\u306A\u304F\u3068\u3082 1 \u3064\u306E\u4E88\u7B97\u4E0A\u9650\u3092\u8A2D\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044",
      invalidNumber: "\u4E88\u7B97\u4E0A\u9650\u306F 0 \u4EE5\u4E0A\u306E\u6570\u5024\u307E\u305F\u306F\u7A7A\u6B04\u3067\u3042\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059",
      invalid: "\u4E88\u7B97\u8A2D\u5B9A\u304C\u7121\u52B9\u3067\u3059",
      save: "\u4E88\u7B97\u8A2D\u5B9A\u306E\u4FDD\u5B58\u306B\u5931\u6557\u3057\u307E\u3057\u305F",
      load: "\u4E88\u7B97\u30C7\u30FC\u30BF\u306E\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F"
    },
    gate: {
      title: "\u6B21\u306E\u30B9\u30C6\u30C3\u30D7\u306F{scope}\u306E\u4E88\u7B97\u3092\u8D85\u3048\u307E\u3059",
      used: "\u4F7F\u7528\u6E08\u307F",
      limit: "\u4E0A\u9650",
      remaining: "\u6B8B\u308A",
      estimate: "\u3053\u306E\u30B9\u30C6\u30C3\u30D7\u306E\u63A8\u5B9A",
      reserved: "\u540C\u6642\u30EA\u30AF\u30A8\u30B9\u30C8\u304C {amount} \u3092\u4E88\u7D04\u6E08\u307F",
      pause: "\u30BF\u30B9\u30AF\u3092\u4E00\u6642\u505C\u6B62",
      pauseHint: "\u6B21\u306E\u30E2\u30C7\u30EB\u30EA\u30AF\u30A8\u30B9\u30C8\u3092\u505C\u6B62\u3057\u307E\u3059\u3002\u81EA\u52D5\u518D\u958B\u306F\u3057\u307E\u305B\u3093",
      downgrade: "1 \u6BB5\u968E\u4E0B\u3052\u3066\u7D9A\u884C",
      downgradeHint: "AUTO \u30BF\u30B9\u30AF\u306E\u307F\u3002{from} \u2192 {to}\u3001\u6B21\u306E\u30B9\u30C6\u30C3\u30D7\u306E\u307F",
      once: "1 \u56DE\u3060\u3051\u7D9A\u884C",
      onceHint: "\u3053\u306E\u30EA\u30AF\u30A8\u30B9\u30C8\u306E\u307F\u8A31\u53EF\u3057\u3001\u6B21\u56DE\u306E\u524D\u306B\u518D\u78BA\u8A8D\u3057\u307E\u3059",
      later: "\u9589\u3058\u3066\u5F8C\u3067\u5224\u65AD",
      resumeUnavailable: "\u3053\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u306F\u81EA\u52D5\u518D\u958B\u3067\u304D\u307E\u305B\u3093\u3002\u4E00\u6642\u505C\u6B62\u3057\u3066\u304B\u3089\u624B\u52D5\u3067\u518D\u9001\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
      actionFailed: "\u64CD\u4F5C\u306B\u5931\u6557\u3057\u307E\u3057\u305F\uFF1A{message}",
      resumedOnce: "1 \u56DE\u306E\u5B9F\u884C\u3092\u8A31\u53EF\u3057\u307E\u3057\u305F\u3002\u6B21\u306E\u30B9\u30C6\u30C3\u30D7\u306E\u524D\u306B\u4E88\u7B97\u3092\u518D\u78BA\u8A8D\u3057\u307E\u3059",
      resumedDowngrade: "\u6B21\u306E\u30B9\u30C6\u30C3\u30D7\u306F 1 \u6BB5\u968E\u4E0B\u3052\u307E\u3057\u305F\u3002\u305D\u306E\u5F8C\u306F AUTO \u304C\u63A8\u8AD6\u30EC\u30D9\u30EB\u3092\u623B\u3057\u307E\u3059",
      paused: "\u4E00\u6642\u505C\u6B62\u4E2D\u3002\u6B21\u306E\u30B9\u30C6\u30C3\u30D7\u3067\u30E2\u30C7\u30EB\u30EA\u30AF\u30A8\u30B9\u30C8\u306F\u9001\u4FE1\u3055\u308C\u307E\u305B\u3093",
      close: "\u9589\u3058\u308B"
    },
    usage: {
      title: "\u30BB\u30C3\u30B7\u30E7\u30F3\u4F7F\u7528\u91CF\u306E\u8A73\u7D30",
      total: "\u516C\u5F0F\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u30C8\u30FC\u30AF\u30F3",
      input: "\u7D2F\u8A08\u5165\u529B",
      cacheHit: "\u30AD\u30E3\u30C3\u30B7\u30E5\u30D2\u30C3\u30C8",
      billable: "\u8AB2\u91D1\u5BFE\u8C61\u5165\u529B",
      output: "\u51FA\u529B",
      compressed: "\u5727\u7E2E\u306B\u3088\u308B\u524A\u6E1B",
      context: "\u73FE\u5728\u306E\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8"
    },
    usageHelp: "\u516C\u5F0F\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u30D7\u30ED\u30B8\u30A7\u30AF\u30B7\u30E7\u30F3\u306E\u5408\u8A08\u3067\u3001\u4E0B\u90E8\u30D0\u30FC\u3068\u540C\u3058\u30C7\u30FC\u30BF\u6E90\u3067\u3059\uFF1A\u516C\u5F0F\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u30C8\u30FC\u30AF\u30F3 = \u7D2F\u8A08\u5165\u529B\uFF08\u30AD\u30E3\u30C3\u30B7\u30E5\u306A\u3057 + \u30AD\u30E3\u30C3\u30B7\u30E5\u8AAD\u307F\u53D6\u308A + \u30AD\u30E3\u30C3\u30B7\u30E5\u66F8\u304D\u8FBC\u307F\uFF09+ \u51FA\u529B\u3002",
    topbar: {
      day: "\u4ECA\u65E5\u306E\u4E88\u7B97",
      session: "\u30BB\u30C3\u30B7\u30E7\u30F3\u306E\u4E88\u7B97",
      task: "\u30BF\u30B9\u30AF\u306E\u4E88\u7B97"
    }
  },
  "live.peak": "\u30D4\u30FC\u30AF",
  "live.offpeak": "\u30AA\u30D5\u30D4\u30FC\u30AF",
  "live.periodHelp": "DeepSeek \u306F\u5317\u4EAC\u6642\u9593\u3067\u8AB2\u91D1\u3055\u308C\u307E\u3059\uFF1A\u5E73\u65E5\u306E 09:00-12:00 \u3068 14:00-18:00 \u304C\u30D4\u30FC\u30AF\uFF08= UTC 01:00-04:00 / 06:00-10:00\uFF09\u3067\u3001\u305D\u308C\u4EE5\u5916\u306F\u30AA\u30D5\u30D4\u30FC\u30AF\u3067\u3059\u3002",
  "live.toggle": "\u4F7F\u7528\u91CF\u306E\u8A73\u7D30\u3092\u5C55\u958B\u307E\u305F\u306F\u6298\u308A\u305F\u305F\u3080",
  "detour.title": "\u8FC2\u56DE\u30AC\u30FC\u30C9",
  "detour.enable": "\u8FC2\u56DE\u30AC\u30FC\u30C9\u3092\u6709\u52B9\u306B\u3059\u308B",
  "detour.status.off": "\u30AA\u30D5",
  "detour.status.ok": "\u6B63\u5E38",
  "detour.status.warn": "\u8B66\u544A",
  "detour.status.gate": "\u30D6\u30ED\u30C3\u30AF\u4E2D",
  "detour.steps": "\u3053\u306E\u30BF\u30FC\u30F3\u306E\u30B9\u30C6\u30C3\u30D7\u6570",
  "detour.idle": "\u9032\u6357\u306A\u3057",
  "detour.repeat": "\u540C\u3058\u64CD\u4F5C\u306E\u7E70\u308A\u8FD4\u3057",
  "detour.turn": "\u30BF\u30FC\u30F3",
  "detour.limitSteps": "\u30B9\u30C6\u30C3\u30D7\u4E0A\u9650",
  "detour.limitIdle": "\u9032\u6357\u306A\u3057\u306E\u4E0A\u9650",
  "detour.limitRepeat": "\u7E70\u308A\u8FD4\u3057\u4E0A\u9650",
  "detour.warn": "\u8B66\u544A",
  "detour.gate": "\u30D6\u30ED\u30C3\u30AF",
  "detour.savedOk": "\u4FDD\u5B58\u3057\u307E\u3057\u305F",
  "detour.reason.step_budget": "\u30B9\u30C6\u30C3\u30D7\u306E\u4E0A\u9650\u3092\u8D85\u904E",
  "detour.reason.no_progress": "\u9032\u6357\u306A\u3057",
  "detour.reason.repeated_action": "\u540C\u3058\u64CD\u4F5C\u306E\u7E70\u308A\u8FD4\u3057",
  "detour.gate.title": "\u8FC2\u56DE\u3092\u691C\u51FA\u3057\u307E\u3057\u305F",
  "detour.gate.steps": "\u3053\u306E\u30BF\u30FC\u30F3\u306E\u30B9\u30C6\u30C3\u30D7\u6570",
  "detour.gate.pause": "\u30BF\u30B9\u30AF\u3092\u4E00\u6642\u505C\u6B62",
  "detour.gate.once": "1 \u56DE\u3060\u3051\u7D9A\u884C",
  overviewPage: {
    usageHelp: "{label} = \u30AD\u30E3\u30C3\u30B7\u30E5\u306A\u3057\u5165\u529B {input} + \u30AD\u30E3\u30C3\u30B7\u30E5\u8AAD\u307F\u53D6\u308A {cache} + \u51FA\u529B {output} = {total}\uFF08\u516C\u5F0F\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u4F7F\u7528\u91CF\u3068\u540C\u3058\u57FA\u6E96\uFF09",
    unknownDirectory: "\u4E0D\u660E\u306A\u30C7\u30A3\u30EC\u30AF\u30C8\u30EA",
    tip: {
      tokens: "{date}\uFF1A{value}",
      call: "{date}\uFF1A{value} \u56DE\u306E\u547C\u3073\u51FA\u3057"
    },
    sessionWithLabel: "\u3053\u306E\u30BB\u30C3\u30B7\u30E7\u30F3 \xB7 {label}",
    currentSessionFallback: "\u3053\u306E\u30DA\u30FC\u30B8\u306B\u8868\u793A\u3055\u308C\u3066\u3044\u308B\u30BB\u30C3\u30B7\u30E7\u30F3",
    help: {
      sessionUsage: "\u3053\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\uFF08{name}\uFF09\u306E\u30C8\u30FC\u30AF\u30F3\u4F7F\u7528\u91CF",
      taskUsage: "\u3053\u306E\u30BF\u30B9\u30AF\u306E\u30C8\u30FC\u30AF\u30F3\u4F7F\u7528\u91CF",
      todayUsage: "\u4ECA\u65E5\u306E\u30C8\u30FC\u30AF\u30F3\u4F7F\u7528\u91CF",
      allTimeUsage: "\u5168\u671F\u9593\u306E\u30C8\u30FC\u30AF\u30F3\u4F7F\u7528\u91CF",
      cacheHitRate: "\u30AD\u30E3\u30C3\u30B7\u30E5\u8AAD\u307F\u53D6\u308A \xF7\uFF08\u30AD\u30E3\u30C3\u30B7\u30E5\u8AAD\u307F\u53D6\u308A + \u30AD\u30E3\u30C3\u30B7\u30E5\u306A\u3057\u5165\u529B\uFF09\u3002\u516C\u5F0F\u30B9\u30C6\u30FC\u30BF\u30B9\u30D0\u30FC\u306E\u5272\u5408\u3068\u4E00\u81F4\u3057\u307E\u3059\u3002",
      calls: "\u73FE\u5728\u306E\u7BC4\u56F2\uFF08{range}\uFF09\u5185\u306E\u30EA\u30AF\u30A8\u30B9\u30C8\u6570\u3002",
      input: "\u516C\u5F0F\u306E\u300C\u30AD\u30E3\u30C3\u30B7\u30E5\u306A\u3057\u5165\u529B\u300D\uFF1A\u30AD\u30E3\u30C3\u30B7\u30E5\u306B\u30D2\u30C3\u30C8\u305B\u305A\u5B9F\u969B\u306B\u9001\u4FE1\u3055\u308C\u305F\u30C8\u30FC\u30AF\u30F3\u3002",
      cacheRead: "\u516C\u5F0F\u306E\u300C\u30AD\u30E3\u30C3\u30B7\u30E5\u8AAD\u307F\u53D6\u308A\u300D\uFF1A\u30AD\u30E3\u30C3\u30B7\u30E5\u306B\u30D2\u30C3\u30C8\u3057\u305F\u5165\u529B\uFF08\u5B89\u4FA1\u3067\u3059\u304C\u3001\u30C8\u30FC\u30AF\u30F3\u4F7F\u7528\u91CF\u306B\u306F\u8A08\u4E0A\u3055\u308C\u307E\u3059\uFF09\u3002",
      output: "\u516C\u5F0F\u306E\u300C\u51FA\u529B\u300D\uFF1A\u30E2\u30C7\u30EB\u304C\u751F\u6210\u3057\u305F\u30C8\u30FC\u30AF\u30F3\u3002",
      cost: "\u8A2D\u5B9A\u306E\u4FA1\u683C\u8868\u304B\u3089\u63A8\u5B9A\u3057\u305F\u5024\u3067\u3001\u30EA\u30A2\u30EB\u30BF\u30A4\u30E0\u306E\u8ACB\u6C42\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u4FA1\u683C\u304C\u672A\u8A2D\u5B9A\u306E\u5834\u5408\u306F\u300C\u4FA1\u683C\u672A\u8A2D\u5B9A\u300D\u3068\u8868\u793A\u3057\u307E\u3059\u3002"
    },
    label: {
      allTime: "\u5168\u671F\u9593",
      cacheHitRate: "\u30AD\u30E3\u30C3\u30B7\u30E5\u30D2\u30C3\u30C8\u7387",
      calls: "\u30E2\u30C7\u30EB\u547C\u3073\u51FA\u3057",
      input: "\u30AD\u30E3\u30C3\u30B7\u30E5\u306A\u3057\u5165\u529B",
      cacheRead: "\u30AD\u30E3\u30C3\u30B7\u30E5\u8AAD\u307F\u53D6\u308A",
      output: "\u51FA\u529B",
      cost: "\u63A8\u5B9A\u30B3\u30B9\u30C8",
      dailyTokens: "\u65E5\u5225\u30C8\u30FC\u30AF\u30F3\u4F7F\u7528\u91CF",
      dailyCalls: "\u65E5\u5225\u547C\u3073\u51FA\u3057\u56DE\u6570"
    },
    callSuffix: "{value} \u56DE\u306E\u547C\u3073\u51FA\u3057",
    callsSuffix: "{value} \u56DE\u306E\u547C\u3073\u51FA\u3057",
    panel: {
      auto: "AUTO \u63A8\u8AD6",
      benefit: "\u524A\u6E1B\u306E\u63A8\u5B9A",
      trend: "\u65E5\u5225\u4F7F\u7528\u91CF",
      models: "\u30E2\u30C7\u30EB\u5272\u5408",
      projects: "\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u30E9\u30F3\u30AD\u30F3\u30B0",
      tasks: "\u30BF\u30B9\u30AF\u30E9\u30F3\u30AD\u30F3\u30B0"
    },
    days: {
      "7": "7 \u65E5",
      "30": "30 \u65E5"
    },
    aria: {
      panel: "\u6982\u8981\u30D1\u30CD\u30EB",
      days: "\u65E5\u6570",
      range: "\u7BC4\u56F2"
    },
    trend: {
      collapse: "\u6298\u308A\u305F\u305F\u3080",
      expand: "\u5C55\u958B"
    }
  },
  benefitPage: {
    scenario: {
      conservative: "\u4FDD\u5B88\u7684\uFF08\u5B9F\u6E2C\uFF09",
      neutral: "\u4E2D\u7ACB\uFF08\u5B9F\u6E2C\u30A4\u30D9\u30F3\u30C8 \xD7 \u5B9F\u6E2C\u306E\u518D\u5229\u7528\uFF09",
      optimistic: "\u697D\u89B3\u7684\u4E0A\u9650\uFF08\u30D0\u30A4\u30C8\u30D9\u30FC\u30B9\u306E\u63A8\u5B9A\u3092\u542B\u3080\uFF09"
    },
    basis: {
      conservative: "\u5B9F\u6E2C\u8A18\u9332",
      neutral: "\u5B9F\u6E2C\u8A18\u9332\u304B\u3089\u306E\u63A8\u8A08",
      optimistic: "\u63A8\u8A08\uFF08\u524D\u63D0\u6761\u4EF6\u304C\u3088\u308A\u591A\u3044\uFF09"
    },
    real: {
      title: "\u73FE\u5728\u306E\u5B9F\u6E2C\u5B9F\u7E3E",
      help: "\u3059\u3079\u3066\u306E\u5024\u306F\u3053\u306E\u30D7\u30E9\u30B0\u30A4\u30F3\u306E usage_records \u3068 tool_results \u306B\u7531\u6765\u3057\u307E\u3059\uFF1A\u6D88\u8CBB\u91CF = \u30AD\u30E3\u30C3\u30B7\u30E5\u306A\u3057\u5165\u529B + \u30AD\u30E3\u30C3\u30B7\u30E5\u8AAD\u307F\u53D6\u308A + \u51FA\u529B\u3002\n\u300C\u5B9F\u6E2C\u306E\u5727\u7E2E\u524A\u6E1B\u91CF\u300D\u306F\u3001\u5727\u7E2E\u306E\u524D\u5F8C\u304C\u3068\u3082\u306B\u516C\u5F0F\u30C8\u30FC\u30AF\u30F3\u63A8\u5B9A\u3067\u8A08\u6E2C\u3055\u308C\u3001\u304B\u3064\u5B9F\u969B\u306B\u9069\u7528\u3055\u308C\u305F\uFF08mode=on\uFF09\u30C4\u30FC\u30EB\u7D50\u679C\u306E\u5727\u7E2E\u306E\u307F\u3092\u6570\u3048\u307E\u3059\u3002",
      sessionConsumed: "\u3053\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u306E\u6D88\u8CBB\u91CF",
      sessionConsumedHelp: "\u3053\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\uFF08\u30B5\u30D6\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8\u3092\u542B\u3080\uFF09\u306E\u5B9F\u969B\u306E\u6D88\u8CBB\u91CF\uFF1A{calls} \u4EF6\u306E\u30EA\u30AF\u30A8\u30B9\u30C8\u3067 {consumed} \u30C8\u30FC\u30AF\u30F3\u3002",
      realSaved: "\u5B9F\u6E2C\u306E\u5727\u7E2E\u524A\u6E1B\u91CF",
      compressionEvents: "{count} \u4EF6\u306E\u6709\u52B9\u306A\u5727\u7E2E",
      realSavedHelp: "\u3053\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u3067\u3001\u5727\u7E2E\u306E\u524D\u5F8C\u3068\u3082\u516C\u5F0F\u30C8\u30FC\u30AF\u30F3\u63A8\u5B9A\u304C\u3042\u308B\u5B9F\u6E2C\u306E\u5727\u7E2E\u30A4\u30D9\u30F3\u30C8\u306B\u3088\u3063\u3066\u524A\u6E1B\u3055\u308C\u305F\u30C8\u30FC\u30AF\u30F3\u3002",
      input: "\u30AD\u30E3\u30C3\u30B7\u30E5\u306A\u3057\u5165\u529B",
      inputHelp: "\u5B9F\u969B\u306E API \u4F7F\u7528\u91CF\u306E\u30AD\u30E3\u30C3\u30B7\u30E5\u306A\u3057\u5165\u529B\u30C8\u30FC\u30AF\u30F3\u3002",
      cacheRead: "\u30AD\u30E3\u30C3\u30B7\u30E5\u8AAD\u307F\u53D6\u308A",
      cacheReadHelp: "\u5B9F\u969B\u306E API \u4F7F\u7528\u91CF\u306E\u30AD\u30E3\u30C3\u30B7\u30E5\u8AAD\u307F\u53D6\u308A\u30C8\u30FC\u30AF\u30F3\u3002\u3053\u308C\u306F\u8AB2\u91D1\u5BFE\u8C61\u3067\u3042\u308A\u3001\u524A\u6E1B\u91CF\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
      output: "\u30E2\u30C7\u30EB\u51FA\u529B",
      outputHelp: "\u5B9F\u969B\u306E API \u4F7F\u7528\u91CF\u306E\u51FA\u529B\u30C8\u30FC\u30AF\u30F3\u3002",
      corpusLine: "\u5168\u30B5\u30F3\u30D7\u30EB\uFF1A{calls} \u4EF6\u306E\u30EA\u30AF\u30A8\u30B9\u30C8 / {consumed} tok \u6D88\u8CBB\u3002\u5B9F\u6E2C\u306E\u524A\u6E1B\u91CF {saved} tok\uFF08{events} \u4EF6\u306E\u30A4\u30D9\u30F3\u30C8\uFF09\u3002\n\u3055\u3089\u306B\u3001\u30D0\u30A4\u30C8\u6570\u306E\u307F\u306E\u65E7\u5F62\u5F0F\u306E\u5727\u7E2E {bytesEvents} \u4EF6\uFF08{bytes} B\uFF09\u306F\u5B9F\u6E2C\u5024\u306B\u542B\u307E\u308C\u307E\u305B\u3093\u3002"
    },
    table: {
      scenario: "\u30B7\u30CA\u30EA\u30AA",
      basis: "\u6839\u62E0",
      savedPerM: "\u6D88\u8CBB 100 \u4E07\u3042\u305F\u308A\u306E\u524A\u6E1B\u91CF",
      ratio: "\u524A\u6E1B\u7387",
      cost: "\u63A8\u5B9A\u524A\u6E1B\u30B3\u30B9\u30C8"
    },
    money: "CNY {value}",
    perMillion: {
      title: "100 \u4E07\u30C8\u30FC\u30AF\u30F3\u3042\u305F\u308A\u306E\u63A8\u5B9A\u524A\u6E1B\u91CF",
      help: "100 \u4E07\u30C8\u30FC\u30AF\u30F3\u306E\u6D88\u8CBB\u3092\u57FA\u6E96\u306B\u30013 \u3064\u306E\u30B7\u30CA\u30EA\u30AA\u3067\u30C8\u30FC\u30AF\u30F3\u3068\u30B3\u30B9\u30C8\u306E\u524A\u6E1B\u91CF\u3092\u63A8\u8A08\u3057\u307E\u3059\uFF08\u30B3\u30B9\u30C8\u306F\u30AD\u30E3\u30C3\u30B7\u30E5\u8AAD\u307F\u53D6\u308A\u5358\u4FA1 100 \u4E07\u30C8\u30FC\u30AF\u30F3\u3042\u305F\u308A 0.5 CNY \u3067\u8A55\u4FA1\u3002\u63A8\u5B9A\u5024\u3067\u3042\u308A\u8ACB\u6C42\u984D\u3067\u306F\u3042\u308A\u307E\u305B\u3093\uFF09\u3002",
      same: "\u3053\u306E\u30B5\u30F3\u30D7\u30EB\u3067\u306F 3 \u3064\u306E\u30B7\u30CA\u30EA\u30AA\u306F\u3059\u3079\u3066\u540C\u3058\u3067\u3059\uFF1A\u30C7\u30FC\u30BF\u30D9\u30FC\u30B9\u306B\u306F\u524D\u5F8C\u3068\u3082\u516C\u5F0F\u30C8\u30FC\u30AF\u30F3\u63A8\u5B9A\u304C\u3042\u308B\u30A4\u30D9\u30F3\u30C8\u3057\u304B\u306A\u304F\u3001\u30D0\u30A4\u30C8\u6570\u306E\u307F\u306E\u65E7\u5F62\u5F0F\u306E\u5727\u7E2E\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
      factor: "\u63DB\u7B97\u4FC2\u6570\uFF1A\u5B9F\u6E2C {ratio} \u30C8\u30FC\u30AF\u30F3/\u30D0\u30A4\u30C8\uFF08\u516C\u5F0F\u63A8\u5B9A\u4ED8\u304D\u306E\u5B9F\u6E2C\u5727\u7E2E\u30A4\u30D9\u30F3\u30C8 {events} \u4EF6\u304B\u3089\uFF09\u3002"
    },
    projects: {
      title: "\u30B3\u30B9\u30C8\u3068\u524A\u6E1B\u91CF\u306E\u63A8\u8A08\uFF08\u4E2D\u7ACB\u30B7\u30CA\u30EA\u30AA\uFF09",
      help: "\u30D9\u30FC\u30B9\u30E9\u30A4\u30F3\u4F7F\u7528\u91CF\u306F\u30ED\u30FC\u30AB\u30EB\u306E\u5B9F\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u30B5\u30F3\u30D7\u30EB\u3092\u512A\u5148\u3057\u3001\u5927\u898F\u6A21\u306A SaaS \u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u306F\u5B9F\u30B5\u30F3\u30D7\u30EB\u304C\u306A\u3044\u305F\u3081\u7BC4\u56F2\u63A8\u8A08\u3092\u4F7F\u7528\u3057\u307E\u3059\u3002\u524A\u6E1B\u984D\u306F\u30AD\u30E3\u30C3\u30B7\u30E5\u8AAD\u307F\u53D6\u308A\u5358\u4FA1 100 \u4E07\u30C8\u30FC\u30AF\u30F3\u3042\u305F\u308A 0.5 CNY \u3067\u8A55\u4FA1\u3057\u307E\u3059\u3002",
      colScale: "\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u898F\u6A21",
      colBefore: "ControlX \u306A\u3057",
      colAfter: "ControlX \u3042\u308A",
      colNeutral: "\u524A\u6E1B\u91CF\uFF08\u4E2D\u7ACB\uFF09",
      colOptimistic: "\u524A\u6E1B\u91CF\uFF08\u697D\u89B3\u7684\u4E0A\u9650\uFF09",
      basisReal: "\u5B9F\u6E2C\u30B5\u30F3\u30D7\u30EB",
      basisExtrapolated: "\u63A8\u8A08",
      typical: "\uFF08\u6A19\u6E96 {value}\uFF09",
      costSub: "\uFF08CNY {value}\uFF09",
      sources: "\u51FA\u5178\uFF1A",
      sourceSeparator: "\u3001"
    }
  },
  apiError: {
    INVALID_PARAM: "\u30D1\u30E9\u30E1\u30FC\u30BF\u30FC\u304C\u7121\u52B9\u3067\u3059",
    PAYLOAD_TOO_LARGE: "\u30EA\u30AF\u30A8\u30B9\u30C8\u30DC\u30C7\u30A3\u304C\u5927\u304D\u3059\u304E\u307E\u3059",
    INVALID_JSON: "\u30EA\u30AF\u30A8\u30B9\u30C8\u30DC\u30C7\u30A3\u304C\u6709\u52B9\u306A JSON \u3067\u306F\u3042\u308A\u307E\u305B\u3093",
    INVALID_BODY: "\u30EA\u30AF\u30A8\u30B9\u30C8\u30DC\u30C7\u30A3\u304C\u7121\u52B9\u3067\u3059",
    MISSING_PARAM: "\u5FC5\u9808\u30D1\u30E9\u30E1\u30FC\u30BF\u30FC\u304C\u3042\u308A\u307E\u305B\u3093",
    CACHE_UNAVAILABLE: "\u30C4\u30FC\u30EB\u30AD\u30E3\u30C3\u30B7\u30E5\u30B5\u30FC\u30D3\u30B9\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093",
    CONTEXT_UNAVAILABLE: "\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u5206\u6790\u30B5\u30FC\u30D3\u30B9\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093",
    TASK_SERVICE_UNAVAILABLE: "\u30BF\u30B9\u30AF\u30B5\u30FC\u30D3\u30B9\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093",
    PROJECT_SERVICE_UNAVAILABLE: "\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u30B5\u30FC\u30D3\u30B9\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093",
    INVALID_URL: "\u30EA\u30AF\u30A8\u30B9\u30C8 URL \u304C\u7121\u52B9\u3067\u3059",
    AUTO_UNAVAILABLE: "AUTO \u30B5\u30FC\u30D3\u30B9\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093",
    NOT_FOUND: "\u898B\u3064\u304B\u308A\u307E\u305B\u3093",
    BUDGET_UNAVAILABLE: "\u4E88\u7B97\u30B5\u30FC\u30D3\u30B9\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093",
    DETOUR_UNAVAILABLE: "\u8FC2\u56DE\u30AC\u30FC\u30C9\u30B5\u30FC\u30D3\u30B9\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093",
    METHOD_NOT_ALLOWED: "\u3053\u306E\u30E1\u30BD\u30C3\u30C9\u306F\u8A31\u53EF\u3055\u308C\u3066\u3044\u307E\u305B\u3093",
    INVALID_RANGE: "\u7BC4\u56F2\u304C\u7121\u52B9\u3067\u3059",
    BUDGET_NO_LIMIT: "\u4E88\u7B97\u4E0A\u9650\u304C\u8A2D\u5B9A\u3055\u308C\u3066\u3044\u307E\u305B\u3093",
    BUDGET_SAVE_FAILED: "\u4E88\u7B97\u8A2D\u5B9A\u306E\u4FDD\u5B58\u306B\u5931\u6557\u3057\u307E\u3057\u305F",
    DETOUR_SAVE_FAILED: "\u8FC2\u56DE\u30AC\u30FC\u30C9\u8A2D\u5B9A\u306E\u4FDD\u5B58\u306B\u5931\u6557\u3057\u307E\u3057\u305F",
    DOWNGRADE_UNAVAILABLE: "\u30C0\u30A6\u30F3\u30B0\u30EC\u30FC\u30C9\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093",
    GATE_NOT_FOUND: "\u3053\u306E\u30AC\u30FC\u30C9\u306F\u3059\u3067\u306B\u6709\u52B9\u3067\u306F\u3042\u308A\u307E\u305B\u3093",
    INVALID_ACTION: "\u30B5\u30DD\u30FC\u30C8\u3055\u308C\u3066\u3044\u306A\u3044\u64CD\u4F5C\u3067\u3059",
    INVALID_BUDGET: "\u4E88\u7B97\u8A2D\u5B9A\u304C\u7121\u52B9\u3067\u3059",
    INVALID_DETOUR: "\u8FC2\u56DE\u30AC\u30FC\u30C9\u8A2D\u5B9A\u304C\u7121\u52B9\u3067\u3059",
    RESOLVE_FAILED: "\u30AC\u30FC\u30C9\u306E\u89E3\u6C7A\u306B\u5931\u6557\u3057\u307E\u3057\u305F",
    RESUME_FAILED: "\u518D\u958B\u306B\u5931\u6557\u3057\u307E\u3057\u305F",
    RESUME_UNAVAILABLE: "\u518D\u958B\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093",
    FORBIDDEN: "\u30A2\u30AF\u30BB\u30B9\u304C\u7981\u6B62\u3055\u308C\u3066\u3044\u307E\u3059",
    INTERNAL: "\u30D7\u30E9\u30B0\u30A4\u30F3\u5185\u90E8\u30A8\u30E9\u30FC",
    HTTP_ERROR: "\u30EA\u30AF\u30A8\u30B9\u30C8\u306B\u5931\u6557\u3057\u307E\u3057\u305F\uFF08HTTP {status}\uFF09",
    NETWORK: "\u30CD\u30C3\u30C8\u30EF\u30FC\u30AF\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093\u3002\u30ED\u30FC\u30AB\u30EB\u30B5\u30FC\u30D3\u30B9\u304C\u5B9F\u884C\u4E2D\u304B\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044",
    BAD_RESPONSE: "\u30B5\u30FC\u30D3\u30B9\u304B\u3089\u7121\u52B9\u306A\u5FDC\u7B54\u304C\u8FD4\u3055\u308C\u307E\u3057\u305F"
  }
};

// locale/es.json
var es_default = {
  panel: {
    label: "ControlX",
    title: "ControlX \xB7 Motor de optimizaci\xF3n de recursos de IA",
    help: "ControlX supervisa el uso de tokens, elige autom\xE1ticamente el esfuerzo de razonamiento (AUTO), comprime y reutiliza la salida de herramientas y analiza costos y desperdicio. Todos los datos permanecen en local.",
    localStatus: "Local"
  },
  tabs: {
    label: "Pesta\xF1as",
    overview: "Resumen",
    calls: "Llamadas",
    tasks: "Tareas",
    report: "An\xE1lisis de costos",
    settings: "Configuraci\xF3n",
    cache: "Cach\xE9 de herramientas",
    context: "An\xE1lisis de contexto",
    budget: "Presupuesto"
  },
  common: {
    all: "Todos",
    allTasks: "Todas las tareas",
    analysisOnly: "Solo lectura",
    callsShort: "llamadas",
    cancel: "Cancelar",
    delete: "Eliminar",
    edit: "Editar",
    exportCsv: "Exportar CSV",
    help: "Ayuda",
    loading: "Cargando\u2026",
    next: "Siguiente",
    noPrice: "Precio no configurado",
    prev: "Anterior",
    refresh: "Actualizar",
    retry: "Reintentar",
    rows: "filas",
    save: "Guardar",
    saved: "Guardado",
    saving: "Guardando\u2026",
    sessions: "sesiones",
    unknown: "Desconocido",
    untitled: "Tarea sin t\xEDtulo"
  },
  error: {
    generic: "La solicitud fall\xF3; vuelve a intentarlo",
    network: "Red no disponible; comprueba que el servicio local est\xE9 en ejecuci\xF3n"
  },
  footer: {
    poweredBy: "Desarrollado por ZHIRAI",
    copyright: "\xA9 2026 ZHIRAI Technology"
  },
  chart: {
    empty: "A\xFAn no hay datos",
    trend: "Gr\xE1fico de tendencia de tokens",
    calls: "Gr\xE1fico de llamadas diarias",
    share: "Gr\xE1fico de distribuci\xF3n"
  },
  overview: {
    rangeLabel: "Intervalo",
    range: {
      today: "Hoy",
      session: "Sesi\xF3n",
      task: "Tarea",
      all: "Todos"
    },
    cards: {
      todayTokens: "Tokens de hoy",
      sessionTokens: "Tokens de la sesi\xF3n",
      taskTokens: "Tokens de la tarea",
      cacheHitRate: "Tasa de aciertos de cach\xE9",
      missInput: "Entrada sin cach\xE9",
      output: "Tokens de salida",
      calls: "Llamadas",
      cost: "Costo estimado",
      findings: "Hallazgos",
      allTime: "Tokens hist\xF3ricos"
    },
    help: {
      todayTokens: "Total de tokens desde la medianoche local (suma de los cuatro grupos).",
      sessionTokens: "Total de tokens de la sesi\xF3n activa; si no se proporciona un id de sesi\xF3n, usa la sesi\xF3n m\xE1s reciente.",
      taskTokens: "Total de tokens del \xFAltimo turno (tarea autom\xE1tica).",
      cacheHitRate: "Tasa de aciertos de cach\xE9 = tokens de lectura de cach\xE9 \xF7 (lectura de cach\xE9 + entrada sin cach\xE9).",
      missInput: "Tokens de entrada sin cach\xE9: la parte reci\xE9n enviada que no acert\xF3 en la cach\xE9 de prompts.",
      output: "Total de tokens de salida del modelo; los tokens de razonamiento se contabilizan por separado.",
      calls: "N\xFAmero de llamadas al modelo en el intervalo (registros finales deduplicados por turno/paso).",
      cost: "Estimado localmente a partir de la tabla de precios; no es una factura real. Si no hay precio configurado, muestra \xABPrecio no configurado\xBB en lugar de 0.",
      findings: "Hallazgos producidos por las tareas del intervalo (lectura repetida, compilaci\xF3n repetida, inflaci\xF3n de pasos, anomal\xEDa de costo, \u2026).",
      trend: "Agregados diarios: l\xEDnea = tokens totales, barras = llamadas. Cambia entre 7 y 30 d\xEDas.",
      rankModels: "Porcentaje de tokens por modelo (los 5 principales).",
      rankProjects: "Ranking de tokens por proyecto.",
      rankTasks: "Ranking de tokens por tarea; haz clic en una tarea para abrir su informe de costos.",
      allTime: "Tokens totales de todo el historial, incluidas las sesiones importadas desde la cach\xE9 de proyecci\xF3n."
    },
    trend: {
      title: "Tendencia",
      tokens: "Tendencia de tokens",
      calls: "Llamadas diarias"
    },
    rank: {
      models: "Distribuci\xF3n por modelo",
      projects: "Ranking de proyectos",
      tasks: "Ranking de tareas"
    },
    days: {
      "7": "7 d\xEDas",
      "30": "30 d\xEDas"
    },
    empty: "A\xFAn no hay llamadas; realiza una llamada al modelo y los datos aparecer\xE1n aqu\xED",
    emptyRank: "A\xFAn no hay datos de ranking",
    importedSessions: "Se importaron {n} sesiones hist\xF3ricas",
    auto: {
      title: "Razonamiento AUTO",
      help: "Comparaci\xF3n de tokens, costos y tasa de \xE9xito entre AUTO y el modo manual, adem\xE1s de la distribuci\xF3n de niveles de esfuerzo decididos por AUTO. Muestra un estado vac\xEDo hasta que los endpoints del host est\xE9n listos."
    }
  },
  calls: {
    filter: {
      range: "Intervalo de tiempo",
      model: "Modelo",
      task: "Tarea",
      flaggedOnly: "Solo marcadas"
    },
    range: {
      "7": "\xDAltimos 7 d\xEDas",
      "30": "\xDAltimos 30 d\xEDas",
      all: "Todos",
      today: "Hoy"
    },
    table: {
      time: "Hora",
      model: "Modelo",
      task: "Tarea",
      missInput: "Fallo de cach\xE9",
      cacheRead: "Lectura de cach\xE9",
      cacheWrite: "Escritura de cach\xE9",
      output: "Salida",
      total: "Total",
      cost: "Costo",
      duration: "Duraci\xF3n",
      flag: "Marca"
    },
    flagged: "Marcada",
    normal: "Correcto",
    empty: "A\xFAn no hay llamadas registradas; aparecer\xE1n despu\xE9s de la pr\xF3xima llamada al modelo"
  },
  tasks: {
    filter: {
      type: "Tipo de tarea",
      status: "Estado"
    },
    table: {
      name: "Tarea",
      project: "Proyecto",
      type: "Tipo",
      status: "Estado",
      calls: "Llamadas",
      missInput: "Fallo de cach\xE9",
      cacheRead: "Lectura de cach\xE9",
      cacheWrite: "Escritura de cach\xE9",
      output: "Salida",
      total: "Total",
      cost: "Costo",
      findings: "Hallazgos",
      started: "Inicio",
      select: "Seleccionar"
    },
    empty: "A\xFAn no hay tareas; un turno de conversaci\xF3n crea una autom\xE1ticamente",
    help: {
      subview: "Tareas y Proyectos son dos subvistas dentro de la misma pesta\xF1a: las tareas se crean por turno y los proyectos se agrupan por directorio de trabajo. Cambiar de subvista nunca cambia las siete pesta\xF1as principales.",
      create: "Crea una tarea manualmente: el nombre es obligatorio, el tipo determina la l\xEDnea base con la que se compara y la sesi\xF3n usa por defecto la \xFAltima activa.",
      merge: "Al fusionar, las tareas seleccionadas se convierten en una; las estad\xEDsticas de llamadas y costos tambi\xE9n se combinan. Solo se pueden fusionar tareas de la misma sesi\xF3n."
    },
    subview: {
      tasks: "Tareas",
      projects: "Proyectos"
    },
    newTask: "Nueva tarea",
    newTaskTitle: "Nueva tarea",
    newTaskName: "Nombre de la tarea",
    newTaskType: "Tipo de tarea",
    newTaskSession: "Sesi\xF3n",
    newTaskCreate: "Crear",
    created: "Tarea creada",
    merge: "Fusionar",
    mergeTitle: "Fusionar tareas",
    mergeName: "Nombre fusionado",
    mergeConfirm: "Fusionar",
    mergeSelected: "Tareas seleccionadas",
    mergeHint: "Selecciona dos o m\xE1s tareas de la misma sesi\xF3n para fusionarlas",
    merged: "Fusionadas",
    exportReport: "Exportar informe",
    selectOneForExport: "Selecciona exactamente una tarea antes de exportar",
    nameEmpty: "El nombre es obligatorio",
    openDetail: "Abrir detalle de la tarea",
    subviewLabel: "Subvista",
    helpList: "Las tareas se crean por turno. El tipo y el estado se pueden editar directamente en la tabla; haz clic en cualquier fila para abrir el panel de detalle y selecciona tareas para fusionarlas o exportar un informe."
  },
  status: {
    pending: "Pendiente",
    running: "En ejecuci\xF3n",
    completed: "Completada",
    paused: "En pausa",
    failed: "Fallida"
  },
  type: {
    "simple-edit": "Edici\xF3n simple",
    "normal-dev": "Desarrollo normal",
    "complex-dev": "Desarrollo complejo",
    troubleshoot: "Soluci\xF3n de problemas",
    "project-analysis": "An\xE1lisis de proyecto"
  },
  finding: {
    repeated_read: "Lectura repetida de archivos",
    repeated_tool: "Llamada repetida a una herramienta",
    repeated_build: "Compilaci\xF3n repetida",
    repeated_test: "Ejecuci\xF3n repetida de pruebas",
    repeated_deploy: "Despliegue repetido",
    confirmation_rounds: "Posibles rondas de confirmaci\xF3n adicionales",
    repeated_plan: "Posible planificaci\xF3n repetida",
    repeated_summary: "Posible resumen repetido",
    step_inflation: "Cantidad de pasos superior a la l\xEDnea base",
    cache_hit_drop: "La tasa de aciertos de cach\xE9 descendi\xF3",
    task_cost_anomaly: "Anomal\xEDa de costo de la tarea"
  },
  severity: {
    info: "Informaci\xF3n",
    warn: "Aviso",
    high: "Alto"
  },
  report: {
    taskLabel: "Tarea",
    pickTask: "Selecciona una tarea",
    empty: "Selecciona una tarea arriba para ver su informe de costos",
    notFound: "Esta tarea no tiene datos de costos",
    metrics: {
      calls: "Llamadas",
      tokens: "Tokens totales",
      cost: "Costo estimado",
      duration: "Duraci\xF3n",
      steps: "Pasos del modelo",
      toolCalls: "Llamadas a herramientas"
    },
    percentile: {
      calls: "Percentil de llamadas",
      tokens: "Percentil de tokens"
    },
    help: {
      percentile: "Percentil frente a la l\xEDnea base del mismo tipo de tarea (0\u2013100; cuanto mayor, m\xE1s costosa). Queda vac\xEDo si hay muy pocas muestras.",
      baseline: "Mediana y p80 de las tareas completadas con el mismo proyecto y tipo de tarea. No se extraen conclusiones con menos de 5 muestras.",
      findings: "Resultados de an\xE1lisis de solo lectura: lecturas repetidas, compilaciones o pruebas repetidas, inflaci\xF3n de pasos, ca\xEDda de cach\xE9, anomal\xEDa de costo, etc. Cada comprobaci\xF3n se puede desactivar en Configuraci\xF3n.",
      topCalls: "Las llamadas al modelo m\xE1s costosas de esta tarea, con el motivo (entrada grande, bajo acierto de cach\xE9, salida grande o reintento).",
      suggestions: "Solo sugerencias; nunca se ejecutan autom\xE1ticamente. La fase 1 no realiza ninguna intervenci\xF3n."
    },
    baseline: {
      metric: "M\xE9trica",
      median: "Mediana",
      p80: "p80",
      samples: "Muestras"
    },
    baselineInsufficient: "No hay muestras suficientes para sacar una conclusi\xF3n sobre la l\xEDnea base",
    baselineInsufficientShort: "Muy pocas muestras",
    interference: "Interferencia concurrente",
    findings: "Hallazgos",
    noFindings: "Sin hallazgos",
    topCalls: {
      turn: "Turno/paso",
      reason: "Motivo"
    },
    noCalls: "Sin llamadas",
    suggestions: "Sugerencias",
    noSuggestions: "Sin sugerencias",
    baselineTitle: "L\xEDnea base",
    topCallsTitle: "Llamadas m\xE1s costosas",
    auto: {
      title: "AUTO frente a manual",
      help: "Tokens de entrada, salida, razonamiento y lectura de cach\xE9, costo, tasa de \xE9xito de las tareas y promedio de tokens por tarea, divididos seg\xFAn si la llamada se ejecut\xF3 en modo AUTO o manual. El costo requiere la tabla de precios de la p\xE1gina Configuraci\xF3n; sin precio, muestra \xABPrecio no configurado\xBB.",
      historyTitle: "Decisiones AUTO recientes",
      historyHelp: "Las \xFAltimas 20 decisiones AUTO: sesi\xF3n, turno/paso, acci\xF3n, cambio de esfuerzo, etapa, motivos y si se aplic\xF3. En modo de solo monitoreo, \xABAplicado\xBB se muestra como \xABSolo registrado\xBB.",
      globalHint: "No hay ninguna tarea seleccionada: abajo se muestra la comparaci\xF3n global de AUTO"
    }
  },
  settings: {
    savedState: "Estado de guardado",
    notChanged: "Sin cambios",
    export: "Exportar CSV",
    reset: "Restablecer valores predeterminados",
    resetConfirm: "\xBFRestablecer todos los ajustes a sus valores predeterminados?",
    section: {
      capture: "Captura",
      analytics: "An\xE1lisis",
      thresholds: "Umbrales",
      prices: "Precios",
      data: "Datos",
      compression: "Cach\xE9 de salida de herramientas",
      context: "An\xE1lisis de contexto",
      auto: "Razonamiento AUTO"
    },
    help: {
      capture: "El interruptor de captura controla si se registra el uso. El modo de solo observaci\xF3n mantiene el an\xE1lisis sin intervenir. El l\xEDmite de evidencia restringe cu\xE1nto texto pueden conservar los hallazgos.",
      analytics: "Cada an\xE1lisis se puede desactivar individualmente; al desactivarlo, deja de generarse ese tipo de hallazgo.",
      thresholds: "Umbrales num\xE9ricos que usan las comprobaciones; los cambios surten efecto de inmediato.",
      prices: "Configura los precios de los cuatro grupos para cada proveedor y modelo. La unidad es la unidad de facturaci\xF3n (por defecto, 1 000 000 de tokens). Los costos son estimaciones locales, no facturas reales.",
      data: "La importaci\xF3n de la cach\xE9 de proyecci\xF3n es de solo lectura y nunca modifica las sesiones. La exportaci\xF3n CSV incluye BOM UTF-8 y protecci\xF3n contra inyecci\xF3n de f\xF3rmulas.",
      compression: "Comprime los resultados largos de herramientas y los sustituye por un resumen para ahorrar tokens de contexto. Las sustituciones se escriben en el registro de la sesi\xF3n (visibles en el historial), mientras que el original completo permanece en un blob local y se puede restaurar en cualquier momento. El modo de observaci\xF3n registra y almacena sin sustituir lo que ve el modelo. La fase 2 usa por defecto el modo de observaci\xF3n.",
      context: "Solo detecta, nunca reescribe. Analiza contenido duplicado en el contexto actual y estima ahorros frente al riesgo para la cach\xE9 KV; por defecto, simulaci\xF3n. Los umbrales y el factor de riesgo gu\xEDan las decisiones sobre candidatos y riesgos; si no hay precio configurado, la proporci\xF3n de lectura de cach\xE9 estima el costo del riesgo.",
      auto: "AUTO clasifica la dificultad de la tarea solo a partir de eventos locales y nunca llama a un modelo para ello. Elegir un nivel manualmente sale de AUTO. El esfuerzo inicial solo puede ser OFF/LOW y la escalada es de un nivel a la vez; los fallos del entorno (rutas, permisos, dependencias, red) nunca escalan. El modo de solo monitoreo registra las decisiones sin cambiar el nivel."
    },
    enabled: "Capturar uso",
    observeOnly: "Solo observaci\xF3n",
    alertOnly: "Solo alertas",
    evidenceTextLimit: "L\xEDmite de texto de evidencia",
    analytics: {
      repeatedRead: "Lectura repetida de archivos",
      repeatedTool: "Llamada repetida a una herramienta",
      repeatedBuild: "Compilaci\xF3n repetida",
      repeatedTest: "Ejecuci\xF3n repetida de pruebas",
      repeatedDeploy: "Despliegue repetido",
      confirmationRounds: "Rondas de confirmaci\xF3n",
      repeatedPlan: "Planificaci\xF3n repetida",
      repeatedSummary: "Resumen repetido",
      stepInflation: "Inflaci\xF3n de pasos",
      cacheHitDrop: "Ca\xEDda de aciertos de cach\xE9",
      taskCostAnomaly: "Anomal\xEDa de costo de la tarea"
    },
    thresholds: {
      repeatedReadCount: "Cantidad de lecturas repetidas",
      repeatedToolCount: "Cantidad de llamadas repetidas a herramientas",
      repeatedCommandCount: "Cantidad de comandos repetidos",
      confirmationMaxChars: "M\xE1x. caracteres de confirmaci\xF3n",
      confirmationRounds: "Rondas de confirmaci\xF3n",
      repeatedTextCount: "Cantidad de textos repetidos",
      inflationFactor: "Factor de inflaci\xF3n",
      simpleEditCallCap: "L\xEDmite de llamadas para edici\xF3n simple",
      normalDevCallCap: "L\xEDmite de llamadas para desarrollo normal",
      cacheDropFactor: "Factor de ca\xEDda de cach\xE9",
      costAnomalyFactor: "Factor de anomal\xEDa de costo",
      minBaselineSamples: "M\xEDn. de muestras de l\xEDnea base"
    },
    auto: {
      on: "Activado",
      off: "Desactivado",
      monitorBadge: "Solo monitoreo",
      enabled: "Activar razonamiento AUTO",
      includeSubagents: "Incluir sesiones de subagentes",
      monitorOnly: "Solo monitoreo (registrar, no aplicar)",
      resetOnNewTurn: "Volver a clasificar en cada nueva tarea",
      initial: "Esfuerzo inicial",
      initialHelp: "Por tipo de tarea, define el esfuerzo inicial de AUTO. Solo se permiten OFF/LOW: una tarea nunca comienza en HIGH/MAX. El l\xEDmite inicial se aplica a todos los tipos.",
      maxInitial: "L\xEDmite de esfuerzo inicial",
      reasoningFailuresToEscalate: "Fallos de razonamiento para escalar",
      filesForComplex: "Archivos para una tarea compleja",
      maxStepsWithoutProgress: "M\xE1x. pasos sin progreso",
      maxEscalationsPerTask: "M\xE1x. escaladas por tarea"
    },
    price: {
      provider: "Proveedor",
      model: "Modelo",
      input: "Precio de entrada sin cach\xE9",
      cacheRead: "Precio de lectura de cach\xE9",
      cacheWrite: "Precio de escritura de cach\xE9",
      output: "Precio de salida",
      currency: "Moneda",
      unitTokens: "Tokens por unidad",
      effectiveAt: "Vigente desde",
      actions: "Acciones",
      add: "A\xF1adir precio",
      invalid: "El proveedor y el modelo son obligatorios"
    },
    pricesEmpty: "A\xFAn no hay precios; a\xF1ade uno para estimar los costos",
    import: {
      button: "Importar cach\xE9 de proyecci\xF3n",
      idle: "No importado",
      result: "Importaci\xF3n finalizada"
    },
    compression: {
      mode: "Modo",
      blobs: "Blobs",
      usage: "Uso",
      missing: "Faltantes",
      statsIdle: "Cargando estado del almacenamiento\u2026",
      minBytes: "M\xEDn. bytes",
      selectiveBytes: "Umbral del resumen selectivo",
      smartBytes: "Umbral de compresi\xF3n inteligente",
      maxCacheMB: "L\xEDmite de cach\xE9 (MB)",
      ttlDays: "D\xEDas de retenci\xF3n",
      type: {
        text: "Texto sin formato",
        "build-log": "Registro de compilaci\xF3n",
        "test-output": "Salida de pruebas",
        json: "JSON",
        xml: "XML",
        "file-list": "Lista de archivos",
        "zip-list": "ZIP y otros textos"
      },
      verify: "Verificar",
      clear: "Vaciar cach\xE9",
      verifyMissing: "faltante",
      verifyOrphan: "hu\xE9rfano",
      verifyMismatch: "hash no coincide",
      clearConfirm: "\xBFVaciar toda la cach\xE9 de salida de herramientas? Esta acci\xF3n no se puede deshacer.",
      cleared: "Cach\xE9 vaciada",
      storageIdle: "Sin comprobar"
    },
    context: {
      mode: "Modo",
      modeNote: "Solo detecta, nunca reescribe",
      minOccurrences: "M\xEDn. apariciones",
      minSurfaceNodes: "M\xEDn. nodos superficiales",
      maxCandidates: "M\xE1x. candidatos",
      riskFactor: "Factor de riesgo",
      assumedCacheReadRatio: "Proporci\xF3n supuesta de lectura de cach\xE9"
    }
  },
  cache: {
    cards: {
      entries: "Resultados en cach\xE9",
      original: "Tama\xF1o original",
      compressed: "Tama\xF1o comprimido",
      saved: "Ahorro estimado"
    },
    help: {
      entries: "N\xFAmero de salidas sin procesar de herramientas registradas (las llamadas repetidas cuentan por separado; los aciertos de deduplicaci\xF3n se cuentan aparte).",
      original: "Suma de los bytes originales de cada salida de herramienta almacenada en cach\xE9.",
      compressed: "Suma de los bytes comprimidos escritos realmente en disco.",
      saved: "Ahorro estimado = tama\xF1o original \u2212 tama\xF1o comprimido (bytes y porcentaje). Estima el uso de disco, no el ahorro en facturaci\xF3n.",
      table: "Salidas de herramientas en cach\xE9, de la m\xE1s reciente a la m\xE1s antigua. Haz clic en una fila para leer el texto original. \xABNo recuperable\xBB significa que el archivo blob se depur\xF3 o falta.",
      viewer: "El panel lee el blob original local en bloques de 8 KB, con paginaci\xF3n anterior/siguiente. Es de solo lectura y nunca modifica las sesiones ni el contenido de la cach\xE9."
    },
    dedupe: "Aciertos de deduplicaci\xF3n",
    missingWarn: "Blobs faltantes",
    filter: {
      tool: "Herramienta",
      toolPlaceholder: "Filtrar por nombre de herramienta",
      recoverable: "Recuperable",
      all: "Todos",
      recoverableOnly: "Recuperable",
      notRecoverable: "No recuperable"
    },
    table: {
      tool: "Herramienta",
      original: "Original",
      compressed: "Comprimido",
      compression: "Compresi\xF3n",
      mode: "Modo",
      session: "Sesi\xF3n",
      time: "Hora",
      recoverable: "Recuperable"
    },
    mode: {
      off: "Desactivado",
      observe: "Observar",
      on: "Autocomprimir"
    },
    recoverable: {
      yes: "Recuperable",
      no: "No recuperable"
    },
    empty: "A\xFAn no hay salidas de herramientas en cach\xE9; una salida grande se registra autom\xE1ticamente",
    openViewer: "Abrir original",
    viewer: {
      title: "Origen de la salida de la herramienta",
      blobId: "ID del blob",
      hash: "Hash",
      size: "Tama\xF1o",
      type: "Tipo",
      tool: "Herramienta",
      session: "Sesi\xF3n",
      time: "Hora",
      summary: "Resumen",
      summaryEmpty: "(El resumen aparece cuando se carga el contenido)",
      notRecoverable: "El blob original falta o fue eliminado, por lo que no se puede mostrar.",
      emptyContent: "Este segmento no tiene contenido para mostrar.",
      range: "Intervalo",
      total: "Total",
      prev: "Anterior",
      next: "Siguiente",
      close: "Cerrar"
    }
  },
  context: {
    sessionLabel: "Sesi\xF3n",
    sessionDefault: "\xDAltima sesi\xF3n activa",
    refreshAnalysis: "Actualizar an\xE1lisis",
    mode: {
      off: "Desactivado",
      "dry-run": "Solo detectar (simulaci\xF3n)"
    },
    readOnly: "Solo lectura",
    protected: "Protegido",
    cards: {
      nodes: "Nodos superficiales",
      tokens: "Tokens estimados",
      candidates: "Candidatos",
      savings: "Ahorro potencial",
      riskyHint: "riesgoso"
    },
    help: {
      page: "Solo detecta, nunca reescribe. Esta p\xE1gina analiza contenido duplicado y el riesgo para la cach\xE9 KV en el contexto actual y usa la simulaci\xF3n por defecto. Reescribir el contexto rompe el prefijo en cach\xE9, lo que suele costar m\xE1s que los tokens ahorrados, por lo que la fase 3 no incluye reescritura autom\xE1tica. \xABRegistrar sugerencias de simulaci\xF3n\xBB solo guarda candidatos en registros locales y nunca modifica la sesi\xF3n.",
      nodes: "Nodos superficiales = n\xFAmero de mensajes o segmentos en el contexto de esta solicitud (sistema / desarrollador / usuario / asistente / herramienta).",
      tokens: "Tokens de contexto estimados a partir del recuento de caracteres; no es una cifra oficial de facturaci\xF3n.",
      candidates: "Elementos de contenido duplicado que se pueden eliminar; un contentHash debe alcanzar el umbral m\xEDnimo de apariciones para contarse.",
      savings: "Tokens estimados que se ahorrar\xEDan si se eliminaran todos los candidatos; no se descuenta el costo adicional de una cach\xE9 KV invalidada.",
      composition: "Distribuci\xF3n del contexto por rol y por origen. Los or\xEDgenes protegidos (sistema / usuario / dsh-mnemon \u2026) nunca pueden convertirse en candidatos de eliminaci\xF3n.",
      candidateTable: "Haz clic en una fila de candidato para ver d\xF3nde aparece (turno / paso / secuencia / tokens). La etiqueta de riesgo muestra seguro, riesgoso o desconocido, adem\xE1s del motivo.",
      history: "Historial de sugerencias de simulaci\xF3n registradas. Solo registros locales; nunca se reescribe nada."
    },
    section: {
      composition: "Composici\xF3n del contexto",
      candidates: "Candidatos duplicados",
      history: "Historial de optimizaci\xF3n"
    },
    roleBar: "Por rol",
    sources: "Por origen",
    role: {
      system: "Sistema",
      developer: "Desarrollador",
      user: "Usuario",
      assistant: "Asistente",
      tool: "Herramienta"
    },
    kind: {
      "tool-result": "Resultado de herramienta",
      "file-content": "Contenido de archivo"
    },
    table: {
      kind: "Tipo",
      subject: "Objeto",
      occurrences: "Apariciones",
      removable: "Eliminable",
      risk: "Riesgo de cach\xE9",
      advice: "Recomendaci\xF3n"
    },
    risk: {
      safe: "Seguro",
      risky: "Riesgoso",
      unknown: "Desconocido"
    },
    advice: {
      recommend: "Recomendado",
      avoid: "No recomendado"
    },
    occ: {
      title: "Apariciones",
      riskLine: "Motivo del riesgo",
      seq: "seq",
      turn: "Turno",
      step: "Paso",
      role: "Rol",
      source: "Origen",
      tokens: "tokens",
      bytes: "Bytes",
      costLine: "Ahorro / costo adicional"
    },
    totalRows: "Total",
    recordDryRun: "Registrar sugerencias de simulaci\xF3n",
    recordedNote: "Se registraron {n} sugerencias",
    emptySession: "Esta sesi\xF3n a\xFAn no tiene contexto analizable; env\xEDa un turno y actualiza",
    emptyCandidates: "No se encontraron duplicados eliminables",
    emptyHistory: "A\xFAn no hay registros de simulaci\xF3n; usa el bot\xF3n de arriba para registrar uno",
    emptyComposition: "A\xFAn no hay datos de composici\xF3n",
    verified: "verificado",
    history: {
      time: "Hora",
      type: "Tipo",
      original: "Original",
      optimized: "Optimizado",
      savings: "Ahorro estimado",
      cacheImpact: "Impacto en la cach\xE9",
      status: "Estado"
    }
  },
  taskdetail: {
    title: "Detalle de la tarea",
    help: "Este panel resume las m\xE9tricas de la tarea, los nueve campos del resumen, la agregaci\xF3n de escrituras y comandos, los hallazgos y el detalle de las llamadas. \xABGenerado autom\xE1ticamente (local)\xBB significa que el texto procede de un borrador local; al guardarlo se convierte en una versi\xF3n editada. Las exportaciones solo leen datos locales.",
    openReport: "An\xE1lisis de costos",
    close: "Cerrar",
    notFound: "No se encontr\xF3 la tarea o no tiene datos de detalle",
    name: "Nombre de la tarea",
    metrics: {
      calls: "Llamadas",
      total: "Tokens totales",
      cost: "Costo estimado",
      duration: "Duraci\xF3n"
    },
    buckets: {
      missInput: "Entrada sin cach\xE9",
      cacheRead: "Lectura de cach\xE9",
      cacheWrite: "Escritura de cach\xE9",
      output: "Salida"
    },
    summary: "Resumen de la tarea",
    summaryHelp: "Los nueve campos del resumen registran el objetivo, el resultado y los pr\xF3ximos pasos de la tarea. Permanecen en la base de datos local y se pueden exportar como JSON, Markdown o CSV; no se escribe nada en el registro de la sesi\xF3n ni en mnemon.",
    autoDraft: "Generado autom\xE1ticamente (local)",
    edited: "Editado",
    unsaved: "Sin guardar",
    savedState: "Guardado",
    saved: "Resumen guardado",
    saveSummary: "Guardar resumen",
    writes: {
      tool: "Herramienta",
      target: "Destino",
      command: "Comando",
      count: "Cantidad"
    },
    helpWrites: "Agrega los archivos escritos y los comandos ejecutados por esta tarea, agrupados por herramienta y destino, para revisar el alcance real de los cambios.",
    toolCalls: "llamadas a herramientas",
    emptyWrites: "A\xFAn no hay cambios de archivos ni comandos",
    findings: "Hallazgos",
    helpFindings: "Resultados de an\xE1lisis de solo lectura para esta tarea (lecturas repetidas, compilaciones repetidas, inflaci\xF3n de pasos, anomal\xEDas de costo\u2026).",
    emptyFindings: "Sin hallazgos",
    calls: "Llamadas (primeras 50)",
    helpCalls: "Enumera las llamadas al modelo de esta tarea por hora, hasta 50 filas. Usa la pesta\xF1a Llamadas filtrada por tarea para ver la lista completa.",
    emptyCalls: "Sin llamadas",
    export: "Exportar",
    writesTitle: "Escrituras / comandos"
  },
  summary: {
    task: {
      objective: "Objetivo",
      completed: "Trabajo completado",
      decisions: "Decisiones clave",
      files: "Archivos modificados",
      apiChanges: "Cambios en la API",
      tests: "Resultados de pruebas",
      pending: "Pendientes",
      nextSteps: "Pr\xF3ximos pasos",
      tokenStats: "Uso de tokens"
    }
  },
  projects: {
    title: "Proyectos",
    help: {
      list: "Los proyectos agrupan sesiones y tareas por directorio de trabajo. El estado del resumen indica si existe una versi\xF3n guardada; las sugerencias de borrador se generan localmente."
    },
    empty: "A\xFAn no hay proyectos; aparecen despu\xE9s de la primera conversaci\xF3n",
    open: "Abrir resumen del proyecto",
    table: {
      project: "Ruta del proyecto",
      sessions: "Sesiones",
      tasks: "Tareas",
      calls: "Llamadas",
      tokens: "Tokens",
      cost: "Costo",
      lastActivity: "\xDAltima actividad",
      summary: "Resumen"
    },
    summary: {
      saved: "Guardado",
      draft: "Borrador",
      none: "Sin resumen"
    },
    editor: {
      title: "Resumen del proyecto",
      help: "Las ocho secciones del resumen del proyecto se guardan localmente para registrar el estado y las restricciones del proyecto. Los borradores se generan localmente; al guardar una versi\xF3n editada se crea una nueva versi\xF3n con el n\xFAmero incrementado y se sustituye el borrador anterior. No se escribe nada en mnemon ni en el registro de la sesi\xF3n.",
      close: "Cerrar",
      save: "Guardar resumen",
      savedNote: "Guardado",
      draftHint: "Estas son sugerencias de borrador generadas localmente; guarda para crear una versi\xF3n",
      draftSuggestions: "Sugerencias de borrador",
      applyDraft: "Aplicar todos los borradores",
      helpDraft: "Las sugerencias de borrador son texto de referencia local; al aplicarlas se completan las secciones, pero todav\xEDa hay que guardar."
    },
    section: {
      overview: "Resumen",
      architecture: "Arquitectura",
      database: "Base de datos",
      apis: "API clave",
      completed: "M\xF3dulos completados",
      status: "Estado actual",
      pending: "Pendientes",
      constraints: "Restricciones del usuario"
    }
  },
  auto: {
    help: "Razonamiento AUTO: clasifica cada tarea a partir de se\xF1ales locales y comienza en OFF/LOW; solo los fallos de razonamiento escalan un nivel (OFF \u2192 LOW \u2192 HIGH \u2192 MAX), mientras que los fallos del entorno (rutas, permisos, dependencias, red) nunca escalan. Solo reglas locales, sin llamadas adicionales al modelo; elegir un nivel manualmente sale de AUTO.",
    chipTitle: "Estado de AUTO: el nivel de razonamiento sigue la dificultad de la tarea; elegir un nivel manualmente sale de AUTO",
    mode: {
      auto: "AUTO",
      manual: "Manual",
      off: "Desactivado",
      unknown: "Desconocido"
    },
    effort: {
      off: "Desactivado",
      low: "Bajo",
      high: "Alto",
      max: "M\xE1ximo"
    },
    effortShort: {
      off: "Desactivado",
      low: "Bajo",
      high: "Alto",
      max: "M\xE1ximo"
    },
    menu: {
      aria: "Abrir el men\xFA de razonamiento AUTO",
      title: "Razonamiento AUTO",
      groupAuto: "Autom\xE1tico",
      auto: "AUTO",
      autoHint: "Elige un nivel por tarea; escala solo por fallos de razonamiento",
      manual: "Nivel manual",
      decision: "\xDAltima decisi\xF3n",
      stage: "etapa",
      noDecision: "A\xFAn no hay decisiones",
      unavailable: "El servicio AUTO no est\xE1 listo (endpoints del host desactivados)",
      working: "Procesando\u2026"
    },
    manualFallback: "Se sali\xF3 de AUTO, pero la entrada oficial de niveles no est\xE1 disponible; confirma el nivel en el selector de modelo.",
    manualFailed: "No se pudo salir de AUTO y la entrada oficial de niveles no est\xE1 disponible; comprueba el estado del servicio.",
    estimated: "Est.",
    kpi: {
      saved: "Ahorrado",
      extra: "Extra",
      savedVsManual: "Ahorro frente a manual",
      extraVsManual: "Exceso frente a manual",
      autoManual: "AUTO / manual",
      savedHint: "Manual \u2212 AUTO; si es positivo, AUTO ahorra",
      savedHelp: "Diferencia del promedio de tokens por tarea (manual \u2212 AUTO); si es positiva, AUTO ahorra.",
      noBaseline: "Sin l\xEDnea base"
    },
    unavailable: "Los datos de AUTO no est\xE1n listos: los endpoints /auto/* del host a\xFAn no est\xE1n habilitados.",
    action: {
      classify: "Clasificar",
      escalate: "Escalar",
      hold: "Mantener",
      reset: "Restablecer",
      "manual-exit": "Salida manual",
      skip: "Omitir"
    },
    compare: {
      title: "AUTO frente a manual",
      metric: "M\xE9trica",
      tasks: "Tareas",
      calls: "Llamadas",
      inputTokens: "Entrada sin cach\xE9",
      cacheReadTokens: "Lectura de cach\xE9",
      outputTokens: "Salida",
      reasoningTokens: "Tokens de razonamiento",
      reasoningNote: "Tokens de razonamiento: usa el valor de la API cuando est\xE9 disponible; de lo contrario, est\xEDmalos a partir de los bloques de contenido de razonamiento y m\xE1rcalos como estimados.",
      estimatedSuffix: "(est.)",
      estimatedTitle: "Valor estimado: la API no devolvi\xF3 tokens de razonamiento, por lo que se estima a partir de los bloques de contenido de razonamiento (no es un valor de la API).",
      groupUsage: "Uso",
      groupEfficiency: "Eficiencia",
      totalHelp: "Comparaci\xF3n de tokens totales entre AUTO y manual. La columna AUTO lleva la etiqueta \xABEst.\xBB cuando incluye tokens de razonamiento estimados.",
      callsHelp: "N\xFAmero de llamadas. Una tarea AUTO puede abarcar varias llamadas, por lo que difiere del n\xFAmero de tareas.",
      successHint: "Completadas \xF7 turnos totales",
      tableTitle: "M\xE9tricas",
      totalTokens: "Tokens totales",
      cost: "Costo estimado",
      successRate: "Tasa de \xE9xito de las tareas",
      avgTokensPerTask: "Prom. de tokens / tarea",
      effortDistribution: "Distribuci\xF3n de esfuerzo",
      noEffort: "A\xFAn no hay datos de esfuerzo",
      estimates: "Incluye estimaciones",
      decisionsUnit: "decisiones",
      escalationsUnit: "escaladas"
    },
    history: {
      empty: "A\xFAn no hay decisiones AUTO",
      time: "Hora",
      session: "Sesi\xF3n",
      task: "Tarea",
      action: "Acci\xF3n",
      effort: "Esfuerzo",
      stage: "Etapa",
      reason: "Motivo",
      applied: "Aplicado",
      appliedYes: "Aplicado",
      appliedNo: "Solo registrado"
    }
  },
  "live.today": "Hoy",
  "live.session": "Sesi\xF3n",
  "live.saved": "Ahorrado (est.)",
  "live.savedCost": "Costo ahorrado",
  "live.priceUnset": "Precio no configurado",
  "live.loadReference": "Cargar precios de referencia",
  "live.referenceNone": "No hay un precio de referencia coincidente; config\xFAralo manualmente en Configuraci\xF3n",
  "live.hide": "Ocultar franja en vivo",
  "live.hint": "Abrir el panel del gestor de tokens",
  "live.loading": "\u2026",
  "live.calls": "Llamadas",
  "live.sessionTokens": "Sesi\xF3n",
  "live.context": "Contexto",
  "live.ofWindow": "de la ventana",
  "live.compressMarker": "L\xEDnea de compresi\xF3n (solo indicativa): este plugin nunca compacta el historial",
  "live.show": "Mostrar franja de uso",
  "auto.labelTagTitle": "AUTO est\xE1 eligiendo el esfuerzo de razonamiento",
  brand: {
    zhName: "\u667A\u63A7\u5F15\u64CE",
    enName: "ControlX",
    tagline: "Motor de optimizaci\xF3n de recursos de IA",
    slogan: "Haz que la IA trabaje de forma m\xE1s inteligente, no m\xE1s intensa."
  },
  "overview.scopeNote": "El alcance se aplica a la fila derivada; los totales acumulados siguen visibles",
  "overview.trend.expand": "Expandir",
  "overview.trend.collapse": "Contraer",
  "auto.inline.title": "AUTO: elige el esfuerzo de razonamiento seg\xFAn la dificultad de la tarea (OFF/LOW/HIGH/MAX manual sigue disponible en el men\xFA)",
  "live.savedShort": "Ahorrado",
  "live.balance": "Saldo",
  "live.metric.input": "Entrada",
  "live.metric.compressed": "Ahorrado",
  "live.metric.cacheHit": "Cach\xE9",
  "live.metric.billable": "Facturado",
  "live.metric.context": "Contexto",
  "live.noData": "sin datos",
  "live.zero": "0",
  "live.hint.input": "Tokens de entrada totales de todas las solicitudes reales de esta sesi\xF3n (incluidos los subagentes), seg\xFAn el uso del proveedor.",
  "live.hint.compressed": "Tokens eliminados por la compresi\xF3n de resultados de herramientas que se aplic\xF3 realmente a las solicitudes al modelo (estimador oficial).",
  "live.hint.cacheHit": "Tokens de entrada con acierto de cach\xE9 notificados por el proveedor (cache_read_input_tokens); muestra \xABsin datos\xBB si no est\xE1n disponibles.",
  "live.hint.billable": "Tokens de entrada a precio completo = entrada sin cach\xE9 + escritura de cach\xE9; las lecturas de cach\xE9 se facturan por separado a una tarifa menor.",
  "live.hint.context": "Tokens de contexto que enviar\xE1 la pr\xF3xima solicitud, calculados localmente con el estimador oficial tokenMeter.",
  "benefit.unavailable": "Estimaci\xF3n de beneficios no disponible (servicio de estad\xEDsticas no listo)",
  budget: {
    title: "Presupuesto",
    help: "Define un l\xEDmite de tokens o de costo. ControlX comprueba antes de la pr\xF3xima solicitud al modelo y pausa el paso en el control para que elijas. El costo se estima localmente a partir de la tabla de precios; no es una factura del proveedor.",
    status: {
      off: "Desactivado",
      unset: "Sin l\xEDmite",
      ok: "Correcto",
      warn: "Advertencia",
      gate: "Control de presupuesto",
      unavailable: "No disponible"
    },
    scope: {
      day: "hoy",
      session: "esta sesi\xF3n",
      task: "esta tarea"
    },
    unit: {
      tokens: "Tokens (M)",
      money: "Dinero"
    },
    todayLimit: "Presupuesto de hoy",
    todayUsed: "Usado hoy",
    todayRemaining: "Restante hoy",
    nextEstimate: "Estimaci\xF3n de la pr\xF3xima solicitud",
    nextEstimateHelp: "La entrada usa el contexto actual o el \xFAltimo uso; la salida usa el historial p50\u2013p80 del mismo modelo y tipo de tarea. Con menos de 3 muestras v\xE1lidas se muestra \u2014. No se llama a ning\xFAn modelo externo.",
    progress: "Uso del presupuesto",
    progressHelp: "Hoy se reinicia a la medianoche local; esta sesi\xF3n incluye a los subagentes; la tarea conserva su atribuci\xF3n despu\xE9s de una pausa y reanudaci\xF3n por presupuesto. Se aplica cualquier alcance que llegue a su l\xEDmite.",
    unlimited: "Ilimitado",
    unavailable: "No disponible",
    line80: "Aviso al 80 %",
    line100: "Control al 100 %",
    used: "Usado",
    remaining: "Restante",
    estimate: {
      input: "Entrada",
      output: "Salida",
      range: "Pr\xF3xima solicitud",
      samples: "Muestras",
      source: "Origen",
      estimated: "Estimaci\xF3n",
      unavailable: "Estimaci\xF3n no disponible",
      reason: {
        insufficient_samples: "Menos de 3 muestras v\xE1lidas",
        no_model: "A\xFAn no se ha registrado ninguna solicitud al modelo",
        no_input: "A\xFAn no hay datos de contexto",
        price_unavailable: "La tabla de precios est\xE1 incompleta",
        no_session: "A\xFAn no hay sesi\xF3n",
        samples_unavailable: "Historial no disponible",
        disabled: "La estimaci\xF3n est\xE1 desactivada"
      }
    },
    source: {
      same_model_same_task: "Mismo modelo \xB7 mismo tipo de tarea",
      same_model_fallback: "Mismo modelo \xB7 otras tareas"
    },
    estimatedNotice: "Estimaci\xF3n local, no es una factura del proveedor",
    priceIncomplete: "El presupuesto monetario no est\xE1 disponible: la tabla de precios est\xE1 incompleta. Completa los precios o cambia a un presupuesto de tokens.",
    lastError: "La comprobaci\xF3n del presupuesto fall\xF3; la tarea original contin\xFAa. La protecci\xF3n del presupuesto no est\xE1 disponible temporalmente.",
    events: "Eventos de presupuesto",
    eventsHelp: "Se guardan solo en local, con un m\xE1ximo de 1000 filas recientes. Se registran avisos, controles, decisiones y cambios de configuraci\xF3n.",
    eventsEmpty: "A\xFAn no hay eventos de presupuesto",
    eventsHeader: {
      time: "Hora",
      event: "Evento",
      detail: "Acci\xF3n"
    },
    event: {
      warn: "Aviso al 80 %",
      gate: "Control en espera",
      pause: "Tarea en pausa",
      downgrade: "Continuar un nivel abajo",
      continue_once: "Continuar una vez",
      over_limit: "L\xEDmite superado realmente",
      budget_changed: "Presupuesto modificado",
      check_error: "Error en la comprobaci\xF3n del presupuesto"
    },
    settings: "Configuraci\xF3n del presupuesto",
    settingsHelp: "El control est\xE1 desactivado por defecto; al desactivarlo, se restaura de inmediato el comportamiento de la 1.4.0. Los presupuestos de tokens no necesitan precios; los monetarios requieren precios completos. Si se deja vac\xEDo, ese alcance es ilimitado.",
    enable: "Activar presupuesto",
    unitLabel: "Unidad del presupuesto",
    unitHelp: "Los tokens usan los totales de uso existentes, ingresados en M (1 = 1 M); la visualizaci\xF3n escala autom\xE1ticamente entre K, M y B. El dinero usa la tabla de precios actual. Elige una unidad; nunca se mezclan.",
    limit: {
      day: "L\xEDmite diario",
      session: "L\xEDmite de la sesi\xF3n actual",
      task: "L\xEDmite de la tarea actual"
    },
    limitHelp: "Cada alcance puede quedar vac\xEDo. Para activar el control se necesita al menos un l\xEDmite; dejar vac\xEDo no equivale a cero.",
    warnEnabled: "Aviso al 80 %",
    estimateEnabled: "Estimaci\xF3n de la pr\xF3xima solicitud",
    save: "Guardar",
    saving: "Guardando\u2026",
    reset: "Restablecer valores predeterminados",
    resetDone: "Valores predeterminados restablecidos",
    savedOk: "Guardado",
    error: {
      noLimit: "Define al menos un l\xEDmite de presupuesto antes de activar el control",
      invalidNumber: "Un l\xEDmite de presupuesto debe ser un n\xFAmero mayor o igual que 0, o quedar vac\xEDo",
      invalid: "Configuraci\xF3n del presupuesto no v\xE1lida",
      save: "No se pudo guardar la configuraci\xF3n del presupuesto",
      load: "No se pudieron cargar los datos del presupuesto"
    },
    gate: {
      title: "El pr\xF3ximo paso superar\xEDa el presupuesto de {scope}",
      used: "Usado",
      limit: "L\xEDmite",
      remaining: "Restante",
      estimate: "Este paso estima",
      reserved: "Solicitudes concurrentes reservaron {amount}",
      pause: "Pausar tarea",
      pauseHint: "Detiene la pr\xF3xima solicitud al modelo; no se reanuda autom\xE1ticamente",
      downgrade: "Continuar un nivel abajo",
      downgradeHint: "Solo tareas AUTO; {from} \u2192 {to}, solo en el pr\xF3ximo paso",
      once: "Continuar una vez",
      onceHint: "Permitir solo esta solicitud; volver a comprobar antes de la siguiente",
      later: "Cerrar y decidir m\xE1s tarde",
      resumeUnavailable: "Esta sesi\xF3n no se puede reanudar autom\xE1ticamente: pausa y vuelve a enviar manualmente.",
      actionFailed: "La acci\xF3n fall\xF3: {message}",
      resumedOnce: "Permitido una vez; el presupuesto se comprobar\xE1 de nuevo antes del pr\xF3ximo paso",
      resumedDowngrade: "Se baj\xF3 un nivel para el pr\xF3ximo paso; despu\xE9s, AUTO restaura su esfuerzo",
      paused: "En pausa; no se enviar\xE1 ninguna solicitud al modelo para el pr\xF3ximo paso",
      close: "Cerrar"
    },
    usage: {
      title: "Detalle de uso de la sesi\xF3n",
      total: "Tokens oficiales de la sesi\xF3n",
      input: "Entrada acumulada",
      cacheHit: "Acierto de cach\xE9",
      billable: "Entrada facturable",
      output: "Salida",
      compressed: "Ahorro por compresi\xF3n",
      context: "Contexto actual"
    },
    usageHelp: "Totales oficiales de la proyecci\xF3n de la sesi\xF3n, la misma fuente que la barra inferior: tokens oficiales de la sesi\xF3n = entrada acumulada (sin cach\xE9 + lectura de cach\xE9 + escritura de cach\xE9) + salida.",
    topbar: {
      day: "Presupuesto de hoy",
      session: "Presupuesto de la sesi\xF3n",
      task: "Presupuesto de la tarea"
    }
  },
  "live.peak": "Pico",
  "live.offpeak": "Fuera de pico",
  "live.periodHelp": "DeepSeek factura las horas pico seg\xFAn la hora de Pek\xEDn: de 09:00 a 12:00 y de 14:00 a 18:00 los d\xEDas laborables (equivalente a UTC 01:00-04:00 / 06:00-10:00); el resto es fuera de pico.",
  "live.toggle": "Expandir o contraer los detalles de uso",
  "detour.title": "Control de desv\xEDos",
  "detour.enable": "Activar control de desv\xEDos",
  "detour.status.off": "Desactivado",
  "detour.status.ok": "Normal",
  "detour.status.warn": "Advertencia",
  "detour.status.gate": "Bloqueado",
  "detour.steps": "Pasos en este turno",
  "detour.idle": "Sin progreso",
  "detour.repeat": "Acci\xF3n repetida",
  "detour.turn": "Turno",
  "detour.limitSteps": "L\xEDmite de pasos",
  "detour.limitIdle": "L\xEDmite sin progreso",
  "detour.limitRepeat": "L\xEDmite de repeticiones",
  "detour.warn": "Aviso",
  "detour.gate": "Bloquear",
  "detour.savedOk": "Guardado",
  "detour.reason.step_budget": "Presupuesto de pasos superado",
  "detour.reason.no_progress": "Sin progreso",
  "detour.reason.repeated_action": "Acci\xF3n repetida",
  "detour.gate.title": "Se detect\xF3 un desv\xEDo",
  "detour.gate.steps": "Pasos en este turno",
  "detour.gate.pause": "Pausar tarea",
  "detour.gate.once": "Continuar una vez",
  overviewPage: {
    usageHelp: "{label} = entrada sin cach\xE9 {input} + lectura de cach\xE9 {cache} + salida {output} = {total} (misma base que el uso oficial de la sesi\xF3n)",
    unknownDirectory: "Directorio desconocido",
    tip: {
      tokens: "{date}: {value}",
      call: "{date}: {value} llamadas"
    },
    sessionWithLabel: "Esta sesi\xF3n \xB7 {label}",
    currentSessionFallback: "la sesi\xF3n mostrada en esta p\xE1gina",
    help: {
      sessionUsage: "Uso de tokens de esta sesi\xF3n ({name})",
      taskUsage: "Uso de tokens de esta tarea",
      todayUsage: "Uso de tokens de hoy",
      allTimeUsage: "Uso de tokens de todo el historial",
      cacheHitRate: "Lectura de cach\xE9 \xF7 (lectura de cach\xE9 + entrada sin cach\xE9); coincide con el porcentaje de la franja de estado oficial.",
      calls: "N\xFAmero de solicitudes en el alcance actual ({range}).",
      input: "\xABEntrada sin cach\xE9\xBB oficial: tokens enviados realmente sin acertar en la cach\xE9.",
      cacheRead: "\xABLectura de cach\xE9\xBB oficial: entrada que acert\xF3 en la cach\xE9 (econ\xF3mica, pero cuenta para el uso de tokens).",
      output: "\xABSalida\xBB oficial: tokens generados por el modelo.",
      cost: "Estimado a partir de la tabla de precios de Configuraci\xF3n; no es una factura en tiempo real. Si no hay precio configurado, muestra \xABPrecio no configurado\xBB."
    },
    label: {
      allTime: "Todo el historial",
      cacheHitRate: "Tasa de aciertos de cach\xE9",
      calls: "Llamadas al modelo",
      input: "Entrada sin cach\xE9",
      cacheRead: "Lectura de cach\xE9",
      output: "Salida",
      cost: "Costo estimado",
      dailyTokens: "Uso diario de tokens",
      dailyCalls: "Llamadas diarias"
    },
    callSuffix: "{value} llamadas",
    callsSuffix: "{value} llamadas",
    panel: {
      auto: "Razonamiento AUTO",
      benefit: "Estimaci\xF3n de ahorro",
      trend: "Uso diario",
      models: "Distribuci\xF3n por modelo",
      projects: "Ranking de proyectos",
      tasks: "Ranking de tareas"
    },
    days: {
      "7": "7 d\xEDas",
      "30": "30 d\xEDas"
    },
    aria: {
      panel: "Paneles de resumen",
      days: "D\xEDas",
      range: "Alcance"
    },
    trend: {
      collapse: "Contraer",
      expand: "Expandir"
    }
  },
  benefitPage: {
    scenario: {
      conservative: "Conservador (medido)",
      neutral: "Neutral (eventos medidos \xD7 reutilizaci\xF3n medida)",
      optimistic: "Techo optimista (incluye estimaciones basadas en bytes)"
    },
    basis: {
      conservative: "Registro medido",
      neutral: "Proyecci\xF3n a partir de registros medidos",
      optimistic: "Proyecci\xF3n (m\xE1s supuestos)"
    },
    real: {
      title: "Rendimiento medido actual",
      help: "Todos los valores proceden de usage_records y tool_results de este plugin: consumido = entrada sin cach\xE9 + lectura de cach\xE9 + salida.\n\xABAhorro medido por compresi\xF3n\xBB solo cuenta la compresi\xF3n de resultados de herramientas con estimaciones oficiales de tokens antes y despu\xE9s que realmente surti\xF3 efecto (mode=on).",
      sessionConsumed: "Consumido en esta sesi\xF3n",
      sessionConsumedHelp: "Consumo real de esta sesi\xF3n (incluidos los subagentes): {consumed} tokens en {calls} solicitudes.",
      realSaved: "Ahorro medido por compresi\xF3n",
      compressionEvents: "{count} compresiones efectivas",
      realSavedHelp: "Tokens ahorrados por los eventos de compresi\xF3n medidos en esta sesi\xF3n en los que tanto el antes como el despu\xE9s ten\xEDan estimaciones oficiales de tokens.",
      input: "Entrada sin cach\xE9",
      inputHelp: "Tokens de entrada sin cach\xE9 del uso real de la API.",
      cacheRead: "Lectura de cach\xE9",
      cacheReadHelp: "Tokens de lectura de cach\xE9 del uso real de la API; se facturan, no son ahorros.",
      output: "Salida del modelo",
      outputHelp: "Tokens de salida del uso real de la API.",
      corpusLine: "Corpus completo: {calls} solicitudes / {consumed} tok consumidos; ahorro medido {saved} tok ({events} eventos);\nm\xE1s {bytesEvents} compresiones heredadas solo por bytes ({bytes} B), no incluidas en el valor medido."
    },
    table: {
      scenario: "Escenario",
      basis: "Base",
      savedPerM: "Ahorro por cada 1 M consumido",
      ratio: "Tasa de ahorro",
      cost: "Costo ahorrado estimado"
    },
    money: "CNY {value}",
    perMillion: {
      title: "Ahorro estimado por cada 1 M de tokens",
      help: "Basado en 1 000 000 de tokens consumidos, proyecta el ahorro en tokens y costo bajo tres escenarios (costo valorado a la tarifa de lectura de cach\xE9 de CNY 0,5 por mill\xF3n de tokens; es una estimaci\xF3n, no una factura).",
      same: "Los tres escenarios son id\xE9nticos para esta muestra: la base de datos solo contiene eventos con estimaciones oficiales de tokens antes y despu\xE9s; no hay compresiones heredadas basadas solo en bytes.",
      factor: "Factor de conversi\xF3n: {ratio} tokens/byte medidos (a partir de {events} eventos de compresi\xF3n medidos con estimaciones oficiales)."
    },
    projects: {
      title: "Costo y ahorro proyectados (escenario neutral)",
      help: "El uso de referencia prefiere muestras reales de proyectos locales; los proyectos SaaS grandes no tienen muestra real y usan una proyecci\xF3n por rangos. El ahorro se valora a la tarifa de lectura de cach\xE9 de CNY 0,5 por mill\xF3n de tokens.",
      colScale: "Escala del proyecto",
      colBefore: "Sin ControlX",
      colAfter: "Con ControlX",
      colNeutral: "Ahorro (neutral)",
      colOptimistic: "Ahorro (techo optimista)",
      basisReal: "Muestra medida",
      basisExtrapolated: "Proyecci\xF3n",
      typical: "(t\xEDpico {value})",
      costSub: "(CNY {value})",
      sources: "Fuentes: ",
      sourceSeparator: "; "
    }
  },
  apiError: {
    INVALID_PARAM: "Par\xE1metro no v\xE1lido",
    PAYLOAD_TOO_LARGE: "El cuerpo de la solicitud es demasiado grande",
    INVALID_JSON: "El cuerpo de la solicitud no es JSON v\xE1lido",
    INVALID_BODY: "Cuerpo de solicitud no v\xE1lido",
    MISSING_PARAM: "Falta un par\xE1metro obligatorio",
    CACHE_UNAVAILABLE: "El servicio de cach\xE9 de herramientas no est\xE1 disponible",
    CONTEXT_UNAVAILABLE: "El servicio de an\xE1lisis de contexto no est\xE1 disponible",
    TASK_SERVICE_UNAVAILABLE: "El servicio de tareas no est\xE1 disponible",
    PROJECT_SERVICE_UNAVAILABLE: "El servicio de proyectos no est\xE1 disponible",
    INVALID_URL: "URL de solicitud no v\xE1lida",
    AUTO_UNAVAILABLE: "El servicio AUTO no est\xE1 disponible",
    NOT_FOUND: "No encontrado",
    BUDGET_UNAVAILABLE: "El servicio de presupuesto no est\xE1 disponible",
    DETOUR_UNAVAILABLE: "El servicio de control de desv\xEDos no est\xE1 disponible",
    METHOD_NOT_ALLOWED: "M\xE9todo no permitido",
    INVALID_RANGE: "Intervalo no v\xE1lido",
    BUDGET_NO_LIMIT: "No se ha definido ning\xFAn l\xEDmite de presupuesto",
    BUDGET_SAVE_FAILED: "No se pudo guardar la configuraci\xF3n del presupuesto",
    DETOUR_SAVE_FAILED: "No se pudo guardar la configuraci\xF3n del control de desv\xEDos",
    DOWNGRADE_UNAVAILABLE: "No se puede bajar de nivel",
    GATE_NOT_FOUND: "Este control ya no est\xE1 activo",
    INVALID_ACTION: "Acci\xF3n no compatible",
    INVALID_BUDGET: "Configuraci\xF3n del presupuesto no v\xE1lida",
    INVALID_DETOUR: "Configuraci\xF3n del control de desv\xEDos no v\xE1lida",
    RESOLVE_FAILED: "No se pudo resolver el control",
    RESUME_FAILED: "No se pudo reanudar",
    RESUME_UNAVAILABLE: "No se puede reanudar",
    FORBIDDEN: "Prohibido",
    INTERNAL: "Error interno del plugin",
    HTTP_ERROR: "La solicitud fall\xF3 (HTTP {status})",
    NETWORK: "Red no disponible \u2014 comprueba que el servicio local est\xE9 en ejecuci\xF3n",
    BAD_RESPONSE: "Respuesta no v\xE1lida del servicio"
  }
};

// locale/fr.json
var fr_default = {
  panel: {
    label: "ControlX",
    title: "ControlX \xB7 Moteur d\u2019optimisation des ressources IA",
    help: "ControlX surveille la consommation de jetons, choisit automatiquement l\u2019effort de raisonnement (AUTO), compresse et r\xE9utilise les sorties d\u2019outils, et analyse les co\xFBts et le gaspillage. Toutes les donn\xE9es restent locales.",
    localStatus: "Local"
  },
  tabs: {
    label: "Onglets",
    overview: "Vue d\u2019ensemble",
    calls: "Appels",
    tasks: "T\xE2ches",
    report: "Analyse des co\xFBts",
    settings: "Param\xE8tres",
    cache: "Cache d\u2019outils",
    context: "Analyse du contexte",
    budget: "Budget"
  },
  common: {
    all: "Tous",
    allTasks: "Toutes les t\xE2ches",
    analysisOnly: "Lecture seule",
    callsShort: "appels",
    cancel: "Annuler",
    delete: "Supprimer",
    edit: "Modifier",
    exportCsv: "Exporter CSV",
    help: "Aide",
    loading: "Chargement\u2026",
    next: "Suivant",
    noPrice: "Prix non configur\xE9",
    prev: "Pr\xE9c\xE9dent",
    refresh: "Actualiser",
    retry: "R\xE9essayer",
    rows: "lignes",
    save: "Enregistrer",
    saved: "Enregistr\xE9",
    saving: "Enregistrement\u2026",
    sessions: "sessions",
    unknown: "Inconnu",
    untitled: "T\xE2che sans titre"
  },
  error: {
    generic: "\xC9chec de la requ\xEAte, veuillez r\xE9essayer",
    network: "R\xE9seau indisponible ; v\xE9rifiez que le service local est en cours d\u2019ex\xE9cution"
  },
  footer: {
    poweredBy: "Propuls\xE9 par ZHIRAI",
    copyright: "\xA9 2026 ZHIRAI Technology"
  },
  chart: {
    empty: "Aucune donn\xE9e pour le moment",
    trend: "Graphique d\u2019\xE9volution des jetons",
    calls: "Graphique des appels quotidiens",
    share: "Graphique de r\xE9partition"
  },
  overview: {
    rangeLabel: "P\xE9riode",
    range: {
      today: "Aujourd\u2019hui",
      session: "Session",
      task: "T\xE2che",
      all: "Tout"
    },
    cards: {
      todayTokens: "Jetons aujourd\u2019hui",
      sessionTokens: "Jetons de la session",
      taskTokens: "Jetons de la t\xE2che",
      cacheHitRate: "Taux de succ\xE8s du cache",
      missInput: "Entr\xE9e hors cache",
      output: "Jetons de sortie",
      calls: "Appels",
      cost: "Co\xFBt estim\xE9",
      findings: "Constats",
      allTime: "Jetons depuis le d\xE9but"
    },
    help: {
      todayTokens: "Total des jetons depuis le minuit local (somme des quatre cat\xE9gories).",
      sessionTokens: "Total des jetons de la session active ; revient \xE0 la session la plus r\xE9cente si aucun identifiant de session n\u2019est fourni.",
      taskTokens: "Total des jetons du dernier tour (t\xE2che automatique).",
      cacheHitRate: "Taux de succ\xE8s du cache = jetons lus depuis le cache \xF7 (lectures cache + entr\xE9e hors cache).",
      missInput: "Jetons d\u2019entr\xE9e hors cache : la partie nouvellement envoy\xE9e qui n\u2019a pas touch\xE9 le cache.",
      output: "Total des jetons g\xE9n\xE9r\xE9s par le mod\xE8le ; les jetons de raisonnement sont compt\xE9s s\xE9par\xE9ment.",
      calls: "Nombre d\u2019appels au mod\xE8le sur la p\xE9riode (enregistrements finaux d\xE9dupliqu\xE9s par tour/\xE9tape).",
      cost: "Estimation locale \xE0 partir du tableau des prix, pas une facture r\xE9elle. Sans prix configur\xE9, affiche \xAB Prix non configur\xE9 \xBB au lieu de 0.",
      findings: "Constats produits par les t\xE2ches de la p\xE9riode (lecture r\xE9p\xE9t\xE9e, compilation r\xE9p\xE9t\xE9e, inflation des \xE9tapes, anomalie de co\xFBt, \u2026).",
      trend: "Agr\xE9gats quotidiens : courbe = total des jetons, barres = appels. Basculez entre 7 et 30 jours.",
      rankModels: "Part des jetons par mod\xE8le (top 5).",
      rankProjects: "Classement des jetons par projet.",
      rankTasks: "Classement des jetons par t\xE2che ; cliquez sur une t\xE2che pour ouvrir son rapport de co\xFBts.",
      allTime: "Total des jetons sur tout l\u2019historique, y compris les sessions import\xE9es du cache de projection."
    },
    trend: {
      title: "Tendance",
      tokens: "\xC9volution des jetons",
      calls: "Appels quotidiens"
    },
    rank: {
      models: "Part des mod\xE8les",
      projects: "Classement des projets",
      tasks: "Classement des t\xE2ches"
    },
    days: {
      "7": "7 jours",
      "30": "30 jours"
    },
    empty: "Aucun appel pour le moment \u2014 lancez un appel au mod\xE8le et les donn\xE9es appara\xEEtront ici",
    emptyRank: "Aucune donn\xE9e de classement pour le moment",
    importedSessions: "{n} sessions historiques import\xE9es",
    auto: {
      title: "Raisonnement AUTO",
      help: "Comparaison AUTO / manuel des jetons, co\xFBts et taux de r\xE9ussite, ainsi que r\xE9partition de l\u2019effort choisi par AUTO. Affiche un \xE9tat vide tant que les points de terminaison de l\u2019h\xF4te ne sont pas pr\xEAts."
    }
  },
  calls: {
    filter: {
      range: "P\xE9riode",
      model: "Mod\xE8le",
      task: "T\xE2che",
      flaggedOnly: "Signal\xE9s uniquement"
    },
    range: {
      "7": "7 derniers jours",
      "30": "30 derniers jours",
      all: "Tout",
      today: "Aujourd\u2019hui"
    },
    table: {
      time: "Heure",
      model: "Mod\xE8le",
      task: "T\xE2che",
      missInput: "Hors cache",
      cacheRead: "Lecture cache",
      cacheWrite: "\xC9criture cache",
      output: "Sortie",
      total: "Total",
      cost: "Co\xFBt",
      duration: "Dur\xE9e",
      flag: "Signal"
    },
    flagged: "Signal\xE9",
    normal: "OK",
    empty: "Aucun appel enregistr\xE9 pour le moment \u2014 ils appara\xEEtront apr\xE8s le prochain appel au mod\xE8le"
  },
  tasks: {
    filter: {
      type: "Type de t\xE2che",
      status: "Statut"
    },
    table: {
      name: "T\xE2che",
      project: "Projet",
      type: "Type",
      status: "Statut",
      calls: "Appels",
      missInput: "Hors cache",
      cacheRead: "Lecture cache",
      cacheWrite: "\xC9criture cache",
      output: "Sortie",
      total: "Total",
      cost: "Co\xFBt",
      findings: "Constats",
      started: "D\xE9but",
      select: "S\xE9lectionner"
    },
    empty: "Aucune t\xE2che pour le moment \u2014 un tour de conversation en cr\xE9e une automatiquement",
    help: {
      subview: "T\xE2ches et Projets sont deux sous-vues du m\xEAme onglet : les t\xE2ches sont cr\xE9\xE9es \xE0 chaque tour, les projets regroupent par r\xE9pertoire de travail. Changer de sous-vue ne modifie jamais les sept onglets principaux.",
      create: "Cr\xE9er une t\xE2che manuellement : le nom est obligatoire, le type d\xE9termine la r\xE9f\xE9rence de comparaison et la session par d\xE9faut est la derni\xE8re session active.",
      merge: "La fusion regroupe les t\xE2ches s\xE9lectionn\xE9es en une seule ; les appels et statistiques de co\xFBt sont \xE9galement fusionn\xE9s. Seules les t\xE2ches d\u2019une m\xEAme session peuvent \xEAtre fusionn\xE9es."
    },
    subview: {
      tasks: "T\xE2ches",
      projects: "Projets"
    },
    newTask: "Nouvelle t\xE2che",
    newTaskTitle: "Nouvelle t\xE2che",
    newTaskName: "Nom de la t\xE2che",
    newTaskType: "Type de t\xE2che",
    newTaskSession: "Session",
    newTaskCreate: "Cr\xE9er",
    created: "T\xE2che cr\xE9\xE9e",
    merge: "Fusionner",
    mergeTitle: "Fusionner les t\xE2ches",
    mergeName: "Nom fusionn\xE9",
    mergeConfirm: "Fusionner",
    mergeSelected: "T\xE2ches s\xE9lectionn\xE9es",
    mergeHint: "S\xE9lectionnez au moins deux t\xE2ches d\u2019une m\xEAme session \xE0 fusionner",
    merged: "Fusion effectu\xE9e",
    exportReport: "Exporter le rapport",
    selectOneForExport: "S\xE9lectionnez exactement une t\xE2che avant l\u2019export",
    nameEmpty: "Le nom est obligatoire",
    openDetail: "Ouvrir le d\xE9tail de la t\xE2che",
    subviewLabel: "Sous-vue",
    helpList: "Les t\xE2ches sont cr\xE9\xE9es \xE0 chaque tour. Le type et le statut sont modifiables directement dans le tableau ; cliquez sur une ligne pour ouvrir le d\xE9tail, et s\xE9lectionnez des t\xE2ches pour les fusionner ou exporter un rapport."
  },
  status: {
    pending: "En attente",
    running: "En cours",
    completed: "Termin\xE9e",
    paused: "En pause",
    failed: "\xC9chou\xE9e"
  },
  type: {
    "simple-edit": "Modification simple",
    "normal-dev": "D\xE9veloppement standard",
    "complex-dev": "D\xE9veloppement complexe",
    troubleshoot: "D\xE9pannage",
    "project-analysis": "Analyse de projet"
  },
  finding: {
    repeated_read: "Lecture de fichier r\xE9p\xE9t\xE9e",
    repeated_tool: "Appel d\u2019outil r\xE9p\xE9t\xE9",
    repeated_build: "Compilation r\xE9p\xE9t\xE9e",
    repeated_test: "Ex\xE9cution de test r\xE9p\xE9t\xE9e",
    repeated_deploy: "D\xE9ploiement r\xE9p\xE9t\xE9",
    confirmation_rounds: "Tours de confirmation suppl\xE9mentaires possibles",
    repeated_plan: "Planification r\xE9p\xE9t\xE9e possible",
    repeated_summary: "R\xE9sum\xE9 r\xE9p\xE9t\xE9 possible",
    step_inflation: "Nombre d\u2019\xE9tapes sup\xE9rieur \xE0 la r\xE9f\xE9rence",
    cache_hit_drop: "Baisse du taux de succ\xE8s du cache",
    task_cost_anomaly: "Anomalie de co\xFBt de la t\xE2che"
  },
  severity: {
    info: "Info",
    warn: "Avertissement",
    high: "\xC9lev\xE9e"
  },
  report: {
    taskLabel: "T\xE2che",
    pickTask: "S\xE9lectionner une t\xE2che",
    empty: "S\xE9lectionnez une t\xE2che ci-dessus pour afficher son rapport de co\xFBts",
    notFound: "Cette t\xE2che n\u2019a pas de donn\xE9es de co\xFBt",
    metrics: {
      calls: "Appels",
      tokens: "Total des jetons",
      cost: "Co\xFBt estim\xE9",
      duration: "Dur\xE9e",
      steps: "\xC9tapes du mod\xE8le",
      toolCalls: "Appels d\u2019outils"
    },
    percentile: {
      calls: "Percentile des appels",
      tokens: "Percentile des jetons"
    },
    help: {
      percentile: "Percentile par rapport \xE0 la r\xE9f\xE9rence du m\xEAme type de t\xE2che (0\u2013100, une valeur plus \xE9lev\xE9e indique un co\xFBt plus important). Vide lorsqu\u2019il y a trop peu d\u2019\xE9chantillons.",
      baseline: "M\xE9diane et p80 des t\xE2ches termin\xE9es ayant le m\xEAme projet et le m\xEAme type. Aucune conclusion en dessous de 5 \xE9chantillons.",
      findings: "R\xE9sultats d\u2019analyse en lecture seule : lectures r\xE9p\xE9t\xE9es, compilations/tests r\xE9p\xE9t\xE9s, inflation des \xE9tapes, baisse du cache, anomalie de co\xFBt, etc. Chaque v\xE9rification peut \xEAtre d\xE9sactiv\xE9e dans les param\xE8tres.",
      topCalls: "Les appels au mod\xE8le les plus co\xFBteux de cette t\xE2che, avec leur motif (entr\xE9e volumineuse / faible taux de succ\xE8s du cache / sortie volumineuse / nouvelle tentative).",
      suggestions: "Suggestions uniquement, jamais ex\xE9cut\xE9es automatiquement. La phase 1 n\u2019effectue aucune intervention."
    },
    baseline: {
      metric: "M\xE9trique",
      median: "M\xE9diane",
      p80: "p80",
      samples: "\xC9chantillons"
    },
    baselineInsufficient: "Pas assez d\u2019\xE9chantillons pour conclure sur la r\xE9f\xE9rence",
    baselineInsufficientShort: "Trop peu d\u2019\xE9chantillons",
    interference: "Interf\xE9rence concurrente",
    findings: "Constats",
    noFindings: "Aucun constat",
    topCalls: {
      turn: "Tour/\xC9tape",
      reason: "Motif"
    },
    noCalls: "Aucun appel",
    suggestions: "Suggestions",
    noSuggestions: "Aucune suggestion",
    baselineTitle: "R\xE9f\xE9rence",
    topCallsTitle: "Appels les plus co\xFBteux",
    auto: {
      title: "AUTO / manuel",
      help: "Jetons d\u2019entr\xE9e / de sortie / de raisonnement / de lecture cache, co\xFBt, taux de r\xE9ussite des t\xE2ches et nombre moyen de jetons par t\xE2che, s\xE9par\xE9s selon que l\u2019appel a \xE9t\xE9 effectu\xE9 en mode AUTO ou manuel. Le co\xFBt n\xE9cessite le tableau des prix de la page Param\xE8tres ; sans prix, affiche \xAB Prix non configur\xE9 \xBB.",
      historyTitle: "D\xE9cisions AUTO r\xE9centes",
      historyHelp: "Les 20 derni\xE8res d\xE9cisions AUTO : session, tour/\xE9tape, action, changement d\u2019effort, phase, motifs et application effective. En mode surveillance seule, \xAB Appliqu\xE9e \xBB devient \xAB Enregistr\xE9e uniquement \xBB.",
      globalHint: "Aucune t\xE2che s\xE9lectionn\xE9e : la comparaison AUTO globale est affich\xE9e ci-dessous"
    }
  },
  settings: {
    savedState: "\xC9tat d\u2019enregistrement",
    notChanged: "Inchang\xE9",
    export: "Exporter CSV",
    reset: "R\xE9initialiser",
    resetConfirm: "R\xE9initialiser tous les param\xE8tres \xE0 leurs valeurs par d\xE9faut ?",
    section: {
      capture: "Collecte",
      analytics: "Analyses",
      thresholds: "Seuils",
      prices: "Prix",
      data: "Donn\xE9es",
      compression: "Cache des sorties d\u2019outils",
      context: "Analyse du contexte",
      auto: "Raisonnement AUTO"
    },
    help: {
      capture: "L\u2019interrupteur de collecte d\xE9termine si l\u2019utilisation est enregistr\xE9e. Le mode d\u2019observation seule maintient l\u2019analyse sans intervention. La limite de texte des preuves plafonne la quantit\xE9 de texte conserv\xE9e par les constats.",
      analytics: "Chaque analyse peut \xEAtre d\xE9sactiv\xE9e individuellement ; la d\xE9sactivation emp\xEAche la production de ce type de constat.",
      thresholds: "Seuils num\xE9riques utilis\xE9s par les v\xE9rifications ; les modifications prennent effet imm\xE9diatement.",
      prices: "Configurez les prix des quatre cat\xE9gories par fournisseur + mod\xE8le. L\u2019unit\xE9 est l\u2019unit\xE9 de facturation (1 000 000 jetons par d\xE9faut). Les co\xFBts sont des estimations locales, pas de vraies factures.",
      data: "L\u2019import du cache de projection est en lecture seule et ne modifie jamais les sessions. L\u2019export CSV inclut un BOM UTF-8 et \xE9chappe les injections de formules.",
      compression: "Compresse les longs r\xE9sultats d\u2019outils et les remplace par un r\xE9sum\xE9 pour \xE9conomiser des jetons de contexte. Les remplacements sont \xE9crits dans le journal de session (visibles dans l\u2019historique), tandis que l\u2019original complet reste dans un blob local et peut \xEAtre restaur\xE9 \xE0 tout moment. Le mode observation enregistre et stocke sans remplacer ce que voit le mod\xE8le. La phase 2 utilise le mode observation par d\xE9faut.",
      context: "D\xE9tection uniquement, aucune r\xE9\xE9criture. Analyse le contenu en double dans le contexte actuel et estime les \xE9conomies par rapport au risque de cache KV ; simulation par d\xE9faut. Les seuils et le facteur de risque guident la s\xE9lection des candidats et l\u2019\xE9valuation du risque ; sans prix configur\xE9, le ratio de lecture cache estime le co\xFBt du risque.",
      auto: "AUTO classe la difficult\xE9 d\u2019une t\xE2che \xE0 partir d\u2019\xE9v\xE9nements locaux uniquement et n\u2019appelle jamais de mod\xE8le pour cela. Choisir un niveau manuellement fait quitter AUTO. L\u2019effort initial peut uniquement \xEAtre OFF/LOW et l\u2019escalade se fait d\u2019un niveau \xE0 la fois ; les \xE9checs d\u2019environnement (chemin, autorisation, d\xE9pendance, r\xE9seau) ne d\xE9clenchent jamais d\u2019escalade. Le mode surveillance seule enregistre les d\xE9cisions sans changer de niveau."
    },
    enabled: "Collecter l\u2019utilisation",
    observeOnly: "Observation seule",
    alertOnly: "Alerte seulement",
    evidenceTextLimit: "Limite du texte de preuve",
    analytics: {
      repeatedRead: "Lecture de fichier r\xE9p\xE9t\xE9e",
      repeatedTool: "Appel d\u2019outil r\xE9p\xE9t\xE9",
      repeatedBuild: "Compilation r\xE9p\xE9t\xE9e",
      repeatedTest: "Ex\xE9cution de test r\xE9p\xE9t\xE9e",
      repeatedDeploy: "D\xE9ploiement r\xE9p\xE9t\xE9",
      confirmationRounds: "Tours de confirmation",
      repeatedPlan: "Planification r\xE9p\xE9t\xE9e",
      repeatedSummary: "R\xE9sum\xE9 r\xE9p\xE9t\xE9",
      stepInflation: "Inflation des \xE9tapes",
      cacheHitDrop: "Baisse du taux de succ\xE8s du cache",
      taskCostAnomaly: "Anomalie de co\xFBt de la t\xE2che"
    },
    thresholds: {
      repeatedReadCount: "Nombre de lectures r\xE9p\xE9t\xE9es",
      repeatedToolCount: "Nombre d\u2019appels d\u2019outils r\xE9p\xE9t\xE9s",
      repeatedCommandCount: "Nombre de commandes r\xE9p\xE9t\xE9es",
      confirmationMaxChars: "Caract\xE8res max. de confirmation",
      confirmationRounds: "Tours de confirmation",
      repeatedTextCount: "Nombre de textes r\xE9p\xE9t\xE9s",
      inflationFactor: "Facteur d\u2019inflation",
      simpleEditCallCap: "Plafond d\u2019appels pour modification simple",
      normalDevCallCap: "Plafond d\u2019appels pour d\xE9veloppement standard",
      cacheDropFactor: "Facteur de baisse du cache",
      costAnomalyFactor: "Facteur d\u2019anomalie de co\xFBt",
      minBaselineSamples: "\xC9chantillons min. de r\xE9f\xE9rence"
    },
    auto: {
      on: "Activ\xE9",
      off: "D\xE9sactiv\xE9",
      monitorBadge: "Surveillance seule",
      enabled: "Activer le raisonnement AUTO",
      includeSubagents: "Inclure les sessions de sous-agents",
      monitorOnly: "Surveillance seule (enregistrer, ne pas appliquer)",
      resetOnNewTurn: "Reclasser \xE0 chaque nouvelle t\xE2che",
      initial: "Effort initial",
      initialHelp: "D\xE9finissez l\u2019effort de d\xE9part d\u2019AUTO par type de t\xE2che. Seuls OFF/LOW sont autoris\xE9s : une t\xE2che ne commence jamais \xE0 HIGH/MAX. Le plafond initial s\u2019applique \xE0 tous les types.",
      maxInitial: "Plafond d\u2019effort initial",
      reasoningFailuresToEscalate: "\xC9checs de raisonnement avant escalade",
      filesForComplex: "Fichiers pour une t\xE2che complexe",
      maxStepsWithoutProgress: "Nombre max. d\u2019\xE9tapes sans progr\xE8s",
      maxEscalationsPerTask: "Escalades max. par t\xE2che"
    },
    price: {
      provider: "Fournisseur",
      model: "Mod\xE8le",
      input: "Prix de l\u2019entr\xE9e hors cache",
      cacheRead: "Prix de lecture cache",
      cacheWrite: "Prix d\u2019\xE9criture cache",
      output: "Prix de sortie",
      currency: "Devise",
      unitTokens: "Jetons par unit\xE9",
      effectiveAt: "Date d\u2019effet",
      actions: "Actions",
      add: "Ajouter un prix",
      invalid: "Fournisseur et mod\xE8le sont obligatoires"
    },
    pricesEmpty: "Aucun prix pour le moment \u2014 ajoutez-en un pour estimer les co\xFBts",
    import: {
      button: "Importer le cache de projection",
      idle: "Non import\xE9",
      result: "Import termin\xE9"
    },
    compression: {
      mode: "Mode",
      blobs: "Blobs",
      usage: "Utilisation",
      missing: "Manquants",
      statsIdle: "Chargement de l\u2019\xE9tat du stockage\u2026",
      minBytes: "Octets min.",
      selectiveBytes: "Seuil de r\xE9sum\xE9 s\xE9lectif",
      smartBytes: "Seuil de compression intelligente",
      maxCacheMB: "Limite du cache (Mo)",
      ttlDays: "Jours de r\xE9tention",
      type: {
        text: "Texte brut",
        "build-log": "Journal de compilation",
        "test-output": "Sortie de test",
        json: "JSON",
        xml: "XML",
        "file-list": "Liste de fichiers",
        "zip-list": "ZIP et autres textes"
      },
      verify: "V\xE9rifier",
      clear: "Vider le cache",
      verifyMissing: "manquant",
      verifyOrphan: "orphelin",
      verifyMismatch: "empreinte incoh\xE9rente",
      clearConfirm: "Vider tout le cache des sorties d\u2019outils ? Cette action est irr\xE9versible.",
      cleared: "Vid\xE9",
      storageIdle: "Non v\xE9rifi\xE9"
    },
    context: {
      mode: "Mode",
      modeNote: "D\xE9tection uniquement, aucune r\xE9\xE9criture",
      minOccurrences: "Occurrences min.",
      minSurfaceNodes: "N\u0153uds de surface min.",
      maxCandidates: "Candidats max.",
      riskFactor: "Facteur de risque",
      assumedCacheReadRatio: "Ratio de lecture cache suppos\xE9"
    }
  },
  cache: {
    cards: {
      entries: "R\xE9sultats en cache",
      original: "Taille d\u2019origine",
      compressed: "Taille compress\xE9e",
      saved: "\xC9conomies estim\xE9es"
    },
    help: {
      entries: "Nombre de sorties d\u2019outils brutes enregistr\xE9es (les appels r\xE9p\xE9t\xE9s comptent s\xE9par\xE9ment ; les correspondances de d\xE9duplication sont compt\xE9es \xE0 part).",
      original: "Somme des octets d\u2019origine de chaque sortie d\u2019outil en cache.",
      compressed: "Somme des octets compress\xE9s r\xE9ellement \xE9crits sur le disque.",
      saved: "\xC9conomie estim\xE9e = taille d\u2019origine \u2212 taille compress\xE9e (octets et pourcentage). Estime l\u2019espace disque, pas les \xE9conomies de facturation.",
      table: "Sorties d\u2019outils en cache, de la plus r\xE9cente \xE0 la plus ancienne. Cliquez sur une ligne pour lire le texte d\u2019origine. \xAB Non r\xE9cup\xE9rable \xBB signifie que le fichier blob a \xE9t\xE9 purg\xE9 ou est manquant.",
      viewer: "Le panneau lit le blob local d\u2019origine par blocs de 8 Ko, avec pagination pr\xE9c\xE9dente/suivante. Il est en lecture seule et ne modifie jamais les sessions ni le contenu du cache."
    },
    dedupe: "Correspondances de d\xE9duplication",
    missingWarn: "Blobs manquants",
    filter: {
      tool: "Outil",
      toolPlaceholder: "Filtrer par nom d\u2019outil",
      recoverable: "R\xE9cup\xE9rables",
      all: "Tous",
      recoverableOnly: "R\xE9cup\xE9rables",
      notRecoverable: "Non r\xE9cup\xE9rables"
    },
    table: {
      tool: "Outil",
      original: "Original",
      compressed: "Compress\xE9",
      compression: "Compression",
      mode: "Mode",
      session: "Session",
      time: "Heure",
      recoverable: "R\xE9cup\xE9rable"
    },
    mode: {
      off: "D\xE9sactiv\xE9",
      observe: "Observation",
      on: "Compression auto"
    },
    recoverable: {
      yes: "R\xE9cup\xE9rable",
      no: "Non r\xE9cup\xE9rable"
    },
    empty: "Aucune sortie d\u2019outil en cache pour le moment \u2014 une sortie volumineuse est enregistr\xE9e automatiquement",
    openViewer: "Ouvrir l\u2019original",
    viewer: {
      title: "Source de la sortie d\u2019outil",
      blobId: "ID du blob",
      hash: "Empreinte",
      size: "Taille",
      type: "Type",
      tool: "Outil",
      session: "Session",
      time: "Heure",
      summary: "R\xE9sum\xE9",
      summaryEmpty: "(Le r\xE9sum\xE9 appara\xEEt une fois le contenu charg\xE9)",
      notRecoverable: "Le blob d\u2019origine est manquant ou a \xE9t\xE9 purg\xE9, il ne peut donc pas \xEAtre affich\xE9.",
      emptyContent: "Ce segment ne contient aucun contenu \xE0 afficher.",
      range: "Plage",
      total: "Total",
      prev: "Pr\xE9c\xE9dent",
      next: "Suivant",
      close: "Fermer"
    }
  },
  context: {
    sessionLabel: "Session",
    sessionDefault: "Derni\xE8re session active",
    refreshAnalysis: "Actualiser l\u2019analyse",
    mode: {
      off: "D\xE9sactiv\xE9",
      "dry-run": "D\xE9tection seule (simulation)"
    },
    readOnly: "Lecture seule",
    protected: "Prot\xE9g\xE9",
    cards: {
      nodes: "N\u0153uds de surface",
      tokens: "Jetons estim\xE9s",
      candidates: "Candidats",
      savings: "\xC9conomies potentielles",
      riskyHint: "risqu\xE9"
    },
    help: {
      page: "D\xE9tection uniquement, aucune r\xE9\xE9criture. Cette page analyse le contenu en double et le risque pour le cache KV dans le contexte actuel et utilise la simulation par d\xE9faut. R\xE9\xE9crire le contexte rompt le pr\xE9fixe en cache, ce qui co\xFBte g\xE9n\xE9ralement plus que les jetons \xE9conomis\xE9s ; la phase 3 ne propose donc aucune r\xE9\xE9criture automatique. \xAB Enregistrer les suggestions de simulation \xBB \xE9crit uniquement les candidats dans les enregistrements locaux et ne touche jamais \xE0 la session.",
      nodes: "N\u0153uds de surface = nombre de messages ou segments dans le contexte de cette requ\xEAte (syst\xE8me / d\xE9veloppeur / utilisateur / assistant / outil).",
      tokens: "Jetons de contexte estim\xE9s d\u2019apr\xE8s le nombre de caract\xE8res, pas un d\xE9compte de facturation officiel.",
      candidates: "\xC9l\xE9ments de contenu dupliqu\xE9 supprimables ; un contentHash doit atteindre le seuil minimal d\u2019occurrences pour \xEAtre compt\xE9.",
      savings: "Jetons \xE9conomis\xE9s estim\xE9s si tous les candidats \xE9taient supprim\xE9s ; le co\xFBt suppl\xE9mentaire d\u2019un cache KV invalid\xE9 n\u2019est pas d\xE9duit.",
      composition: "R\xE9partition du contexte par r\xF4le et par source. Les sources prot\xE9g\xE9es (syst\xE8me / utilisateur / dsh-mnemon \u2026) ne peuvent jamais devenir des candidats de suppression.",
      candidateTable: "Cliquez sur une ligne de candidat pour d\xE9velopper ses emplacements (tour / \xE9tape / seq / jetons). Le badge de risque indique s\xFBr / risqu\xE9 / inconnu ainsi que le motif.",
      history: "Historique des suggestions de simulation enregistr\xE9es. Enregistrements locaux uniquement ; rien n\u2019est jamais r\xE9\xE9crit."
    },
    section: {
      composition: "Composition du contexte",
      candidates: "Doublons candidats",
      history: "Historique d\u2019optimisation"
    },
    roleBar: "Par r\xF4le",
    sources: "Par source",
    role: {
      system: "Syst\xE8me",
      developer: "D\xE9veloppeur",
      user: "Utilisateur",
      assistant: "Assistant",
      tool: "Outil"
    },
    kind: {
      "tool-result": "R\xE9sultat d\u2019outil",
      "file-content": "Contenu de fichier"
    },
    table: {
      kind: "Nature",
      subject: "Sujet",
      occurrences: "Occurrences",
      removable: "Supprimable",
      risk: "Risque de cache",
      advice: "Conseil"
    },
    risk: {
      safe: "S\xFBr",
      risky: "Risqu\xE9",
      unknown: "Inconnu"
    },
    advice: {
      recommend: "Recommand\xE9",
      avoid: "D\xE9conseill\xE9"
    },
    occ: {
      title: "Occurrences",
      riskLine: "Motif du risque",
      seq: "seq",
      turn: "Tour",
      step: "\xC9tape",
      role: "R\xF4le",
      source: "Source",
      tokens: "jetons",
      bytes: "Octets",
      costLine: "\xC9conomie / co\xFBt suppl\xE9mentaire"
    },
    totalRows: "Total",
    recordDryRun: "Enregistrer les suggestions de simulation",
    recordedNote: "{n} suggestions enregistr\xE9es",
    emptySession: "Cette session n\u2019a pas encore de contexte analysable \u2014 envoyez un tour, puis actualisez",
    emptyCandidates: "Aucun doublon supprimable trouv\xE9",
    emptyHistory: "Aucun enregistrement de simulation \u2014 utilisez le bouton ci-dessus pour en cr\xE9er un",
    emptyComposition: "Aucune donn\xE9e de composition pour le moment",
    verified: "v\xE9rifi\xE9",
    history: {
      time: "Heure",
      type: "Type",
      original: "Original",
      optimized: "Optimis\xE9",
      savings: "\xC9conomies estim\xE9es",
      cacheImpact: "Impact sur le cache",
      status: "Statut"
    }
  },
  taskdetail: {
    title: "D\xE9tail de la t\xE2che",
    help: "Ce panneau r\xE9sume les m\xE9triques de la t\xE2che, les neuf champs de synth\xE8se, l\u2019agr\xE9gation des \xE9critures/commandes, les constats et le d\xE9tail des appels. \xAB G\xE9n\xE9r\xE9 automatiquement (local) \xBB signifie que le texte provient d\u2019un brouillon local ; l\u2019enregistrer en fait une version modifi\xE9e. Les exports lisent uniquement les donn\xE9es locales.",
    openReport: "Analyse des co\xFBts",
    close: "Fermer",
    notFound: "T\xE2che introuvable ou sans donn\xE9es de d\xE9tail",
    name: "Nom de la t\xE2che",
    metrics: {
      calls: "Appels",
      total: "Total des jetons",
      cost: "Co\xFBt estim\xE9",
      duration: "Dur\xE9e"
    },
    buckets: {
      missInput: "Entr\xE9e hors cache",
      cacheRead: "Lecture cache",
      cacheWrite: "\xC9criture cache",
      output: "Sortie"
    },
    summary: "R\xE9sum\xE9 de la t\xE2che",
    summaryHelp: "Les neuf champs de synth\xE8se consignent l\u2019objectif, le r\xE9sultat et les prochaines \xE9tapes de la t\xE2che. Ils restent dans la base de donn\xE9es locale et peuvent \xEAtre export\xE9s en JSON/Markdown/CSV ; rien n\u2019est \xE9crit dans le journal de session ni dans mnemon.",
    autoDraft: "G\xE9n\xE9r\xE9 automatiquement (local)",
    edited: "Modifi\xE9",
    unsaved: "Non enregistr\xE9",
    savedState: "Enregistr\xE9",
    saved: "R\xE9sum\xE9 enregistr\xE9",
    saveSummary: "Enregistrer le r\xE9sum\xE9",
    writes: {
      tool: "Outil",
      target: "Cible",
      command: "Commande",
      count: "Nombre"
    },
    helpWrites: "Agr\xE8ge les fichiers \xE9crits et les commandes ex\xE9cut\xE9es par cette t\xE2che, regroup\xE9s par outil et cible, pour v\xE9rifier la port\xE9e r\xE9elle des changements.",
    toolCalls: "appels d\u2019outils",
    emptyWrites: "Aucune modification de fichier ou commande pour le moment",
    findings: "Constats",
    helpFindings: "R\xE9sultats d\u2019analyse en lecture seule pour cette t\xE2che (lectures r\xE9p\xE9t\xE9es, compilations r\xE9p\xE9t\xE9es, inflation des \xE9tapes, anomalies de co\xFBt \u2026).",
    emptyFindings: "Aucun constat",
    calls: "Appels (50 premiers)",
    helpCalls: "Liste les appels au mod\xE8le de cette t\xE2che par heure, jusqu\u2019\xE0 50 lignes. Utilisez l\u2019onglet Appels filtr\xE9 par t\xE2che pour la liste compl\xE8te.",
    emptyCalls: "Aucun appel",
    export: "Exporter",
    writesTitle: "\xC9critures / commandes"
  },
  summary: {
    task: {
      objective: "Objectif",
      completed: "Travail termin\xE9",
      decisions: "D\xE9cisions cl\xE9s",
      files: "Fichiers modifi\xE9s",
      apiChanges: "Modifications de l\u2019API",
      tests: "R\xE9sultats des tests",
      pending: "Points ouverts",
      nextSteps: "Prochaines \xE9tapes",
      tokenStats: "Utilisation des jetons"
    }
  },
  projects: {
    title: "Projets",
    help: {
      list: "Les projets regroupent les sessions et les t\xE2ches par r\xE9pertoire de travail. Le statut du r\xE9sum\xE9 indique si une version enregistr\xE9e existe ; les suggestions de brouillon sont g\xE9n\xE9r\xE9es localement."
    },
    empty: "Aucun projet pour le moment \u2014 ils apparaissent apr\xE8s la premi\xE8re conversation",
    open: "Ouvrir le r\xE9sum\xE9 du projet",
    table: {
      project: "Chemin du projet",
      sessions: "Sessions",
      tasks: "T\xE2ches",
      calls: "Appels",
      tokens: "Jetons",
      cost: "Co\xFBt",
      lastActivity: "Derni\xE8re activit\xE9",
      summary: "R\xE9sum\xE9"
    },
    summary: {
      saved: "Enregistr\xE9",
      draft: "Brouillon",
      none: "Aucun r\xE9sum\xE9"
    },
    editor: {
      title: "R\xE9sum\xE9 du projet",
      help: "Les huit sections du r\xE9sum\xE9 de projet sont stock\xE9es localement pour consigner l\u2019\xE9tat et les contraintes du projet. Les brouillons sont g\xE9n\xE9r\xE9s localement ; enregistrer une version modifi\xE9e cr\xE9e une nouvelle version dont le num\xE9ro est incr\xE9ment\xE9 et remplace le brouillon pr\xE9c\xE9dent. Rien n\u2019est \xE9crit dans mnemon ni dans le journal de session.",
      close: "Fermer",
      save: "Enregistrer le r\xE9sum\xE9",
      savedNote: "Enregistr\xE9",
      draftHint: "Il s\u2019agit de suggestions de brouillon g\xE9n\xE9r\xE9es localement ; enregistrez pour cr\xE9er une version",
      draftSuggestions: "Suggestions de brouillon",
      applyDraft: "Appliquer tous les brouillons",
      helpDraft: "Les suggestions de brouillon sont des textes de r\xE9f\xE9rence locaux ; les appliquer remplit les sections, et l\u2019enregistrement reste n\xE9cessaire."
    },
    section: {
      overview: "Vue d\u2019ensemble",
      architecture: "Architecture",
      database: "Base de donn\xE9es",
      apis: "API cl\xE9s",
      completed: "Modules termin\xE9s",
      status: "\xC9tat actuel",
      pending: "Points ouverts",
      constraints: "Contraintes utilisateur"
    }
  },
  auto: {
    help: "Le raisonnement AUTO classe chaque t\xE2che \xE0 partir de signaux locaux et commence \xE0 OFF/LOW ; seuls les \xE9checs de raisonnement d\xE9clenchent une escalade d\u2019un niveau (OFF \u2192 LOW \u2192 HIGH \u2192 MAX), tandis que les \xE9checs d\u2019environnement (chemin, autorisation, d\xE9pendance, r\xE9seau) ne d\xE9clenchent jamais d\u2019escalade. R\xE8gles locales uniquement, aucun appel de mod\xE8le suppl\xE9mentaire ; choisir un niveau manuellement fait quitter AUTO.",
    chipTitle: "Statut AUTO : le niveau de raisonnement suit la difficult\xE9 de la t\xE2che ; choisir un niveau manuellement fait quitter AUTO",
    mode: {
      auto: "AUTO",
      manual: "Manuel",
      off: "D\xE9sactiv\xE9",
      unknown: "Inconnu"
    },
    effort: {
      off: "D\xE9sactiv\xE9",
      low: "Faible",
      high: "\xC9lev\xE9",
      max: "Max"
    },
    effortShort: {
      off: "D\xE9sactiv\xE9",
      low: "Faible",
      high: "\xC9lev\xE9",
      max: "Max"
    },
    menu: {
      aria: "Ouvrir le menu du raisonnement AUTO",
      title: "Raisonnement AUTO",
      groupAuto: "Automatique",
      auto: "AUTO",
      autoHint: "Choisir un niveau par t\xE2che ; n\u2019augmenter qu\u2019en cas d\u2019\xE9chec de raisonnement",
      manual: "Niveau manuel",
      decision: "Derni\xE8re d\xE9cision",
      stage: "phase",
      noDecision: "Aucune d\xE9cision pour le moment",
      unavailable: "Le service AUTO n\u2019est pas pr\xEAt (points de terminaison de l\u2019h\xF4te d\xE9sactiv\xE9s)",
      working: "En cours\u2026"
    },
    manualFallback: "Le mode AUTO a \xE9t\xE9 quitt\xE9, mais l\u2019entr\xE9e officielle de niveau est indisponible ; confirmez le niveau dans le s\xE9lecteur de mod\xE8le.",
    manualFailed: "La sortie du mode AUTO a \xE9chou\xE9 et l\u2019entr\xE9e officielle de niveau est indisponible ; v\xE9rifiez l\u2019\xE9tat du service.",
    estimated: "Est.",
    kpi: {
      saved: "\xC9conomis\xE9",
      extra: "Suppl\xE9ment",
      savedVsManual: "\xC9conomis\xE9 par rapport au manuel",
      extraVsManual: "Suppl\xE9ment par rapport au manuel",
      autoManual: "AUTO / manuel",
      savedHint: "Manuel \u2212 AUTO ; positif signifie qu\u2019AUTO \xE9conomise",
      savedHelp: "Diff\xE9rence du nombre moyen de jetons par t\xE2che (manuel \u2212 AUTO) ; positif signifie qu\u2019AUTO \xE9conomise.",
      noBaseline: "Aucune r\xE9f\xE9rence"
    },
    unavailable: "Les donn\xE9es AUTO ne sont pas pr\xEAtes : les points de terminaison /auto/* de l\u2019h\xF4te ne sont pas encore activ\xE9s.",
    action: {
      classify: "Classer",
      escalate: "Augmenter",
      hold: "Maintenir",
      reset: "R\xE9initialiser",
      "manual-exit": "Sortie manuelle",
      skip: "Ignorer"
    },
    compare: {
      title: "AUTO / manuel",
      metric: "M\xE9trique",
      tasks: "T\xE2ches",
      calls: "Appels",
      inputTokens: "Entr\xE9e hors cache",
      cacheReadTokens: "Lecture cache",
      outputTokens: "Sortie",
      reasoningTokens: "Jetons de raisonnement",
      reasoningNote: "Jetons de raisonnement : utiliser la valeur de l\u2019API lorsqu\u2019elle est disponible ; sinon les estimer \xE0 partir des blocs de contenu de raisonnement et les marquer comme estim\xE9s.",
      estimatedSuffix: "(est.)",
      estimatedTitle: "Valeur estim\xE9e : l\u2019API n\u2019a pas renvoy\xE9 les jetons de raisonnement ; cette valeur est donc estim\xE9e \xE0 partir des blocs de contenu de raisonnement (pas une valeur d\u2019API).",
      groupUsage: "Utilisation",
      groupEfficiency: "Efficacit\xE9",
      totalHelp: "Comparaison du total de jetons entre AUTO et manuel. La colonne AUTO porte un badge \xAB Est. \xBB lorsqu\u2019elle inclut des jetons de raisonnement estim\xE9s.",
      callsHelp: "Nombre d\u2019appels. Une t\xE2che AUTO peut s\u2019\xE9tendre sur plusieurs appels ; ce nombre diff\xE8re donc du nombre de t\xE2ches.",
      successHint: "Tours termin\xE9s \xF7 total des tours",
      tableTitle: "M\xE9triques",
      totalTokens: "Total des jetons",
      cost: "Co\xFBt estim\xE9",
      successRate: "Taux de r\xE9ussite des t\xE2ches",
      avgTokensPerTask: "Jetons moy. / t\xE2che",
      effortDistribution: "R\xE9partition de l\u2019effort",
      noEffort: "Aucune donn\xE9e d\u2019effort pour le moment",
      estimates: "Inclut des estimations",
      decisionsUnit: "d\xE9cisions",
      escalationsUnit: "escalades"
    },
    history: {
      empty: "Aucune d\xE9cision AUTO pour le moment",
      time: "Heure",
      session: "Session",
      task: "T\xE2che",
      action: "Action",
      effort: "Effort",
      stage: "Phase",
      reason: "Motif",
      applied: "Appliqu\xE9e",
      appliedYes: "Appliqu\xE9e",
      appliedNo: "Enregistr\xE9e uniquement"
    }
  },
  "live.today": "Aujourd\u2019hui",
  "live.session": "Session",
  "live.saved": "\xC9conomis\xE9 (est.)",
  "live.savedCost": "Co\xFBt \xE9conomis\xE9",
  "live.priceUnset": "Prix non d\xE9fini",
  "live.loadReference": "Charger les prix de r\xE9f\xE9rence",
  "live.referenceNone": "Aucun prix de r\xE9f\xE9rence correspondant \u2014 d\xE9finissez-le manuellement dans les param\xE8tres",
  "live.hide": "Masquer la bande d\u2019utilisation",
  "live.hint": "Ouvrir le panneau Gestionnaire de jetons",
  "live.loading": "\u2026",
  "live.calls": "Appels",
  "live.sessionTokens": "Session",
  "live.context": "Contexte",
  "live.ofWindow": "de la fen\xEAtre",
  "live.compressMarker": "Ligne de compression (indicative seulement) : ce plugin ne compacte jamais l\u2019historique",
  "live.show": "Afficher la bande d\u2019utilisation",
  "auto.labelTagTitle": "AUTO choisit l\u2019effort de raisonnement",
  brand: {
    zhName: "\u667A\u63A7\u5F15\u64CE",
    enName: "ControlX",
    tagline: "Moteur d\u2019optimisation des ressources IA",
    slogan: "Faire travailler l\u2019IA plus intelligemment, pas plus durement."
  },
  "overview.scopeNote": "La port\xE9e s\u2019applique \xE0 la ligne d\xE9riv\xE9e ; les totaux en cours restent visibles",
  "overview.trend.expand": "D\xE9velopper",
  "overview.trend.collapse": "R\xE9duire",
  "auto.inline.title": "AUTO : choisit l\u2019effort de raisonnement selon la difficult\xE9 de la t\xE2che (le choix manuel OFF/LOW/HIGH/MAX reste dans le menu)",
  "live.savedShort": "\xC9conomis\xE9",
  "live.balance": "Solde",
  "live.metric.input": "Entr\xE9e",
  "live.metric.compressed": "\xC9conomis\xE9",
  "live.metric.cacheHit": "Cache",
  "live.metric.billable": "Factur\xE9",
  "live.metric.context": "Contexte",
  "live.noData": "aucune donn\xE9e",
  "live.zero": "0",
  "live.hint.input": "Total des jetons d\u2019entr\xE9e de chaque requ\xEAte r\xE9elle de cette session (sous-agents inclus), d\u2019apr\xE8s l\u2019utilisation du fournisseur.",
  "live.hint.compressed": "Jetons supprim\xE9s par la compression des r\xE9sultats d\u2019outils effectivement appliqu\xE9e aux requ\xEAtes au mod\xE8le (estimateur officiel).",
  "live.hint.cacheHit": "Jetons d\u2019entr\xE9e ayant touch\xE9 le cache, signal\xE9s par le fournisseur (cache_read_input_tokens) ; aucune donn\xE9e s\u2019ils sont absents.",
  "live.hint.billable": "Jetons d\u2019entr\xE9e au tarif plein = entr\xE9e hors cache + \xE9criture cache ; les lectures cache sont factur\xE9es s\xE9par\xE9ment \xE0 un tarif r\xE9duit.",
  "live.hint.context": "Jetons de contexte que la prochaine requ\xEAte enverra, calcul\xE9s localement avec l\u2019estimateur officiel tokenMeter.",
  "benefit.unavailable": "Estimation des b\xE9n\xE9fices indisponible (service de statistiques non pr\xEAt)",
  budget: {
    title: "Budget",
    help: "D\xE9finissez une limite de jetons ou de co\xFBt. ControlX v\xE9rifie avant la prochaine requ\xEAte au mod\xE8le et met l\u2019\xE9tape en pause au garde-fou pour que vous choisissiez. Le co\xFBt est estim\xE9 localement \xE0 partir du tableau des prix, pas depuis la facture d\u2019un fournisseur.",
    status: {
      off: "D\xE9sactiv\xE9",
      unset: "Aucune limite",
      ok: "OK",
      warn: "Avertissement",
      gate: "Garde-fou budg\xE9taire",
      unavailable: "Indisponible"
    },
    scope: {
      day: "aujourd\u2019hui",
      session: "cette session",
      task: "cette t\xE2che"
    },
    unit: {
      tokens: "Jetons (M)",
      money: "Argent"
    },
    todayLimit: "Budget du jour",
    todayUsed: "Utilis\xE9 aujourd\u2019hui",
    todayRemaining: "Restant aujourd\u2019hui",
    nextEstimate: "Estimation de la prochaine requ\xEAte",
    nextEstimateHelp: "L\u2019entr\xE9e utilise le contexte actuel ou la derni\xE8re utilisation ; la sortie utilise l\u2019historique p50\u2013p80 pour le m\xEAme mod\xE8le et le m\xEAme type de t\xE2che. Avec moins de 3 \xE9chantillons valides, affiche \u2014. Aucun mod\xE8le externe n\u2019est appel\xE9.",
    progress: "Utilisation du budget",
    progressHelp: "Aujourd\u2019hui se r\xE9initialise \xE0 minuit local ; cette session inclut les sous-agents ; la t\xE2che conserve son attribution apr\xE8s une pause et une reprise du budget. Toute limite atteinte, quel que soit le p\xE9rim\xE8tre, s\u2019applique.",
    unlimited: "Illimit\xE9",
    unavailable: "Indisponible",
    line80: "Avertissement \xE0 80 %",
    line100: "Garde-fou \xE0 100 %",
    used: "Utilis\xE9",
    remaining: "Restant",
    estimate: {
      input: "Entr\xE9e",
      output: "Sortie",
      range: "Prochaine requ\xEAte",
      samples: "\xC9chantillons",
      source: "Source",
      estimated: "Estimation",
      unavailable: "Estimation indisponible",
      reason: {
        insufficient_samples: "Moins de 3 \xE9chantillons valides",
        no_model: "Aucune requ\xEAte au mod\xE8le enregistr\xE9e pour le moment",
        no_input: "Aucune donn\xE9e de contexte pour le moment",
        price_unavailable: "Le tableau des prix est incomplet",
        no_session: "Aucune session pour le moment",
        samples_unavailable: "Historique indisponible",
        disabled: "L\u2019estimation est d\xE9sactiv\xE9e"
      }
    },
    source: {
      same_model_same_task: "M\xEAme mod\xE8le \xB7 m\xEAme type de t\xE2che",
      same_model_fallback: "M\xEAme mod\xE8le \xB7 autres t\xE2ches"
    },
    estimatedNotice: "Estimation locale, pas une facture du fournisseur",
    priceIncomplete: "Budget en argent indisponible : le tableau des prix est incomplet. Renseignez les prix ou passez au budget en jetons.",
    lastError: "\xC9chec de la v\xE9rification du budget ; la t\xE2che d\u2019origine continue. La protection budg\xE9taire est temporairement indisponible.",
    events: "\xC9v\xE9nements de budget",
    eventsHelp: "Stock\xE9s localement uniquement, limit\xE9s aux 1000 derni\xE8res lignes. Les avertissements, garde-fous, d\xE9cisions et modifications de param\xE8tres sont enregistr\xE9s.",
    eventsEmpty: "Aucun \xE9v\xE9nement de budget pour le moment",
    eventsHeader: {
      time: "Heure",
      event: "\xC9v\xE9nement",
      detail: "Action"
    },
    event: {
      warn: "Avertissement \xE0 80 %",
      gate: "Garde-fou en attente",
      pause: "T\xE2che mise en pause",
      downgrade: "Continuer avec un niveau inf\xE9rieur",
      continue_once: "Continuer une fois",
      over_limit: "D\xE9passement r\xE9el",
      budget_changed: "Budget modifi\xE9",
      check_error: "Erreur de v\xE9rification du budget"
    },
    settings: "Param\xE8tres du budget",
    settingsHelp: "Le garde-fou est d\xE9sactiv\xE9 par d\xE9faut ; une fois d\xE9sactiv\xE9, le comportement de la version 1.4.0 est imm\xE9diatement r\xE9tabli. Les budgets en jetons n\u2019ont pas besoin de prix ; les budgets en argent n\xE9cessitent des prix complets. Un champ vide signifie illimit\xE9 pour ce p\xE9rim\xE8tre.",
    enable: "Activer le budget",
    unitLabel: "Unit\xE9 du budget",
    unitHelp: "Les jetons utilisent les totaux d\u2019utilisation existants, saisis en M (1 = 1 M) ; l\u2019affichage s\u2019adapte automatiquement en k / M / Md. L\u2019argent utilise le tableau des prix actuel. Choisissez une seule unit\xE9 ; elles ne sont jamais m\xE9lang\xE9es.",
    limit: {
      day: "Limite quotidienne",
      session: "Limite de la session en cours",
      task: "Limite de la t\xE2che en cours"
    },
    limitHelp: "Chaque p\xE9rim\xE8tre peut rester vide. Activer le garde-fou n\xE9cessite au moins une limite ; vide ne signifie pas z\xE9ro.",
    warnEnabled: "Avertissement \xE0 80 %",
    estimateEnabled: "Estimation de la prochaine requ\xEAte",
    save: "Enregistrer",
    saving: "Enregistrement\u2026",
    reset: "R\xE9tablir les valeurs par d\xE9faut",
    resetDone: "Valeurs par d\xE9faut r\xE9tablies",
    savedOk: "Enregistr\xE9",
    error: {
      noLimit: "D\xE9finissez au moins une limite de budget avant d\u2019activer le garde-fou",
      invalidNumber: "Une limite de budget doit \xEAtre un nombre sup\xE9rieur ou \xE9gal \xE0 0, ou rester vide",
      invalid: "Param\xE8tres de budget invalides",
      save: "\xC9chec de l\u2019enregistrement des param\xE8tres de budget",
      load: "\xC9chec du chargement des donn\xE9es de budget"
    },
    gate: {
      title: "La prochaine \xE9tape d\xE9passerait le budget pour {scope}",
      used: "Utilis\xE9",
      limit: "Limite",
      remaining: "Restant",
      estimate: "Estimation de cette \xE9tape",
      reserved: "Les requ\xEAtes simultan\xE9es ont r\xE9serv\xE9 {amount}",
      pause: "Mettre la t\xE2che en pause",
      pauseHint: "Arr\xEAte la prochaine requ\xEAte au mod\xE8le ; aucune reprise automatique",
      downgrade: "Continuer avec un niveau inf\xE9rieur",
      downgradeHint: "T\xE2ches AUTO uniquement ; {from} \u2192 {to}, prochaine \xE9tape seulement",
      once: "Continuer une fois",
      onceHint: "Autoriser cette requ\xEAte seulement ; v\xE9rification \xE0 nouveau avant la suivante",
      later: "Fermer et d\xE9cider plus tard",
      resumeUnavailable: "Cette session ne peut pas reprendre automatiquement : mettez-la en pause, puis renvoyez manuellement.",
      actionFailed: "\xC9chec de l\u2019action : {message}",
      resumedOnce: "Autoris\xE9 une fois ; le budget est v\xE9rifi\xE9 \xE0 nouveau avant l\u2019\xE9tape suivante",
      resumedDowngrade: "Niveau abaiss\xE9 d\u2019un cran pour la prochaine \xE9tape ; AUTO r\xE9tablit ensuite son effort",
      paused: "Mise en pause ; aucune requ\xEAte au mod\xE8le ne sera envoy\xE9e pour l\u2019\xE9tape suivante",
      close: "Fermer"
    },
    usage: {
      title: "D\xE9tails de l\u2019utilisation de la session",
      total: "Jetons officiels de la session",
      input: "Entr\xE9e cumul\xE9e",
      cacheHit: "Succ\xE8s du cache",
      billable: "Entr\xE9e facturable",
      output: "Sortie",
      compressed: "\xC9conomis\xE9 par compression",
      context: "Contexte actuel"
    },
    usageHelp: "Totaux officiels de la projection de session, m\xEAme source que la barre inf\xE9rieure : jetons officiels de la session = entr\xE9e cumul\xE9e (hors cache + lecture cache + \xE9criture cache) + sortie.",
    topbar: {
      day: "Budget du jour",
      session: "Budget de la session",
      task: "Budget de la t\xE2che"
    }
  },
  "live.peak": "Heures pleines",
  "live.offpeak": "Heures creuses",
  "live.periodHelp": "DeepSeek facture les heures pleines selon l\u2019heure de P\xE9kin : de 09:00 \xE0 12:00 et de 14:00 \xE0 18:00 en semaine (= UTC 01:00-04:00 / 06:00-10:00) ; tout le reste est en heures creuses.",
  "live.toggle": "D\xE9velopper ou r\xE9duire les d\xE9tails d\u2019utilisation",
  "detour.title": "Garde-fou anti-d\xE9rive",
  "detour.enable": "Activer le garde-fou anti-d\xE9rive",
  "detour.status.off": "D\xE9sactiv\xE9",
  "detour.status.ok": "Normal",
  "detour.status.warn": "Avertissement",
  "detour.status.gate": "Bloqu\xE9",
  "detour.steps": "\xC9tapes de ce tour",
  "detour.idle": "Aucun progr\xE8s",
  "detour.repeat": "Action r\xE9p\xE9t\xE9e",
  "detour.turn": "Tour",
  "detour.limitSteps": "Limite d\u2019\xE9tapes",
  "detour.limitIdle": "Limite sans progr\xE8s",
  "detour.limitRepeat": "Limite de r\xE9p\xE9tition",
  "detour.warn": "Avertir",
  "detour.gate": "Bloquer",
  "detour.savedOk": "Enregistr\xE9",
  "detour.reason.step_budget": "Budget d\u2019\xE9tapes d\xE9pass\xE9",
  "detour.reason.no_progress": "Aucun progr\xE8s",
  "detour.reason.repeated_action": "Action r\xE9p\xE9t\xE9e",
  "detour.gate.title": "D\xE9rive d\xE9tect\xE9e",
  "detour.gate.steps": "\xC9tapes de ce tour",
  "detour.gate.pause": "Mettre la t\xE2che en pause",
  "detour.gate.once": "Continuer une fois",
  overviewPage: {
    usageHelp: "{label} = entr\xE9e hors cache {input} + lecture cache {cache} + sortie {output} = {total} (m\xEAme base que l\u2019utilisation officielle de la session)",
    unknownDirectory: "R\xE9pertoire inconnu",
    tip: {
      tokens: "{date} : {value}",
      call: "{date} : {value} appels"
    },
    sessionWithLabel: "Cette session \xB7 {label}",
    currentSessionFallback: "la session affich\xE9e sur cette page",
    help: {
      sessionUsage: "Utilisation de jetons pour cette session ({name})",
      taskUsage: "Utilisation de jetons pour cette t\xE2che",
      todayUsage: "Utilisation de jetons aujourd\u2019hui",
      allTimeUsage: "Utilisation de jetons depuis le d\xE9but",
      cacheHitRate: "Lecture cache \xF7 (lecture cache + entr\xE9e hors cache) ; correspond au pourcentage de la bande d\u2019\xE9tat officielle.",
      calls: "Nombre de requ\xEAtes dans le p\xE9rim\xE8tre actuel ({range}).",
      input: "\xAB Entr\xE9e hors cache \xBB officielle : jetons r\xE9ellement envoy\xE9s sans toucher le cache.",
      cacheRead: "\xAB Lecture cache \xBB officielle : entr\xE9e ayant touch\xE9 le cache (peu co\xFBteuse, mais toujours compt\xE9e dans l\u2019utilisation des jetons).",
      output: "\xAB Sortie \xBB officielle : jetons g\xE9n\xE9r\xE9s par le mod\xE8le.",
      cost: "Estim\xE9 \xE0 partir du tableau des prix dans les param\xE8tres, pas une facture en direct ; affiche \xAB Prix non configur\xE9 \xBB lorsqu\u2019aucun prix n\u2019est d\xE9fini."
    },
    label: {
      allTime: "Depuis le d\xE9but",
      cacheHitRate: "Taux de succ\xE8s du cache",
      calls: "Appels au mod\xE8le",
      input: "Entr\xE9e hors cache",
      cacheRead: "Lecture cache",
      output: "Sortie",
      cost: "Co\xFBt estim\xE9",
      dailyTokens: "Utilisation quotidienne des jetons",
      dailyCalls: "Appels quotidiens"
    },
    callSuffix: "{value} appels",
    callsSuffix: "{value} appels",
    panel: {
      auto: "Raisonnement AUTO",
      benefit: "Estimation des \xE9conomies",
      trend: "Utilisation quotidienne",
      models: "Part des mod\xE8les",
      projects: "Classement des projets",
      tasks: "Classement des t\xE2ches"
    },
    days: {
      "7": "7 jours",
      "30": "30 jours"
    },
    aria: {
      panel: "Panneaux de vue d\u2019ensemble",
      days: "Jours",
      range: "P\xE9rim\xE8tre"
    },
    trend: {
      collapse: "R\xE9duire",
      expand: "D\xE9velopper"
    }
  },
  benefitPage: {
    scenario: {
      conservative: "Conservateur (mesur\xE9)",
      neutral: "Neutre (\xE9v\xE9nements mesur\xE9s \xD7 r\xE9utilisation mesur\xE9e)",
      optimistic: "Plafond optimiste (inclut les estimations en octets)"
    },
    basis: {
      conservative: "Enregistrement mesur\xE9",
      neutral: "Projection \xE0 partir des enregistrements mesur\xE9s",
      optimistic: "Projection (davantage d\u2019hypoth\xE8ses)"
    },
    real: {
      title: "Performances mesur\xE9es actuelles",
      help: "Toutes les valeurs proviennent des usage_records et tool_results de ce plugin : consomm\xE9 = entr\xE9e hors cache + lecture cache + sortie.\nLes \xAB \xC9conomies de compression mesur\xE9es \xBB ne comptent que la compression des r\xE9sultats d\u2019outils avec des estimations officielles de jetons avant et apr\xE8s, ayant r\xE9ellement pris effet (mode=on).",
      sessionConsumed: "Consomm\xE9 cette session",
      sessionConsumedHelp: "Consommation r\xE9elle de cette session (sous-agents inclus) : {consumed} jetons sur {calls} requ\xEAtes.",
      realSaved: "\xC9conomies de compression mesur\xE9es",
      compressionEvents: "{count} compressions effectives",
      realSavedHelp: "Jetons \xE9conomis\xE9s par les \xE9v\xE9nements de compression mesur\xE9s dans cette session, pour lesquels les estimations officielles de jetons avant et apr\xE8s \xE9taient disponibles.",
      input: "Entr\xE9e hors cache",
      inputHelp: "Jetons d\u2019entr\xE9e hors cache issus de l\u2019utilisation r\xE9elle de l\u2019API.",
      cacheRead: "Lecture cache",
      cacheReadHelp: "Jetons de lecture cache issus de l\u2019utilisation r\xE9elle de l\u2019API ; ils sont factur\xE9s, ce ne sont pas des \xE9conomies.",
      output: "Sortie du mod\xE8le",
      outputHelp: "Jetons de sortie issus de l\u2019utilisation r\xE9elle de l\u2019API.",
      corpusLine: "Corpus complet : {calls} requ\xEAtes / {consumed} jetons consomm\xE9s ; \xE9conomies mesur\xE9es : {saved} jetons ({events} \xE9v\xE9nements) ;\nplus {bytesEvents} anciennes compressions uniquement en octets ({bytes} o), non incluses dans la valeur mesur\xE9e."
    },
    table: {
      scenario: "Sc\xE9nario",
      basis: "Base",
      savedPerM: "\xC9conomis\xE9 par million consomm\xE9",
      ratio: "Taux d\u2019\xE9conomies",
      cost: "Co\xFBt estim\xE9 \xE9conomis\xE9"
    },
    money: "CNY {value}",
    perMillion: {
      title: "\xC9conomies estim\xE9es par million de jetons",
      help: "Sur la base de 1 000 000 de jetons consomm\xE9s, projette les \xE9conomies en jetons et en co\xFBt selon trois sc\xE9narios (co\xFBt valoris\xE9 au prix de lecture cache de 0,5 CNY par million de jetons ; une estimation, pas une facture).",
      same: "Les trois sc\xE9narios sont identiques pour cet \xE9chantillon : la base de donn\xE9es ne contient que des \xE9v\xE9nements avec estimations officielles de jetons avant et apr\xE8s ; aucune ancienne compression uniquement en octets n\u2019est disponible.",
      factor: "Facteur de conversion : {ratio} jetons/octet mesur\xE9 (\xE0 partir de {events} \xE9v\xE9nements de compression mesur\xE9s avec estimations officielles)."
    },
    projects: {
      title: "Co\xFBt et \xE9conomies projet\xE9s (sc\xE9nario neutre)",
      help: "L\u2019utilisation de r\xE9f\xE9rence privil\xE9gie de vrais \xE9chantillons locaux de projets ; les grands projets SaaS n\u2019ont pas d\u2019\xE9chantillon r\xE9el et utilisent une projection par fourchette. Les \xE9conomies sont valoris\xE9es au prix de lecture cache de 0,5 CNY par million de jetons.",
      colScale: "Taille du projet",
      colBefore: "Sans ControlX",
      colAfter: "Avec ControlX",
      colNeutral: "\xC9conomies (neutre)",
      colOptimistic: "\xC9conomies (plafond optimiste)",
      basisReal: "\xC9chantillon mesur\xE9",
      basisExtrapolated: "Projection",
      typical: "(typique {value})",
      costSub: "(CNY {value})",
      sources: "Sources : ",
      sourceSeparator: " ; "
    }
  },
  apiError: {
    INVALID_PARAM: "Param\xE8tre invalide",
    PAYLOAD_TOO_LARGE: "Corps de la requ\xEAte trop volumineux",
    INVALID_JSON: "Le corps de la requ\xEAte n\u2019est pas un JSON valide",
    INVALID_BODY: "Corps de la requ\xEAte invalide",
    MISSING_PARAM: "Param\xE8tre obligatoire manquant",
    CACHE_UNAVAILABLE: "Service de cache d\u2019outils indisponible",
    CONTEXT_UNAVAILABLE: "Service d\u2019analyse du contexte indisponible",
    TASK_SERVICE_UNAVAILABLE: "Service des t\xE2ches indisponible",
    PROJECT_SERVICE_UNAVAILABLE: "Service des projets indisponible",
    INVALID_URL: "URL de la requ\xEAte invalide",
    AUTO_UNAVAILABLE: "Service AUTO indisponible",
    NOT_FOUND: "Introuvable",
    BUDGET_UNAVAILABLE: "Service de budget indisponible",
    DETOUR_UNAVAILABLE: "Service du garde-fou anti-d\xE9rive indisponible",
    METHOD_NOT_ALLOWED: "M\xE9thode non autoris\xE9e",
    INVALID_RANGE: "P\xE9riode invalide",
    BUDGET_NO_LIMIT: "Aucune limite de budget d\xE9finie",
    BUDGET_SAVE_FAILED: "\xC9chec de l\u2019enregistrement des param\xE8tres de budget",
    DETOUR_SAVE_FAILED: "\xC9chec de l\u2019enregistrement des param\xE8tres du garde-fou anti-d\xE9rive",
    DOWNGRADE_UNAVAILABLE: "Abaissement de niveau indisponible",
    GATE_NOT_FOUND: "Ce garde-fou n\u2019est plus actif",
    INVALID_ACTION: "Action non prise en charge",
    INVALID_BUDGET: "Param\xE8tres de budget invalides",
    INVALID_DETOUR: "Param\xE8tres du garde-fou anti-d\xE9rive invalides",
    RESOLVE_FAILED: "\xC9chec de la r\xE9solution du garde-fou",
    RESUME_FAILED: "\xC9chec de la reprise",
    RESUME_UNAVAILABLE: "Reprise indisponible",
    FORBIDDEN: "Interdit",
    INTERNAL: "Erreur interne du plugin",
    HTTP_ERROR: "\xC9chec de la requ\xEAte (HTTP {status})",
    NETWORK: "R\xE9seau indisponible \u2014 v\xE9rifiez que le service local est en cours d\u2019ex\xE9cution",
    BAD_RESPONSE: "R\xE9ponse invalide du service"
  }
};

// locale/de.json
var de_default = {
  panel: {
    label: "ControlX",
    title: "ControlX \xB7 KI-Engine zur Ressourcenoptimierung",
    help: "ControlX \xFCberwacht die Token-Nutzung, w\xE4hlt die Reasoning-Stufe automatisch (AUTO), komprimiert und verwendet Tool-Ausgaben erneut und analysiert Kosten und Verschwendung. Alle Daten bleiben lokal.",
    localStatus: "Lokal"
  },
  tabs: {
    label: "Registerkarten",
    overview: "\xDCbersicht",
    calls: "Aufrufe",
    tasks: "Aufgaben",
    report: "Kostenanalyse",
    settings: "Einstellungen",
    cache: "Tool-Cache",
    context: "Kontextanalyse",
    budget: "Budget"
  },
  common: {
    all: "Alle",
    allTasks: "Alle Aufgaben",
    analysisOnly: "Schreibgesch\xFCtzt",
    callsShort: "Aufrufe",
    cancel: "Abbrechen",
    delete: "L\xF6schen",
    edit: "Bearbeiten",
    exportCsv: "CSV exportieren",
    help: "Hilfe",
    loading: "Wird geladen\u2026",
    next: "Weiter",
    noPrice: "Preis nicht konfiguriert",
    prev: "Zur\xFCck",
    refresh: "Aktualisieren",
    retry: "Erneut versuchen",
    rows: "Zeilen",
    save: "Speichern",
    saved: "Gespeichert",
    saving: "Wird gespeichert\u2026",
    sessions: "Sitzungen",
    unknown: "Unbekannt",
    untitled: "Unbenannte Aufgabe"
  },
  error: {
    generic: "Anfrage fehlgeschlagen, bitte erneut versuchen",
    network: "Netzwerk nicht verf\xFCgbar; bitte pr\xFCfen, ob der lokale Dienst l\xE4uft"
  },
  footer: {
    poweredBy: "Powered by ZHIRAI",
    copyright: "\xA9 2026 ZHIRAI Technology"
  },
  chart: {
    empty: "Noch keine Daten",
    trend: "Token-Verlauf",
    calls: "T\xE4gliche Aufrufe",
    share: "Anteilsdiagramm"
  },
  overview: {
    rangeLabel: "Bereich",
    range: {
      today: "Heute",
      session: "Sitzung",
      task: "Aufgabe",
      all: "Alle"
    },
    cards: {
      todayTokens: "Token heute",
      sessionTokens: "Sitzungs-Token",
      taskTokens: "Aufgaben-Token",
      cacheHitRate: "Cache-Trefferquote",
      missInput: "Cache-Miss-Eingabe",
      output: "Ausgabe-Token",
      calls: "Aufrufe",
      cost: "Gesch\xE4tzte Kosten",
      findings: "Befunde",
      allTime: "Token insgesamt"
    },
    help: {
      todayTokens: "Token insgesamt seit Mitternacht (Ortszeit), Summe der vier Kategorien.",
      sessionTokens: "Token insgesamt der aktiven Sitzung; fehlt eine Sitzungs-ID, wird die letzte Sitzung verwendet.",
      taskTokens: "Token insgesamt der letzten Runde (automatische Aufgabe).",
      cacheHitRate: "Cache-Trefferquote = Cache-Lese-Token \xF7 (Cache-Lese-Token + Cache-Miss-Eingabe).",
      missInput: "Token der Cache-Miss-Eingabe: der neu gesendete Teil, der keinen Cache-Treffer erzielt hat.",
      output: "Ausgabe-Token des Modells insgesamt; Reasoning-Token werden separat erfasst.",
      calls: "Anzahl der Modellaufrufe im Zeitraum (deduplizierte finale Datens\xE4tze je Runde/Schritt).",
      cost: "Lokal anhand der Preistabelle gesch\xE4tzt, keine echte Abrechnung. Ist kein Preis konfiguriert, wird statt 0 \u201EPreis nicht konfiguriert\u201C angezeigt.",
      findings: "Von Aufgaben im Zeitraum erzeugte Befunde (wiederholtes Lesen, wiederholter Build, \xFCberh\xF6hte Schrittzahl, Kostenanomalie, \u2026).",
      trend: "Tageswerte: Linie = Token insgesamt, Balken = Aufrufe. Zwischen 7 und 30 Tagen umschalten.",
      rankModels: "Token-Anteil nach Modell (Top 5).",
      rankProjects: "Token-Rangliste nach Projekt.",
      rankTasks: "Token-Rangliste nach Aufgabe; ein Klick auf eine Aufgabe \xF6ffnet deren Kostenbericht.",
      allTime: "Token insgesamt \xFCber den gesamten Verlauf, einschlie\xDFlich importierter Sitzungen aus dem Projektions-Cache."
    },
    trend: {
      title: "Verlauf",
      tokens: "Token-Verlauf",
      calls: "T\xE4gliche Aufrufe"
    },
    rank: {
      models: "Modellanteile",
      projects: "Projekt-Rangliste",
      tasks: "Aufgaben-Rangliste"
    },
    days: {
      "7": "7 Tage",
      "30": "30 Tage"
    },
    empty: "Noch keine Aufrufe \u2013 nach einem Modellaufruf erscheinen hier Daten",
    emptyRank: "Noch keine Ranglisten-Daten",
    importedSessions: "{n} historische Sitzungen importiert",
    auto: {
      title: "AUTO-Reasoning",
      help: "Vergleich von AUTO mit manuellen Aufrufen bei Token, Kosten und Erfolgsquote sowie die Verteilung der AUTO-Entscheidungen nach Reasoning-Stufe. Zeigt einen leeren Zustand, bis die Host-Endpunkte verf\xFCgbar sind."
    }
  },
  calls: {
    filter: {
      range: "Zeitraum",
      model: "Modell",
      task: "Aufgabe",
      flaggedOnly: "Nur auff\xE4llige"
    },
    range: {
      "7": "Letzte 7 Tage",
      "30": "Letzte 30 Tage",
      all: "Alle",
      today: "Heute"
    },
    table: {
      time: "Zeit",
      model: "Modell",
      task: "Aufgabe",
      missInput: "Cache-Miss",
      cacheRead: "Cache-Lesen",
      cacheWrite: "Cache-Schreiben",
      output: "Ausgabe",
      total: "Gesamt",
      cost: "Kosten",
      duration: "Dauer",
      flag: "Kennzeichen"
    },
    flagged: "Auff\xE4llig",
    normal: "OK",
    empty: "Noch keine Aufrufe erfasst \u2013 sie erscheinen nach dem n\xE4chsten Modellaufruf"
  },
  tasks: {
    filter: {
      type: "Aufgabentyp",
      status: "Status"
    },
    table: {
      name: "Aufgabe",
      project: "Projekt",
      type: "Typ",
      status: "Status",
      calls: "Aufrufe",
      missInput: "Cache-Miss",
      cacheRead: "Cache-Lesen",
      cacheWrite: "Cache-Schreiben",
      output: "Ausgabe",
      total: "Gesamt",
      cost: "Kosten",
      findings: "Befunde",
      started: "Begonnen",
      select: "Ausw\xE4hlen"
    },
    empty: "Noch keine Aufgaben \u2013 eine Unterhaltungsrunde erstellt automatisch eine",
    help: {
      subview: "Aufgaben und Projekte sind zwei Teilansichten derselben Registerkarte: Aufgaben entstehen je Runde, Projekte werden nach Arbeitsverzeichnis zusammengefasst. Das Wechseln der Teilansicht \xE4ndert nie die sieben Hauptregisterkarten.",
      create: "Aufgabe manuell anlegen: Der Name ist Pflicht, der Typ bestimmt die Baseline f\xFCr den Vergleich und die Sitzung ist standardm\xE4\xDFig die zuletzt aktive Sitzung.",
      merge: "Beim Zusammenf\xFChren werden die ausgew\xE4hlten Aufgaben zu einer zusammengefasst; Aufruf- und Kostenstatistiken werden ebenfalls zusammengef\xFChrt. Nur Aufgaben aus derselben Sitzung k\xF6nnen zusammengef\xFChrt werden."
    },
    subview: {
      tasks: "Aufgaben",
      projects: "Projekte"
    },
    newTask: "Neue Aufgabe",
    newTaskTitle: "Neue Aufgabe",
    newTaskName: "Aufgabenname",
    newTaskType: "Aufgabentyp",
    newTaskSession: "Sitzung",
    newTaskCreate: "Anlegen",
    created: "Aufgabe erstellt",
    merge: "Zusammenf\xFChren",
    mergeTitle: "Aufgaben zusammenf\xFChren",
    mergeName: "Name nach Zusammenf\xFChrung",
    mergeConfirm: "Zusammenf\xFChren",
    mergeSelected: "Ausgew\xE4hlte Aufgaben",
    mergeHint: "Mindestens zwei Aufgaben aus derselben Sitzung ausw\xE4hlen, um sie zusammenzuf\xFChren",
    merged: "Zusammengef\xFChrt",
    exportReport: "Bericht exportieren",
    selectOneForExport: "Vor dem Export genau eine Aufgabe ausw\xE4hlen",
    nameEmpty: "Name ist erforderlich",
    openDetail: "Aufgabendetails \xF6ffnen",
    subviewLabel: "Teilansicht",
    helpList: "Aufgaben entstehen je Runde. Typ und Status lassen sich direkt in der Tabelle bearbeiten; ein Klick auf eine Zeile \xF6ffnet den Detailbereich, und ausgew\xE4hlte Aufgaben k\xF6nnen zusammengef\xFChrt oder als Bericht exportiert werden."
  },
  status: {
    pending: "Ausstehend",
    running: "L\xE4uft",
    completed: "Abgeschlossen",
    paused: "Pausiert",
    failed: "Fehlgeschlagen"
  },
  type: {
    "simple-edit": "Einfache \xC4nderung",
    "normal-dev": "Normale Entwicklung",
    "complex-dev": "Komplexe Entwicklung",
    troubleshoot: "Fehlerbehebung",
    "project-analysis": "Projektanalyse"
  },
  finding: {
    repeated_read: "Datei mehrfach gelesen",
    repeated_tool: "Tool mehrfach aufgerufen",
    repeated_build: "Build wiederholt",
    repeated_test: "Testlauf wiederholt",
    repeated_deploy: "Deployment wiederholt",
    confirmation_rounds: "M\xF6gliche zus\xE4tzliche Best\xE4tigungsrunden",
    repeated_plan: "M\xF6gliche wiederholte Planung",
    repeated_summary: "M\xF6gliche wiederholte Zusammenfassung",
    step_inflation: "Schrittzahl \xFCber der Baseline",
    cache_hit_drop: "Cache-Trefferquote gesunken",
    task_cost_anomaly: "Kostenanomalie der Aufgabe"
  },
  severity: {
    info: "Info",
    warn: "Warnung",
    high: "Hoch"
  },
  report: {
    taskLabel: "Aufgabe",
    pickTask: "Aufgabe ausw\xE4hlen",
    empty: "Oben eine Aufgabe ausw\xE4hlen, um ihren Kostenbericht zu sehen",
    notFound: "F\xFCr diese Aufgabe liegen keine Kostendaten vor",
    metrics: {
      calls: "Aufrufe",
      tokens: "Token insgesamt",
      cost: "Gesch\xE4tzte Kosten",
      duration: "Dauer",
      steps: "Modellschritte",
      toolCalls: "Tool-Aufrufe"
    },
    percentile: {
      calls: "Aufruf-Perzentil",
      tokens: "Token-Perzentil"
    },
    help: {
      percentile: "Perzentil gegen\xFCber der Baseline desselben Aufgabentyps (0\u2013100, h\xF6her = teurer). Bleibt leer, wenn zu wenige Stichproben vorliegen.",
      baseline: "Median und p80 abgeschlossener Aufgaben mit demselben Projekt und Aufgabentyp. Unter 5 Stichproben wird keine Aussage getroffen.",
      findings: "Ergebnisse der reinen Leseanalyse: wiederholtes Lesen, wiederholte Builds/Tests, \xFCberh\xF6hte Schrittzahl, Cache-R\xFCckgang, Kostenanomalie usw. Jede Pr\xFCfung kann in den Einstellungen deaktiviert werden.",
      topCalls: "Die teuersten Modellaufrufe dieser Aufgabe mit dem Grund (gro\xDFe Eingabe / niedrige Cache-Trefferquote / gro\xDFe Ausgabe / Wiederholung).",
      suggestions: "Nur Empfehlungen, sie werden nie automatisch ausgef\xFChrt. Phase 1 greift nicht ein."
    },
    baseline: {
      metric: "Kennzahl",
      median: "Median",
      p80: "p80",
      samples: "Stichproben"
    },
    baselineInsufficient: "Zu wenige Stichproben f\xFCr eine Baseline-Aussage",
    baselineInsufficientShort: "Zu wenige Stichproben",
    interference: "Gleichzeitige Beeinflussung",
    findings: "Befunde",
    noFindings: "Keine Befunde",
    topCalls: {
      turn: "Runde/Schritt",
      reason: "Grund"
    },
    noCalls: "Keine Aufrufe",
    suggestions: "Empfehlungen",
    noSuggestions: "Keine Empfehlungen",
    baselineTitle: "Baseline",
    topCallsTitle: "Teuerste Aufrufe",
    auto: {
      title: "AUTO vs. manuell",
      help: "Token f\xFCr Eingabe / Ausgabe / Reasoning / Cache-Lesen, Kosten, Erfolgsquote der Aufgaben und durchschnittliche Token je Aufgabe, getrennt nach AUTO- und manuellem Modus. F\xFCr die Kosten ist die Preistabelle auf der Einstellungsseite n\xF6tig; ohne Preis wird \u201EPreis nicht konfiguriert\u201C angezeigt.",
      historyTitle: "Letzte AUTO-Entscheidungen",
      historyHelp: "Die letzten 20 AUTO-Entscheidungen: Sitzung, Runde/Schritt, Aktion, Stufenwechsel, Phase, Gr\xFCnde und ob sie angewendet wurden. Im reinen Beobachtungsmodus steht in der Spalte \u201EAngewendet\u201C \u201ENur aufgezeichnet\u201C.",
      globalHint: "Keine Aufgabe ausgew\xE4hlt: Unten folgt der globale AUTO-Vergleich"
    }
  },
  settings: {
    savedState: "Speicherstatus",
    notChanged: "Unver\xE4ndert",
    export: "CSV exportieren",
    reset: "Standardwerte wiederherstellen",
    resetConfirm: "Alle Einstellungen auf die Standardwerte zur\xFCcksetzen?",
    section: {
      capture: "Erfassung",
      analytics: "Analysen",
      thresholds: "Schwellenwerte",
      prices: "Preise",
      data: "Daten",
      compression: "Tool-Ausgabe-Cache",
      context: "Kontextanalyse",
      auto: "AUTO-Reasoning"
    },
    help: {
      capture: "Der Schalter f\xFCr die Erfassung steuert, ob die Nutzung aufgezeichnet wird. Der Beobachtungsmodus h\xE4lt die Analyse frei von Eingriffen. Das Belegtext-Limit begrenzt, wie viel Text Befunde aufbewahren d\xFCrfen.",
      analytics: "Jede Analyse kann einzeln deaktiviert werden; danach wird dieser Befundtyp nicht mehr erzeugt.",
      thresholds: "Numerische Schwellenwerte f\xFCr die Pr\xFCfungen; \xC4nderungen wirken sofort.",
      prices: "Die Preise der vier Kategorien je Anbieter + Modell konfigurieren. Die Einheit ist die Abrechnungseinheit (Standard: 1.000.000 Token). Kosten sind lokale Sch\xE4tzungen, keine echten Abrechnungen.",
      data: "Der Import aus dem Projektions-Cache ist schreibgesch\xFCtzt und \xE4ndert nie Sitzungen. Der CSV-Export enth\xE4lt ein UTF-8-BOM und eine Absicherung gegen Formelinjektion.",
      compression: "Lange Tool-Ergebnisse werden komprimiert und durch eine Zusammenfassung ersetzt, um Kontext-Token zu sparen. Ersetzungen werden ins Sitzungsprotokoll geschrieben (in der Historie sichtbar), w\xE4hrend das vollst\xE4ndige Original als lokaler Blob gespeichert bleibt und jederzeit wiederhergestellt werden kann. Der Beobachtungsmodus zeichnet auf und speichert, ohne zu ersetzen, was das Modell sieht. Phase 2 startet standardm\xE4\xDFig im Beobachtungsmodus.",
      context: "Nur erkennen, nie umschreiben. Analysiert doppelte Inhalte im aktuellen Kontext und sch\xE4tzt Einsparungen gegen\xFCber Risiken f\xFCr den KV-Cache; standardm\xE4\xDFig als Probelauf. Schwellenwerte und Risikofaktor steuern die Entscheidungen zu Kandidaten und Risiko; fehlt ein Preis, sch\xE4tzt das Cache-Lese-Verh\xE4ltnis die Risikokosten.",
      auto: "AUTO stuft die Aufgabenschwierigkeit nur anhand lokaler Ereignisse ein und ruft daf\xFCr nie ein Modell auf. Eine manuelle Stufenwahl beendet AUTO. Die Startstufe darf nur OFF/LOW sein, und es wird jeweils um eine Stufe erh\xF6ht; Umgebungsfehler (Pfad, Berechtigung, Abh\xE4ngigkeit, Netzwerk) f\xFChren nie zu einer Erh\xF6hung. Der reine Beobachtungsmodus zeichnet Entscheidungen auf, ohne die Stufe zu wechseln."
    },
    enabled: "Nutzung erfassen",
    observeOnly: "Nur beobachten",
    alertOnly: "Nur hinweisen",
    evidenceTextLimit: "Belegtext-Limit",
    analytics: {
      repeatedRead: "Datei mehrfach gelesen",
      repeatedTool: "Tool mehrfach aufgerufen",
      repeatedBuild: "Build wiederholt",
      repeatedTest: "Testlauf wiederholt",
      repeatedDeploy: "Deployment wiederholt",
      confirmationRounds: "Best\xE4tigungsrunden",
      repeatedPlan: "Wiederholte Planung",
      repeatedSummary: "Wiederholte Zusammenfassung",
      stepInflation: "\xDCberh\xF6hte Schrittzahl",
      cacheHitDrop: "Sinkende Cache-Trefferquote",
      taskCostAnomaly: "Kostenanomalie der Aufgabe"
    },
    thresholds: {
      repeatedReadCount: "Anzahl wiederholter Lesezugriffe",
      repeatedToolCount: "Anzahl wiederholter Tool-Aufrufe",
      repeatedCommandCount: "Anzahl wiederholter Befehle",
      confirmationMaxChars: "Max. Zeichen f\xFCr Best\xE4tigungen",
      confirmationRounds: "Best\xE4tigungsrunden",
      repeatedTextCount: "Anzahl wiederholter Texte",
      inflationFactor: "Faktor f\xFCr \xFCberh\xF6hte Schrittzahl",
      simpleEditCallCap: "Aufruflimit f\xFCr einfache \xC4nderungen",
      normalDevCallCap: "Aufruflimit f\xFCr normale Entwicklung",
      cacheDropFactor: "Faktor f\xFCr Cache-R\xFCckgang",
      costAnomalyFactor: "Faktor f\xFCr Kostenanomalie",
      minBaselineSamples: "Mindeststichproben f\xFCr Baseline"
    },
    auto: {
      on: "Aktiviert",
      off: "Deaktiviert",
      monitorBadge: "Nur beobachten",
      enabled: "AUTO-Reasoning aktivieren",
      includeSubagents: "Subagent-Sitzungen einbeziehen",
      monitorOnly: "Nur beobachten (aufzeichnen, nicht anwenden)",
      resetOnNewTurn: "Bei jeder neuen Aufgabe neu einstufen",
      initial: "Startstufe",
      initialHelp: "Startstufe von AUTO je Aufgabentyp festlegen. Nur OFF/LOW zul\xE4ssig: Eine Aufgabe startet nie mit HIGH/MAX. Die Startgrenze gilt f\xFCr alle Typen.",
      maxInitial: "Obergrenze der Startstufe",
      reasoningFailuresToEscalate: "Reasoning-Fehler bis zur Erh\xF6hung",
      filesForComplex: "Dateien f\xFCr komplexe Aufgabe",
      maxStepsWithoutProgress: "Max. Schritte ohne Fortschritt",
      maxEscalationsPerTask: "Max. Erh\xF6hungen je Aufgabe"
    },
    price: {
      provider: "Anbieter",
      model: "Modell",
      input: "Preis Cache-Miss",
      cacheRead: "Preis Cache-Lesen",
      cacheWrite: "Preis Cache-Schreiben",
      output: "Ausgabepreis",
      currency: "W\xE4hrung",
      unitTokens: "Token pro Einheit",
      effectiveAt: "G\xFCltig ab",
      actions: "Aktionen",
      add: "Preis hinzuf\xFCgen",
      invalid: "Anbieter und Modell sind erforderlich"
    },
    pricesEmpty: "Noch keine Preise \u2013 einen Preis hinzuf\xFCgen, um Kosten zu sch\xE4tzen",
    import: {
      button: "Projektions-Cache importieren",
      idle: "Nicht importiert",
      result: "Import abgeschlossen"
    },
    compression: {
      mode: "Modus",
      blobs: "Blobs",
      usage: "Belegung",
      missing: "Fehlend",
      statsIdle: "Speicherstatus wird geladen\u2026",
      minBytes: "Min. Bytes",
      selectiveBytes: "Schwelle f\xFCr selektive Zusammenfassung",
      smartBytes: "Schwelle f\xFCr intelligente Komprimierung",
      maxCacheMB: "Cache-Limit (MB)",
      ttlDays: "Aufbewahrungstage",
      type: {
        text: "Klartext",
        "build-log": "Build-Protokoll",
        "test-output": "Testausgabe",
        json: "JSON",
        xml: "XML",
        "file-list": "Dateiliste",
        "zip-list": "ZIP & sonstiger Text"
      },
      verify: "Pr\xFCfen",
      clear: "Cache leeren",
      verifyMissing: "fehlt",
      verifyOrphan: "verwaist",
      verifyMismatch: "Hash stimmt nicht \xFCberein",
      clearConfirm: "Gesamten Tool-Ausgabe-Cache leeren? Dies kann nicht r\xFCckg\xE4ngig gemacht werden.",
      cleared: "Geleert",
      storageIdle: "Nicht gepr\xFCft"
    },
    context: {
      mode: "Modus",
      modeNote: "Nur erkennen, nie umschreiben",
      minOccurrences: "Min. Vorkommen",
      minSurfaceNodes: "Min. sichtbare Knoten",
      maxCandidates: "Max. Kandidaten",
      riskFactor: "Risikofaktor",
      assumedCacheReadRatio: "Angenommenes Cache-Lese-Verh\xE4ltnis"
    }
  },
  cache: {
    cards: {
      entries: "Gecachte Ergebnisse",
      original: "Originalgr\xF6\xDFe",
      compressed: "Komprimierte Gr\xF6\xDFe",
      saved: "Gesch\xE4tzte Ersparnis"
    },
    help: {
      entries: "Anzahl aufgezeichneter Rohergebnisse von Tools (wiederholte Aufrufe z\xE4hlen einzeln; Deduplizierungs-Treffer werden separat gez\xE4hlt).",
      original: "Summe der Originalbytes aller gecachten Tool-Ausgaben.",
      compressed: "Summe der tats\xE4chlich auf die Festplatte geschriebenen komprimierten Bytes.",
      saved: "Gesch\xE4tzte Ersparnis = Originalgr\xF6\xDFe \u2212 komprimierte Gr\xF6\xDFe (Bytes und Prozent). Dies sch\xE4tzt den Speicherplatz, nicht die Abrechnungsersparnis.",
      table: "Gecachte Tool-Ausgaben, neueste zuerst. Ein Klick auf eine Zeile zeigt den Originaltext. \u201ENicht wiederherstellbar\u201C bedeutet, dass die Blob-Datei bereinigt wurde oder fehlt.",
      viewer: "Der Detailbereich liest den lokalen Original-Blob in 8-KB-Schritten und bl\xE4ttert mit Zur\xFCck/Weiter. Er ist schreibgesch\xFCtzt und \xE4ndert nie Sitzungen oder Cache-Inhalte."
    },
    dedupe: "Deduplizierungs-Treffer",
    missingWarn: "Fehlende Blobs",
    filter: {
      tool: "Tool",
      toolPlaceholder: "Nach Tool-Namen filtern",
      recoverable: "Wiederherstellbar",
      all: "Alle",
      recoverableOnly: "Wiederherstellbar",
      notRecoverable: "Nicht wiederherstellbar"
    },
    table: {
      tool: "Tool",
      original: "Original",
      compressed: "Komprimiert",
      compression: "Komprimierung",
      mode: "Modus",
      session: "Sitzung",
      time: "Zeit",
      recoverable: "Wiederherstellbar"
    },
    mode: {
      off: "Aus",
      observe: "Beobachten",
      on: "Automatisch komprimieren"
    },
    recoverable: {
      yes: "Wiederherstellbar",
      no: "Nicht wiederherstellbar"
    },
    empty: "Noch keine gecachten Tool-Ausgaben \u2013 eine gro\xDFe Tool-Ausgabe wird automatisch aufgezeichnet",
    openViewer: "Original \xF6ffnen",
    viewer: {
      title: "Tool-Ausgabe im Original",
      blobId: "Blob-ID",
      hash: "Hash",
      size: "Gr\xF6\xDFe",
      type: "Typ",
      tool: "Tool",
      session: "Sitzung",
      time: "Zeit",
      summary: "Zusammenfassung",
      summaryEmpty: "(Zusammenfassung erscheint nach dem Laden)",
      notRecoverable: "Der Original-Blob fehlt oder wurde bereinigt und kann daher nicht angezeigt werden.",
      emptyContent: "Dieser Abschnitt enth\xE4lt keinen anzuzeigenden Inhalt.",
      range: "Bereich",
      total: "Gesamt",
      prev: "Zur\xFCck",
      next: "Weiter",
      close: "Schlie\xDFen"
    }
  },
  context: {
    sessionLabel: "Sitzung",
    sessionDefault: "Zuletzt aktive Sitzung",
    refreshAnalysis: "Analyse aktualisieren",
    mode: {
      off: "Aus",
      "dry-run": "Nur erkennen (Dry-Run)"
    },
    readOnly: "Schreibgesch\xFCtzt",
    protected: "Gesch\xFCtzt",
    cards: {
      nodes: "Sichtbare Knoten",
      tokens: "Gesch\xE4tzte Token",
      candidates: "Kandidaten",
      savings: "M\xF6gliche Ersparnis",
      riskyHint: "riskant"
    },
    help: {
      page: "Nur erkennen, nie umschreiben. Diese Seite analysiert doppelte Inhalte und KV-Cache-Risiken im aktuellen Kontext und startet standardm\xE4\xDFig als Dry-Run. Das Umschreiben des Kontexts bricht den gecachten Pr\xE4fix, was meist mehr kostet als die eingesparten Token; deshalb bietet Phase 3 kein automatisches Umschreiben. \u201EDry-Run-Empfehlungen aufzeichnen\u201C schreibt Kandidaten nur in lokale Datens\xE4tze und ber\xFChrt nie die Sitzung.",
      nodes: "Sichtbare Knoten = Anzahl der Nachrichten oder Segmente im Anforderungskontext (system / developer / user / assistant / tool).",
      tokens: "Aus Zeichenzahlen gesch\xE4tzte Kontext-Token, keine offizielle Abrechnungsgr\xF6\xDFe.",
      candidates: "Entfernbare doppelte Inhaltseintr\xE4ge; ein contentHash muss den Schwellenwert f\xFCr Mindestvorkommen erreichen, um zu z\xE4hlen.",
      savings: "Gesch\xE4tzte Token-Ersparnis, wenn alle Kandidaten entfernt w\xFCrden; die Zusatzkosten eines ung\xFCltig werdenden KV-Caches werden nicht abgezogen.",
      composition: "Kontextanteile nach Rolle und Quelle. Gesch\xFCtzte Quellen (system / user / dsh-mnemon \u2026) werden nie zu Entfernungskandidaten.",
      candidateTable: "Ein Klick auf eine Kandidatenzeile zeigt, wo der Inhalt vorkommt (Runde / Schritt / seq / Token). Das Risiko-Abzeichen zeigt sicher / riskant / unbekannt samt Grund.",
      history: "Verlauf der aufgezeichneten Dry-Run-Empfehlungen. Nur lokale Aufzeichnung; es wird nie etwas umgeschrieben."
    },
    section: {
      composition: "Kontextzusammensetzung",
      candidates: "Doppelte Kandidaten",
      history: "Optimierungsverlauf"
    },
    roleBar: "Nach Rolle",
    sources: "Nach Quelle",
    role: {
      system: "System",
      developer: "Entwickler",
      user: "Benutzer",
      assistant: "Assistent",
      tool: "Tool"
    },
    kind: {
      "tool-result": "Tool-Ergebnis",
      "file-content": "Dateiinhalt"
    },
    table: {
      kind: "Art",
      subject: "Gegenstand",
      occurrences: "Vorkommen",
      removable: "Entfernbar",
      risk: "Cache-Risiko",
      advice: "Empfehlung"
    },
    risk: {
      safe: "Sicher",
      risky: "Riskant",
      unknown: "Unbekannt"
    },
    advice: {
      recommend: "Empfohlen",
      avoid: "Nicht empfohlen"
    },
    occ: {
      title: "Vorkommen",
      riskLine: "Risikogrund",
      seq: "Seq.",
      turn: "Runde",
      step: "Schritt",
      role: "Rolle",
      source: "Quelle",
      tokens: "Token",
      bytes: "Bytes",
      costLine: "Ersparnis / Zusatzkosten"
    },
    totalRows: "Gesamt",
    recordDryRun: "Dry-Run-Empfehlungen aufzeichnen",
    recordedNote: "{n} Empfehlungen aufgezeichnet",
    emptySession: "Diese Sitzung hat noch keinen analysierbaren Kontext \u2013 sende eine Runde und aktualisiere dann.",
    emptyCandidates: "Keine entfernbaren Duplikate gefunden",
    emptyHistory: "Noch keine Dry-Run-Aufzeichnungen \u2013 \xFCber die Schaltfl\xE4che oben eine anlegen",
    emptyComposition: "Noch keine Zusammensetzungsdaten",
    verified: "verifiziert",
    history: {
      time: "Zeit",
      type: "Typ",
      original: "Original",
      optimized: "Optimiert",
      savings: "Gesch\xE4tzte Ersparnis",
      cacheImpact: "Cache-Auswirkung",
      status: "Status"
    }
  },
  taskdetail: {
    title: "Aufgabendetails",
    help: "Dieser Bereich fasst die Kennzahlen der Aufgabe, die neun Zusammenfassungsfelder, die Aggregation von Schreibvorg\xE4ngen und Befehlen, Befunde und Aufrufdetails zusammen. \u201EAutomatisch erzeugt (lokal)\u201C bedeutet, dass der Text aus einem lokalen Entwurf stammt; mit dem Speichern wird daraus eine bearbeitete Version. Exporte lesen nur lokale Daten.",
    openReport: "Kostenanalyse",
    close: "Schlie\xDFen",
    notFound: "Aufgabe nicht gefunden oder keine Detaildaten vorhanden",
    name: "Aufgabenname",
    metrics: {
      calls: "Aufrufe",
      total: "Token insgesamt",
      cost: "Gesch\xE4tzte Kosten",
      duration: "Dauer"
    },
    buckets: {
      missInput: "Cache-Miss-Eingabe",
      cacheRead: "Cache-Lesen",
      cacheWrite: "Cache-Schreiben",
      output: "Ausgabe"
    },
    summary: "Aufgabenzusammenfassung",
    summaryHelp: "Die neun Zusammenfassungsfelder erfassen Ziel, Ergebnis und n\xE4chste Schritte der Aufgabe. Sie bleiben in der lokalen Datenbank und k\xF6nnen als JSON/Markdown/CSV exportiert werden; nichts wird ins Sitzungsprotokoll oder ins mnemon geschrieben.",
    autoDraft: "Automatisch erzeugt (lokal)",
    edited: "Bearbeitet",
    unsaved: "Ungespeichert",
    savedState: "Gespeichert",
    saved: "Zusammenfassung gespeichert",
    saveSummary: "Zusammenfassung speichern",
    writes: {
      tool: "Tool",
      target: "Ziel",
      command: "Befehl",
      count: "Anzahl"
    },
    helpWrites: "Aggregation der von dieser Aufgabe geschriebenen Dateien und ausgef\xFChrten Befehle, gruppiert nach Tool und Ziel, zur Pr\xFCfung des tats\xE4chlichen \xC4nderungsumfangs.",
    toolCalls: "Tool-Aufrufe",
    emptyWrites: "Noch keine Datei- oder Befehls\xE4nderungen",
    findings: "Befunde",
    helpFindings: "Ergebnisse der reinen Leseanalyse f\xFCr diese Aufgabe (wiederholtes Lesen, wiederholte Builds, \xFCberh\xF6hte Schrittzahl, Kostenanomalien \u2026).",
    emptyFindings: "Keine Befunde",
    calls: "Aufrufe (erste 50)",
    helpCalls: "Listet die Modellaufrufe dieser Aufgabe nach Zeit auf, bis zu 50 Zeilen. Die vollst\xE4ndige Liste steht in der Registerkarte \u201EAufrufe\u201C mit Filter auf die Aufgabe.",
    emptyCalls: "Keine Aufrufe",
    export: "Exportieren",
    writesTitle: "Schreibvorg\xE4nge / Befehle"
  },
  summary: {
    task: {
      objective: "Ziel",
      completed: "Erledigte Arbeit",
      decisions: "Wichtige Entscheidungen",
      files: "Ge\xE4nderte Dateien",
      apiChanges: "API-\xC4nderungen",
      tests: "Testergebnisse",
      pending: "Offene Punkte",
      nextSteps: "N\xE4chste Schritte",
      tokenStats: "Token-Nutzung"
    }
  },
  projects: {
    title: "Projekte",
    help: {
      list: "Projekte fassen Sitzungen und Aufgaben nach Arbeitsverzeichnis zusammen. Der Zusammenfassungsstatus zeigt, ob eine gespeicherte Version existiert; Entwurfsvorschl\xE4ge werden lokal erzeugt."
    },
    empty: "Noch keine Projekte \u2013 sie erscheinen nach der ersten Unterhaltung",
    open: "Projektzusammenfassung \xF6ffnen",
    table: {
      project: "Projektpfad",
      sessions: "Sitzungen",
      tasks: "Aufgaben",
      calls: "Aufrufe",
      tokens: "Token",
      cost: "Kosten",
      lastActivity: "Letzte Aktivit\xE4t",
      summary: "Zusammenfassung"
    },
    summary: {
      saved: "Gespeichert",
      draft: "Entwurf",
      none: "Keine Zusammenfassung"
    },
    editor: {
      title: "Projektzusammenfassung",
      help: "Die acht Abschnitte der Projektzusammenfassung werden lokal gespeichert, um Projektstand und Einschr\xE4nkungen festzuhalten. Entw\xFCrfe werden lokal erzeugt; beim Speichern einer bearbeiteten Version entsteht eine neue Version mit einer um eins erh\xF6hten Nummer, die den vorherigen Entwurf ersetzt. Nichts wird in mnemon oder ins Sitzungsprotokoll geschrieben.",
      close: "Schlie\xDFen",
      save: "Zusammenfassung speichern",
      savedNote: "Gespeichert",
      draftHint: "Dies sind lokal erzeugte Entwurfsvorschl\xE4ge; zum Erstellen einer Version speichern",
      draftSuggestions: "Entwurfsvorschl\xE4ge",
      applyDraft: "Alle Entw\xFCrfe \xFCbernehmen",
      helpDraft: "Entwurfsvorschl\xE4ge sind lokaler Referenztext; durch \xDCbernehmen werden die Abschnitte gef\xFCllt, gespeichert werden muss weiterhin."
    },
    section: {
      overview: "\xDCberblick",
      architecture: "Architektur",
      database: "Datenbank",
      apis: "Wichtige APIs",
      completed: "Abgeschlossene Module",
      status: "Aktueller Stand",
      pending: "Offene Punkte",
      constraints: "Benutzervorgaben"
    }
  },
  auto: {
    help: "AUTO-Reasoning: stuft jede Aufgabe anhand lokaler Signale ein und startet bei OFF/LOW; nur Reasoning-Fehler f\xFChren jeweils zu einer Erh\xF6hung um eine Stufe (OFF \u2192 LOW \u2192 HIGH \u2192 MAX), w\xE4hrend Umgebungsfehler (Pfad, Berechtigung, Abh\xE4ngigkeit, Netzwerk) nie zu einer Erh\xF6hung f\xFChren. Nur lokale Regeln, keine zus\xE4tzlichen Modellaufrufe; eine manuelle Stufenwahl beendet AUTO.",
    chipTitle: "AUTO-Status: Die Reasoning-Stufe folgt der Aufgabenschwierigkeit; eine manuelle Stufenwahl beendet AUTO",
    mode: {
      auto: "AUTO",
      manual: "Manuell",
      off: "Aus",
      unknown: "Unbekannt"
    },
    effort: {
      off: "Aus",
      low: "Niedrig",
      high: "Hoch",
      max: "Maximal"
    },
    effortShort: {
      off: "Aus",
      low: "Niedrig",
      high: "Hoch",
      max: "Maximal"
    },
    menu: {
      aria: "AUTO-Reasoning-Men\xFC \xF6ffnen",
      title: "AUTO-Reasoning",
      groupAuto: "Automatisch",
      auto: "AUTO",
      autoHint: "Stufe je Aufgabe automatisch w\xE4hlen; Erh\xF6hung nur bei Reasoning-Fehlern",
      manual: "Manuelle Stufe",
      decision: "Letzte Entscheidung",
      stage: "Phase",
      noDecision: "Noch keine Entscheidungen",
      unavailable: "AUTO-Dienst ist nicht bereit (Host-Endpunkte deaktiviert)",
      working: "Wird verarbeitet\u2026"
    },
    manualFallback: "AUTO wurde beendet, aber der offizielle Stufeneintrag ist nicht verf\xFCgbar; bitte die Stufe im Modellauswahlfeld best\xE4tigen.",
    manualFailed: "Das Beenden von AUTO ist fehlgeschlagen und der offizielle Stufeneintrag ist nicht verf\xFCgbar; bitte den Dienststatus pr\xFCfen.",
    estimated: "Gesch\xE4tzt",
    kpi: {
      saved: "Gespart",
      extra: "Mehrverbrauch",
      savedVsManual: "Gespart vs. manuell",
      extraVsManual: "Mehr vs. manuell",
      autoManual: "AUTO / manuell",
      savedHint: "Manuell \u2212 AUTO; positiv bedeutet, AUTO spart",
      savedHelp: "Unterschied bei den durchschnittlichen Token je Aufgabe (manuell \u2212 AUTO); positiv bedeutet, AUTO spart.",
      noBaseline: "Keine Baseline"
    },
    unavailable: "AUTO-Daten sind nicht bereit: Die Host-Endpunkte /auto/* sind noch nicht aktiviert.",
    action: {
      classify: "Einstufen",
      escalate: "Erh\xF6hen",
      hold: "Halten",
      reset: "Zur\xFCcksetzen",
      "manual-exit": "Manuell beenden",
      skip: "\xDCberspringen"
    },
    compare: {
      title: "AUTO vs. manuell",
      metric: "Kennzahl",
      tasks: "Aufgaben",
      calls: "Aufrufe",
      inputTokens: "Cache-Miss-Eingabe",
      cacheReadTokens: "Cache-Lesen",
      outputTokens: "Ausgabe",
      reasoningTokens: "Reasoning-Token",
      reasoningNote: "Reasoning-Token: Wenn verf\xFCgbar, den API-Wert verwenden; andernfalls aus Reasoning-Inhaltsbl\xF6cken sch\xE4tzen und als gesch\xE4tzt kennzeichnen.",
      estimatedSuffix: "(gesch\xE4tzt)",
      estimatedTitle: "Gesch\xE4tzter Wert: Die API hat keine Reasoning-Token zur\xFCckgegeben, daher aus Reasoning-Inhaltsbl\xF6cken gesch\xE4tzt (kein API-Wert).",
      groupUsage: "Nutzung",
      groupEfficiency: "Effizienz",
      totalHelp: "Vergleich der Token insgesamt zwischen AUTO und manuell. Die AUTO-Spalte tr\xE4gt ein Abzeichen \u201EGesch\xE4tzt\u201C, wenn gesch\xE4tzte Reasoning-Token enthalten sind.",
      callsHelp: "Anzahl der Aufrufe. Eine AUTO-Aufgabe kann mehrere Aufrufe umfassen, daher weicht dies von der Aufgabenanzahl ab.",
      successHint: "Abgeschlossen \xF7 alle Runden",
      tableTitle: "Kennzahlen",
      totalTokens: "Token insgesamt",
      cost: "Gesch\xE4tzte Kosten",
      successRate: "Erfolgsquote der Aufgaben",
      avgTokensPerTask: "\xD8 Token / Aufgabe",
      effortDistribution: "Verteilung der Reasoning-Stufen",
      noEffort: "Noch keine Daten zu Reasoning-Stufen",
      estimates: "Enth\xE4lt Sch\xE4tzwerte",
      decisionsUnit: "Entscheidungen",
      escalationsUnit: "Erh\xF6hungen"
    },
    history: {
      empty: "Noch keine AUTO-Entscheidungen",
      time: "Zeit",
      session: "Sitzung",
      task: "Aufgabe",
      action: "Aktion",
      effort: "Stufe",
      stage: "Phase",
      reason: "Grund",
      applied: "Angewendet",
      appliedYes: "Angewendet",
      appliedNo: "Nur aufgezeichnet"
    }
  },
  "live.today": "Heute",
  "live.session": "Sitzung",
  "live.saved": "Gespart (gesch\xE4tzt)",
  "live.savedCost": "Gesparte Kosten",
  "live.priceUnset": "Preis nicht festgelegt",
  "live.loadReference": "Referenzpreise laden",
  "live.referenceNone": "Kein passender Referenzpreis \u2013 bitte manuell in den Einstellungen festlegen",
  "live.hide": "Live-Leiste ausblenden",
  "live.hint": "Token-Manager-Panel \xF6ffnen",
  "live.loading": "\u2026",
  "live.calls": "Aufrufe",
  "live.sessionTokens": "Sitzung",
  "live.context": "Kontext",
  "live.ofWindow": "des Fensters",
  "live.compressMarker": "Komprimierungslinie (nur Hinweis): Dieses Plugin k\xFCrzt nie den Verlauf",
  "live.show": "Nutzungsleiste anzeigen",
  "auto.labelTagTitle": "AUTO w\xE4hlt die Reasoning-Stufe",
  brand: {
    zhName: "\u667A\u63A7\u5F15\u64CE",
    enName: "ControlX",
    tagline: "KI-Engine zur Ressourcenoptimierung",
    slogan: "KI kl\xFCger arbeiten lassen, nicht h\xE4rter."
  },
  "overview.scopeNote": "Der Geltungsbereich gilt nur f\xFCr die abgeleitete Zeile; laufende Summen bleiben sichtbar",
  "overview.trend.expand": "Ausklappen",
  "overview.trend.collapse": "Einklappen",
  "auto.inline.title": "AUTO: Reasoning-Stufe nach Aufgabenschwierigkeit w\xE4hlen (manuelle Stufen OFF/LOW/HIGH/MAX bleiben im Men\xFC)",
  "live.savedShort": "Gespart",
  "live.balance": "Guthaben",
  "live.metric.input": "Eingabe",
  "live.metric.compressed": "Gespart",
  "live.metric.cacheHit": "Cache",
  "live.metric.billable": "Abrechenbar",
  "live.metric.context": "Kontext",
  "live.noData": "Keine Daten",
  "live.zero": "0",
  "live.hint.input": "Summe der Eingabe-Token aller echten Anfragen in dieser Sitzung (inkl. Subagenten) aus der Nutzungsmeldung des Anbieters.",
  "live.hint.compressed": "Durch Tool-Ergebniskomprimierung entfernte Token, die tats\xE4chlich auf Modellanfragen angewendet wurde (offizieller Sch\xE4tzer).",
  "live.hint.cacheHit": "Vom Anbieter gemeldete Cache-Treffer-Eingabe-Token (cache_read_input_tokens); ohne Angabe werden keine Daten angezeigt.",
  "live.hint.billable": "Eingabe-Token zum Vollpreis = ungecachte Eingabe + Cache-Schreiben; Cache-Lesen wird separat zu einem niedrigeren Satz abgerechnet.",
  "live.hint.context": "Kontext-Token, die die n\xE4chste Anfrage senden wird, lokal mit dem offiziellen tokenMeter-Sch\xE4tzer berechnet.",
  "benefit.unavailable": "Nutzen-Sch\xE4tzung nicht verf\xFCgbar (Statistikdienst nicht bereit)",
  budget: {
    title: "Budget",
    help: "Ein Token- oder Kostenlimit festlegen. ControlX pr\xFCft vor der n\xE4chsten Modellanfrage und pausiert den Schritt am Budgetw\xE4chter, damit du entscheidest. Kosten werden lokal anhand der Preistabelle gesch\xE4tzt, nicht aus einer Anbieterabrechnung.",
    status: {
      off: "Aus",
      unset: "Kein Limit",
      ok: "OK",
      warn: "Warnung",
      gate: "Budgetw\xE4chter",
      unavailable: "Nicht verf\xFCgbar"
    },
    scope: {
      day: "heute",
      session: "diese Sitzung",
      task: "diese Aufgabe"
    },
    unit: {
      tokens: "Token (M)",
      money: "Geldbetrag"
    },
    todayLimit: "Budget heute",
    todayUsed: "Heute verbraucht",
    todayRemaining: "Heute verbleibend",
    nextEstimate: "Sch\xE4tzung n\xE4chste Anfrage",
    nextEstimateHelp: "Die Eingabe nutzt den aktuellen Kontext oder die letzte Nutzung; die Ausgabe nutzt den p50\u2013p80-Verlauf desselben Modells und Aufgabentyps. Bei weniger als 3 g\xFCltigen Stichproben wird \u2014 angezeigt. Es wird kein externes Modell aufgerufen.",
    progress: "Budgetverbrauch",
    progressHelp: "Heute wird um Mitternacht Ortszeit zur\xFCckgesetzt; diese Sitzung enth\xE4lt Subagenten; die Aufgabe beh\xE4lt ihre Zuordnung nach Pause und Fortsetzung am Budgetw\xE4chter. Jeder Geltungsbereich, der sein Limit erreicht, greift.",
    unlimited: "Unbegrenzt",
    unavailable: "Nicht verf\xFCgbar",
    line80: "80%-Warnung",
    line100: "100%-W\xE4chter",
    used: "Verbraucht",
    remaining: "Verbleibend",
    estimate: {
      input: "Eingabe",
      output: "Ausgabe",
      range: "N\xE4chste Anfrage",
      samples: "Stichproben",
      source: "Quelle",
      estimated: "Sch\xE4tzung",
      unavailable: "Sch\xE4tzung nicht verf\xFCgbar",
      reason: {
        insufficient_samples: "Weniger als 3 g\xFCltige Stichproben",
        no_model: "Noch kein Modellaufruf aufgezeichnet",
        no_input: "Noch keine Kontextdaten",
        price_unavailable: "Preistabelle ist unvollst\xE4ndig",
        no_session: "Noch keine Sitzung",
        samples_unavailable: "Verlauf nicht verf\xFCgbar",
        disabled: "Sch\xE4tzung ist deaktiviert"
      }
    },
    source: {
      same_model_same_task: "Gleiches Modell \xB7 gleicher Aufgabentyp",
      same_model_fallback: "Gleiches Modell \xB7 andere Aufgaben"
    },
    estimatedNotice: "Lokale Sch\xE4tzung, keine Anbieterabrechnung",
    priceIncomplete: "Geldbudget nicht verf\xFCgbar: Die Preistabelle ist unvollst\xE4ndig. Preise erg\xE4nzen oder auf Token-Budget umstellen.",
    lastError: "Budgetpr\xFCfung fehlgeschlagen; die urspr\xFCngliche Aufgabe l\xE4uft weiter. Der Budgetschutz ist vor\xFCbergehend nicht verf\xFCgbar.",
    events: "Budgetereignisse",
    eventsHelp: "Nur lokal gespeichert, auf die letzten 1000 Zeilen begrenzt. Warnungen, W\xE4chter, Entscheidungen und Einstellungs\xE4nderungen werden aufgezeichnet.",
    eventsEmpty: "Noch keine Budgetereignisse",
    eventsHeader: {
      time: "Zeit",
      event: "Ereignis",
      detail: "Aktion"
    },
    event: {
      warn: "80%-Warnung",
      gate: "W\xE4chter wartet",
      pause: "Aufgabe pausiert",
      downgrade: "Eine Stufe niedriger fortsetzen",
      continue_once: "Einmal fortsetzen",
      over_limit: "Tats\xE4chliche \xDCberschreitung",
      budget_changed: "Budget ge\xE4ndert",
      check_error: "Fehler bei Budgetpr\xFCfung"
    },
    settings: "Budgeteinstellungen",
    settingsHelp: "Der Budgetw\xE4chter ist standardm\xE4\xDFig aus; wenn er aus ist, gilt sofort wieder das Verhalten von 1.4.0. Token-Budgets ben\xF6tigen keine Preise; Geldbudgets erfordern vollst\xE4ndige Preise. Leer bedeutet unbegrenzt f\xFCr diesen Geltungsbereich.",
    enable: "Budget aktivieren",
    unitLabel: "Budgeteinheit",
    unitHelp: "Token nutzen bestehende Nutzungssummen, eingegeben in M (1 = 1M); die Anzeige skaliert automatisch mit K / M / B. Geldbetr\xE4ge verwenden die aktuelle Preistabelle. Eine Einheit w\xE4hlen; sie werden nie gemischt.",
    limit: {
      day: "Tageslimit",
      session: "Limit f\xFCr aktuelle Sitzung",
      task: "Limit f\xFCr aktuelle Aufgabe"
    },
    limitHelp: "Jeder Geltungsbereich kann leer bleiben. Zum Aktivieren des Budgetw\xE4chters ist mindestens ein Limit erforderlich; leer ist nicht null.",
    warnEnabled: "80%-Warnung",
    estimateEnabled: "Sch\xE4tzung der n\xE4chsten Anfrage",
    save: "Speichern",
    saving: "Wird gespeichert\u2026",
    reset: "Standardwerte wiederherstellen",
    resetDone: "Standardwerte wiederhergestellt",
    savedOk: "Gespeichert",
    error: {
      noLimit: "Vor dem Aktivieren des Budgetw\xE4chters mindestens ein Budgetlimit festlegen",
      invalidNumber: "Ein Budgetlimit muss eine Zahl gr\xF6\xDFer oder gleich 0 oder leer sein",
      invalid: "Ung\xFCltige Budgeteinstellungen",
      save: "Budgeteinstellungen konnten nicht gespeichert werden",
      load: "Budgetdaten konnten nicht geladen werden"
    },
    gate: {
      title: "Der n\xE4chste Schritt w\xFCrde das Budget f\xFCr {scope} \xFCberschreiten",
      used: "Verbraucht",
      limit: "Limit",
      remaining: "Verbleibend",
      estimate: "Sch\xE4tzung f\xFCr diesen Schritt",
      reserved: "Gleichzeitige Anfragen haben {amount} reserviert",
      pause: "Aufgabe pausieren",
      pauseHint: "Die n\xE4chste Modellanfrage stoppen; keine automatische Fortsetzung",
      downgrade: "Eine Stufe niedriger fortsetzen",
      downgradeHint: "Nur AUTO-Aufgaben; {from} \u2192 {to}, nur f\xFCr den n\xE4chsten Schritt",
      once: "Einmal fortsetzen",
      onceHint: "Nur diese Anfrage zulassen; vor der n\xE4chsten erneut pr\xFCfen",
      later: "Schlie\xDFen und sp\xE4ter entscheiden",
      resumeUnavailable: "Diese Sitzung kann nicht automatisch fortgesetzt werden: pausieren und dann manuell erneut senden.",
      actionFailed: "Aktion fehlgeschlagen: {message}",
      resumedOnce: "Einmal zugelassen; das Budget wird vor dem n\xE4chsten Schritt erneut gepr\xFCft",
      resumedDowngrade: "F\xFCr den n\xE4chsten Schritt um eine Stufe gesenkt; AUTO stellt danach seine Reasoning-Stufe wieder her",
      paused: "Pausiert; f\xFCr den n\xE4chsten Schritt wird keine Modellanfrage gesendet",
      close: "Schlie\xDFen"
    },
    usage: {
      title: "Nutzungsdetails der Sitzung",
      total: "Offizielle Sitzungs-Token",
      input: "Kumulierte Eingabe",
      cacheHit: "Cache-Treffer",
      billable: "Abrechenbare Eingabe",
      output: "Ausgabe",
      compressed: "Durch Komprimierung gespart",
      context: "Aktueller Kontext"
    },
    usageHelp: "Offizielle Summen der Sitzungsprojektion, dieselbe Quelle wie die untere Leiste: offizielle Sitzungs-Token = kumulierte Eingabe (ungecacht + Cache-Lesen + Cache-Schreiben) + Ausgabe.",
    topbar: {
      day: "Budget heute",
      session: "Sitzungsbudget",
      task: "Aufgabenbudget"
    }
  },
  "live.peak": "Spitze",
  "live.offpeak": "Nebenzeit",
  "live.periodHelp": "DeepSeek rechnet Spitzenzeiten nach Pekinger Zeit ab: werktags 09:00\u201312:00 und 14:00\u201318:00 Uhr (= UTC 01:00\u201304:00 / 06:00\u201310:00); alles andere sind Nebenzeit.",
  "live.toggle": "Nutzungsdetails ein- oder ausklappen",
  "detour.title": "Umwegschutz",
  "detour.enable": "Umwegschutz aktivieren",
  "detour.status.off": "Aus",
  "detour.status.ok": "Normal",
  "detour.status.warn": "Warnung",
  "detour.status.gate": "Blockiert",
  "detour.steps": "Schritte in dieser Runde",
  "detour.idle": "Kein Fortschritt",
  "detour.repeat": "Wiederholte Aktion",
  "detour.turn": "Runde",
  "detour.limitSteps": "Schrittlimit",
  "detour.limitIdle": "Limit ohne Fortschritt",
  "detour.limitRepeat": "Wiederholungslimit",
  "detour.warn": "Warnen",
  "detour.gate": "Blockieren",
  "detour.savedOk": "Gespeichert",
  "detour.reason.step_budget": "Schrittbudget \xFCberschritten",
  "detour.reason.no_progress": "Kein Fortschritt",
  "detour.reason.repeated_action": "Wiederholte Aktion",
  "detour.gate.title": "Umweg erkannt",
  "detour.gate.steps": "Schritte in dieser Runde",
  "detour.gate.pause": "Aufgabe pausieren",
  "detour.gate.once": "Einmal fortsetzen",
  overviewPage: {
    usageHelp: "{label} = ungecachte Eingabe {input} + Cache-Lesen {cache} + Ausgabe {output} = {total} (gleiche Grundlage wie die offizielle Sitzungsnutzung)",
    unknownDirectory: "Unbekanntes Verzeichnis",
    tip: {
      tokens: "{date}: {value}",
      call: "{date}: {value} Aufrufe"
    },
    sessionWithLabel: "Diese Sitzung \xB7 {label}",
    currentSessionFallback: "die auf dieser Seite angezeigte Sitzung",
    help: {
      sessionUsage: "Token-Nutzung dieser Sitzung ({name})",
      taskUsage: "Token-Nutzung dieser Aufgabe",
      todayUsage: "Token-Nutzung heute",
      allTimeUsage: "Token-Nutzung \xFCber den gesamten Verlauf",
      cacheHitRate: "Cache-Lesen \xF7 (Cache-Lesen + ungecachte Eingabe); entspricht dem Prozentsatz in der offiziellen Statusleiste.",
      calls: "Anzahl der Anfragen im aktuellen Geltungsbereich ({range}).",
      input: "Offizielle \u201Eungecachte Eingabe\u201C: Token, die tats\xE4chlich ohne Cache-Treffer gesendet wurden.",
      cacheRead: "Offizielles \u201ECache-Lesen\u201C: Eingabe mit Cache-Treffer (g\xFCnstig, z\xE4hlt aber zur Token-Nutzung).",
      output: "Offizielle \u201EAusgabe\u201C: vom Modell erzeugte Token.",
      cost: "Anhand der Preistabelle in den Einstellungen gesch\xE4tzt, keine Live-Abrechnung; wenn kein Preis festgelegt ist, wird \u201EPreis nicht konfiguriert\u201C angezeigt."
    },
    label: {
      allTime: "Gesamter Verlauf",
      cacheHitRate: "Cache-Trefferquote",
      calls: "Modellaufrufe",
      input: "Ungecachte Eingabe",
      cacheRead: "Cache-Lesen",
      output: "Ausgabe",
      cost: "Gesch\xE4tzte Kosten",
      dailyTokens: "T\xE4gliche Token-Nutzung",
      dailyCalls: "T\xE4gliche Aufrufe"
    },
    callSuffix: "{value} Aufrufe",
    callsSuffix: "{value} Aufrufe",
    panel: {
      auto: "AUTO-Reasoning",
      benefit: "Ersparnissch\xE4tzung",
      trend: "T\xE4gliche Nutzung",
      models: "Modellanteile",
      projects: "Projekt-Rangliste",
      tasks: "Aufgaben-Rangliste"
    },
    days: {
      "7": "7 Tage",
      "30": "30 Tage"
    },
    aria: {
      panel: "\xDCbersichtsbereiche",
      days: "Tage",
      range: "Geltungsbereich"
    },
    trend: {
      collapse: "Einklappen",
      expand: "Ausklappen"
    }
  },
  benefitPage: {
    scenario: {
      conservative: "Konservativ (gemessen)",
      neutral: "Neutral (gemessene Ereignisse \xD7 gemessene Wiederverwendung)",
      optimistic: "Optimistische Obergrenze (einschlie\xDFlich bytebasierter Sch\xE4tzungen)"
    },
    basis: {
      conservative: "Gemessener Datensatz",
      neutral: "Hochrechnung aus gemessenen Datens\xE4tzen",
      optimistic: "Hochrechnung (mehr Annahmen)"
    },
    real: {
      title: "Aktuell gemessene Leistung",
      help: "Alle Werte stammen aus usage_records und tool_results dieses Plugins: Verbrauch = ungecachte Eingabe + Cache-Lesen + Ausgabe.\n\u201EGemessene Komprimierungseinsparung\u201C z\xE4hlt nur Tool-Ergebniskomprimierungen mit offiziellen Token-Sch\xE4tzungen vor und nach der Komprimierung, die tats\xE4chlich wirksam geworden sind (mode=on).",
      sessionConsumed: "In dieser Sitzung verbraucht",
      sessionConsumedHelp: "Tats\xE4chlicher Verbrauch dieser Sitzung (inkl. Subagenten): {consumed} Token bei {calls} Anfragen.",
      realSaved: "Gemessene Komprimierungseinsparung",
      compressionEvents: "{count} wirksame Komprimierungen",
      realSavedHelp: "Token, die durch gemessene Komprimierungsereignisse in dieser Sitzung eingespart wurden, bei denen vorher und nachher offizielle Token-Sch\xE4tzungen vorlagen.",
      input: "Ungecachte Eingabe",
      inputHelp: "Ungecachte Eingabe-Token aus der tats\xE4chlichen API-Nutzung.",
      cacheRead: "Cache-Lesen",
      cacheReadHelp: "Cache-Lese-Token aus der tats\xE4chlichen API-Nutzung; diese werden abgerechnet und sind keine Einsparung.",
      output: "Modellausgabe",
      outputHelp: "Ausgabe-Token aus der tats\xE4chlichen API-Nutzung.",
      corpusLine: "Gesamtkorpus: {calls} Anfragen / {consumed} Token verbraucht; gemessene Einsparung {saved} Token ({events} Ereignisse);\nzus\xE4tzlich {bytesEvents} alte, rein bytebasierte Komprimierungen ({bytes} B), die nicht in den gemessenen Wert eingehen."
    },
    table: {
      scenario: "Szenario",
      basis: "Grundlage",
      savedPerM: "Einsparung je 1M Verbrauch",
      ratio: "Einsparquote",
      cost: "Gesch\xE4tzte Kosteneinsparung"
    },
    money: "CNY {value}",
    perMillion: {
      title: "Gesch\xE4tzte Ersparnis je 1 Mio. Token",
      help: "Basierend auf 1.000.000 verbrauchten Token werden Einsparungen bei Token und Kosten in drei Szenarien hochgerechnet (Kosten bewertet zum Cache-Lese-Preis von 0,5 CNY je Million Token; eine Sch\xE4tzung, keine Abrechnung).",
      same: "Alle drei Szenarien sind f\xFCr diese Stichprobe identisch: Die Datenbank enth\xE4lt nur Ereignisse mit offiziellen Token-Sch\xE4tzungen vorher und nachher; rein bytebasierte Altkomprimierungen liegen nicht vor.",
      factor: "Umrechnungsfaktor: gemessene {ratio} Token/Byte (aus {events} gemessenen Komprimierungsereignissen mit offiziellen Sch\xE4tzungen)."
    },
    projects: {
      title: "Hochgerechnete Kosten und Einsparungen (neutrales Szenario)",
      help: "F\xFCr die Baseline-Nutzung werden echte lokale Projektstichproben bevorzugt; gro\xDFe SaaS-Projekte haben keine echte Stichprobe und verwenden eine Bandbreiten-Hochrechnung. Einsparungen werden zum Cache-Lese-Preis von 0,5 CNY je Million Token bewertet.",
      colScale: "Projektgr\xF6\xDFe",
      colBefore: "Ohne ControlX",
      colAfter: "Mit ControlX",
      colNeutral: "Einsparung (neutral)",
      colOptimistic: "Einsparung (optimistische Obergrenze)",
      basisReal: "Gemessene Stichprobe",
      basisExtrapolated: "Hochrechnung",
      typical: "(typisch {value})",
      costSub: "(CNY {value})",
      sources: "Quellen: ",
      sourceSeparator: "; "
    }
  },
  apiError: {
    INVALID_PARAM: "Ung\xFCltiger Parameter",
    PAYLOAD_TOO_LARGE: "Anfragetext zu gro\xDF",
    INVALID_JSON: "Anfragetext ist kein g\xFCltiges JSON",
    INVALID_BODY: "Ung\xFCltiger Anfragetext",
    MISSING_PARAM: "Erforderlicher Parameter fehlt",
    CACHE_UNAVAILABLE: "Tool-Cache-Dienst nicht verf\xFCgbar",
    CONTEXT_UNAVAILABLE: "Kontextanalyse-Dienst nicht verf\xFCgbar",
    TASK_SERVICE_UNAVAILABLE: "Aufgabendienst nicht verf\xFCgbar",
    PROJECT_SERVICE_UNAVAILABLE: "Projektdienst nicht verf\xFCgbar",
    INVALID_URL: "Ung\xFCltige Anfrage-URL",
    AUTO_UNAVAILABLE: "AUTO-Dienst nicht verf\xFCgbar",
    NOT_FOUND: "Nicht gefunden",
    BUDGET_UNAVAILABLE: "Budgetdienst nicht verf\xFCgbar",
    DETOUR_UNAVAILABLE: "Umwegschutz-Dienst nicht verf\xFCgbar",
    METHOD_NOT_ALLOWED: "Methode nicht zul\xE4ssig",
    INVALID_RANGE: "Ung\xFCltiger Bereich",
    BUDGET_NO_LIMIT: "Kein Budgetlimit festgelegt",
    BUDGET_SAVE_FAILED: "Budgeteinstellungen konnten nicht gespeichert werden",
    DETOUR_SAVE_FAILED: "Umwegschutz-Einstellungen konnten nicht gespeichert werden",
    DOWNGRADE_UNAVAILABLE: "Herabstufung nicht verf\xFCgbar",
    GATE_NOT_FOUND: "Dieser W\xE4chter ist nicht mehr aktiv",
    INVALID_ACTION: "Nicht unterst\xFCtzte Aktion",
    INVALID_BUDGET: "Ung\xFCltige Budgeteinstellungen",
    INVALID_DETOUR: "Ung\xFCltige Umwegschutz-Einstellungen",
    RESOLVE_FAILED: "W\xE4chterentscheidung fehlgeschlagen",
    RESUME_FAILED: "Fortsetzen fehlgeschlagen",
    RESUME_UNAVAILABLE: "Fortsetzen nicht verf\xFCgbar",
    FORBIDDEN: "Zugriff verweigert",
    INTERNAL: "Interner Plugin-Fehler",
    HTTP_ERROR: "Anfrage fehlgeschlagen (HTTP {status})",
    NETWORK: "Netzwerk nicht verf\xFCgbar \u2013 bitte pr\xFCfen, ob der lokale Dienst l\xE4uft",
    BAD_RESPONSE: "Ung\xFCltige Antwort vom Dienst"
  }
};

// locale/ru.json
var ru_default = {
  panel: {
    label: "ControlX",
    title: "ControlX \xB7 \u0434\u0432\u0438\u0436\u043E\u043A \u043E\u043F\u0442\u0438\u043C\u0438\u0437\u0430\u0446\u0438\u0438 AI-\u0440\u0435\u0441\u0443\u0440\u0441\u043E\u0432",
    help: "ControlX \u043E\u0442\u0441\u043B\u0435\u0436\u0438\u0432\u0430\u0435\u0442 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435 \u0442\u043E\u043A\u0435\u043D\u043E\u0432, \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438 \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442 \u0443\u0441\u0438\u043B\u0438\u0435 \u0440\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u044F (AUTO), \u0441\u0436\u0438\u043C\u0430\u0435\u0442 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442 \u0432\u044B\u0432\u043E\u0434 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432, \u0430 \u0442\u0430\u043A\u0436\u0435 \u0430\u043D\u0430\u043B\u0438\u0437\u0438\u0440\u0443\u0435\u0442 \u0437\u0430\u0442\u0440\u0430\u0442\u044B \u0438 \u043B\u0438\u0448\u043D\u0438\u0435 \u0440\u0430\u0441\u0445\u043E\u0434\u044B. \u0412\u0441\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0445\u0440\u0430\u043D\u044F\u0442\u0441\u044F \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E.",
    localStatus: "\u041B\u043E\u043A\u0430\u043B\u044C\u043D\u043E"
  },
  tabs: {
    label: "\u0412\u043A\u043B\u0430\u0434\u043A\u0438",
    overview: "\u041E\u0431\u0437\u043E\u0440",
    calls: "\u0412\u044B\u0437\u043E\u0432\u044B",
    tasks: "\u0417\u0430\u0434\u0430\u0447\u0438",
    report: "\u0410\u043D\u0430\u043B\u0438\u0437 \u0437\u0430\u0442\u0440\u0430\u0442",
    settings: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438",
    cache: "\u041A\u0435\u0448 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432",
    context: "\u0410\u043D\u0430\u043B\u0438\u0437 \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0430",
    budget: "\u0411\u044E\u0434\u0436\u0435\u0442"
  },
  common: {
    all: "\u0412\u0441\u0435",
    allTasks: "\u0412\u0441\u0435 \u0437\u0430\u0434\u0430\u0447\u0438",
    analysisOnly: "\u0422\u043E\u043B\u044C\u043A\u043E \u0447\u0442\u0435\u043D\u0438\u0435",
    callsShort: "\u0432\u044B\u0437.",
    cancel: "\u041E\u0442\u043C\u0435\u043D\u0430",
    delete: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
    edit: "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C",
    exportCsv: "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 CSV",
    help: "\u0421\u043F\u0440\u0430\u0432\u043A\u0430",
    loading: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026",
    next: "\u0414\u0430\u043B\u0435\u0435",
    noPrice: "\u0426\u0435\u043D\u0430 \u043D\u0435 \u0437\u0430\u0434\u0430\u043D\u0430",
    prev: "\u041D\u0430\u0437\u0430\u0434",
    refresh: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C",
    retry: "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C",
    rows: "\u0441\u0442\u0440.",
    save: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
    saved: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E",
    saving: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435\u2026",
    sessions: "\u0441\u0435\u0441.",
    unknown: "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E",
    untitled: "\u0417\u0430\u0434\u0430\u0447\u0430 \u0431\u0435\u0437 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044F"
  },
  error: {
    generic: "\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u043F\u0440\u043E\u0441\u0430, \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443",
    network: "\u0421\u0435\u0442\u044C \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430; \u043F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435, \u0437\u0430\u043F\u0443\u0449\u0435\u043D \u043B\u0438 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0441\u0435\u0440\u0432\u0438\u0441"
  },
  footer: {
    poweredBy: "\u0420\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043D\u0430 ZHIRAI",
    copyright: "\xA9 2026 ZHIRAI Technology"
  },
  chart: {
    empty: "\u0414\u0430\u043D\u043D\u044B\u0445 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442",
    trend: "\u0413\u0440\u0430\u0444\u0438\u043A \u0442\u043E\u043A\u0435\u043D\u043E\u0432",
    calls: "\u0413\u0440\u0430\u0444\u0438\u043A \u0432\u044B\u0437\u043E\u0432\u043E\u0432 \u043F\u043E \u0434\u043D\u044F\u043C",
    share: "\u041A\u0440\u0443\u0433\u043E\u0432\u0430\u044F \u0434\u0438\u0430\u0433\u0440\u0430\u043C\u043C\u0430"
  },
  overview: {
    rangeLabel: "\u041F\u0435\u0440\u0438\u043E\u0434",
    range: {
      today: "\u0421\u0435\u0433\u043E\u0434\u043D\u044F",
      session: "\u0421\u0435\u0441\u0441\u0438\u044F",
      task: "\u0417\u0430\u0434\u0430\u0447\u0430",
      all: "\u0412\u0441\u0435"
    },
    cards: {
      todayTokens: "\u0422\u043E\u043A\u0435\u043D\u044B \u0441\u0435\u0433\u043E\u0434\u043D\u044F",
      sessionTokens: "\u0422\u043E\u043A\u0435\u043D\u044B \u0441\u0435\u0441\u0441\u0438\u0438",
      taskTokens: "\u0422\u043E\u043A\u0435\u043D\u044B \u0437\u0430\u0434\u0430\u0447\u0438",
      cacheHitRate: "\u0414\u043E\u043B\u044F \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0439 \u0432 \u043A\u0435\u0448",
      missInput: "\u0412\u0445\u043E\u0434 \u0431\u0435\u0437 \u043A\u0435\u0448\u0430",
      output: "\u0412\u044B\u0445\u043E\u0434\u043D\u044B\u0435 \u0442\u043E\u043A\u0435\u043D\u044B",
      calls: "\u0412\u044B\u0437\u043E\u0432\u044B",
      cost: "\u041E\u0446\u0435\u043D\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C",
      findings: "\u041D\u0430\u0445\u043E\u0434\u043A\u0438",
      allTime: "\u0422\u043E\u043A\u0435\u043D\u044B \u0437\u0430 \u0432\u0441\u0451 \u0432\u0440\u0435\u043C\u044F"
    },
    help: {
      todayTokens: "\u0412\u0441\u0435\u0433\u043E \u0442\u043E\u043A\u0435\u043D\u043E\u0432 \u0441 \u043F\u043E\u043B\u0443\u043D\u043E\u0447\u0438 \u043F\u043E \u043C\u0435\u0441\u0442\u043D\u043E\u043C\u0443 \u0432\u0440\u0435\u043C\u0435\u043D\u0438 (\u0441\u0443\u043C\u043C\u0430 \u0447\u0435\u0442\u044B\u0440\u0451\u0445 \u043A\u043E\u0440\u0437\u0438\u043D).",
      sessionTokens: "\u0412\u0441\u0435\u0433\u043E \u0442\u043E\u043A\u0435\u043D\u043E\u0432 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0439 \u0441\u0435\u0441\u0441\u0438\u0438; \u0431\u0435\u0437 \u0443\u043A\u0430\u0437\u0430\u043D\u043D\u043E\u0433\u043E \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440\u0430 \u0441\u0435\u0441\u0441\u0438\u0438 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u0441\u0435\u0441\u0441\u0438\u044F.",
      taskTokens: "\u0412\u0441\u0435\u0433\u043E \u0442\u043E\u043A\u0435\u043D\u043E\u0432 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u0445\u043E\u0434\u0430 (\u0430\u0432\u0442\u043E\u0437\u0430\u0434\u0430\u0447\u0430).",
      cacheHitRate: "\u0414\u043E\u043B\u044F \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0439 \u0432 \u043A\u0435\u0448 = \u0442\u043E\u043A\u0435\u043D\u044B \u0447\u0442\u0435\u043D\u0438\u044F \u043A\u0435\u0448\u0430 \xF7 (\u0447\u0442\u0435\u043D\u0438\u0435 \u043A\u0435\u0448\u0430 + \u0432\u0445\u043E\u0434 \u0431\u0435\u0437 \u043A\u0435\u0448\u0430).",
      missInput: "\u0412\u0445\u043E\u0434\u043D\u044B\u0435 \u0442\u043E\u043A\u0435\u043D\u044B \u0431\u0435\u0437 \u043A\u0435\u0448\u0430: \u0432\u043D\u043E\u0432\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043D\u0430\u044F \u0447\u0430\u0441\u0442\u044C, \u043D\u0435 \u043F\u043E\u043F\u0430\u0432\u0448\u0430\u044F \u0432 \u043A\u0435\u0448 \u0437\u0430\u043F\u0440\u043E\u0441\u0430.",
      output: "\u0412\u0441\u0435\u0433\u043E \u0432\u044B\u0445\u043E\u0434\u043D\u044B\u0445 \u0442\u043E\u043A\u0435\u043D\u043E\u0432 \u043C\u043E\u0434\u0435\u043B\u0438; \u0442\u043E\u043A\u0435\u043D\u044B \u0440\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u044F \u0443\u0447\u0438\u0442\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E.",
      calls: "\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0432\u044B\u0437\u043E\u0432\u043E\u0432 \u043C\u043E\u0434\u0435\u043B\u0438 \u0437\u0430 \u043F\u0435\u0440\u0438\u043E\u0434 (\u0443\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u0438\u0442\u043E\u0433\u043E\u0432\u044B\u0435 \u0437\u0430\u043F\u0438\u0441\u0438 \u043F\u043E \u0445\u043E\u0434\u0443/\u0448\u0430\u0433\u0443).",
      cost: "\u041B\u043E\u043A\u0430\u043B\u044C\u043D\u0430\u044F \u043E\u0446\u0435\u043D\u043A\u0430 \u043F\u043E \u043F\u0440\u0430\u0439\u0441-\u043B\u0438\u0441\u0442\u0443, \u0430 \u043D\u0435 \u0440\u0435\u0430\u043B\u044C\u043D\u044B\u0439 \u0441\u0447\u0451\u0442. \u0415\u0441\u043B\u0438 \u0446\u0435\u043D\u0430 \u043D\u0435 \u0437\u0430\u0434\u0430\u043D\u0430, \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442\u0441\u044F \xAB\u0426\u0435\u043D\u0430 \u043D\u0435 \u0437\u0430\u0434\u0430\u043D\u0430\xBB \u0432\u043C\u0435\u0441\u0442\u043E 0.",
      findings: "\u041D\u0430\u0445\u043E\u0434\u043A\u0438, \u0432\u044B\u044F\u0432\u043B\u0435\u043D\u043D\u044B\u0435 \u0437\u0430\u0434\u0430\u0447\u0430\u043C\u0438 \u0437\u0430 \u043F\u0435\u0440\u0438\u043E\u0434 (\u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0435 \u0447\u0442\u0435\u043D\u0438\u0435, \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u0430\u044F \u0441\u0431\u043E\u0440\u043A\u0430, \u0440\u0430\u0437\u0434\u0443\u0432\u0430\u043D\u0438\u0435 \u0448\u0430\u0433\u043E\u0432, \u0430\u043D\u043E\u043C\u0430\u043B\u0438\u044F \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u0438, \u2026).",
      trend: "\u0414\u043D\u0435\u0432\u043D\u044B\u0435 \u0441\u0432\u043E\u0434\u043A\u0438: \u043B\u0438\u043D\u0438\u044F \u2014 \u0432\u0441\u0435\u0433\u043E \u0442\u043E\u043A\u0435\u043D\u043E\u0432, \u0441\u0442\u043E\u043B\u0431\u0446\u044B \u2014 \u0432\u044B\u0437\u043E\u0432\u044B. \u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u043C\u0435\u0436\u0434\u0443 7 \u0438 30 \u0434\u043D\u044F\u043C\u0438.",
      rankModels: "\u0414\u043E\u043B\u044F \u0442\u043E\u043A\u0435\u043D\u043E\u0432 \u043F\u043E \u043C\u043E\u0434\u0435\u043B\u044F\u043C (\u0442\u043E\u043F-5).",
      rankProjects: "\u0420\u0435\u0439\u0442\u0438\u043D\u0433 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u0432 \u043F\u043E \u0442\u043E\u043A\u0435\u043D\u0430\u043C.",
      rankTasks: "\u0420\u0435\u0439\u0442\u0438\u043D\u0433 \u0437\u0430\u0434\u0430\u0447 \u043F\u043E \u0442\u043E\u043A\u0435\u043D\u0430\u043C; \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u0437\u0430\u0434\u0430\u0447\u0443, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043E\u0442\u0447\u0451\u0442 \u043E \u0435\u0451 \u0437\u0430\u0442\u0440\u0430\u0442\u0430\u0445.",
      allTime: "\u0412\u0441\u0435\u0433\u043E \u0442\u043E\u043A\u0435\u043D\u043E\u0432 \u0437\u0430 \u0432\u0441\u044E \u0438\u0441\u0442\u043E\u0440\u0438\u044E, \u0432\u043A\u043B\u044E\u0447\u0430\u044F \u0441\u0435\u0441\u0441\u0438\u0438, \u0438\u043C\u043F\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0435 \u0438\u0437 \u043A\u0435\u0448\u0430 \u043F\u0440\u043E\u0435\u043A\u0446\u0438\u0439."
    },
    trend: {
      title: "\u0414\u0438\u043D\u0430\u043C\u0438\u043A\u0430",
      tokens: "\u0414\u0438\u043D\u0430\u043C\u0438\u043A\u0430 \u0442\u043E\u043A\u0435\u043D\u043E\u0432",
      calls: "\u0412\u044B\u0437\u043E\u0432\u044B \u043F\u043E \u0434\u043D\u044F\u043C"
    },
    rank: {
      models: "\u0414\u043E\u043B\u044F \u043C\u043E\u0434\u0435\u043B\u0435\u0439",
      projects: "\u0420\u0435\u0439\u0442\u0438\u043D\u0433 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u0432",
      tasks: "\u0420\u0435\u0439\u0442\u0438\u043D\u0433 \u0437\u0430\u0434\u0430\u0447"
    },
    days: {
      "7": "7 \u0434\u043D\u0435\u0439",
      "30": "30 \u0434\u043D\u0435\u0439"
    },
    empty: "\u0412\u044B\u0437\u043E\u0432\u043E\u0432 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u2014 \u0432\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u043E\u0434\u0438\u043D \u0432\u044B\u0437\u043E\u0432 \u043C\u043E\u0434\u0435\u043B\u0438, \u0438 \u0434\u0430\u043D\u043D\u044B\u0435 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0437\u0434\u0435\u0441\u044C",
    emptyRank: "\u0414\u0430\u043D\u043D\u044B\u0445 \u0434\u043B\u044F \u0440\u0435\u0439\u0442\u0438\u043D\u0433\u0430 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442",
    importedSessions: "\u0418\u043C\u043F\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u043E \u0438\u0441\u0442\u043E\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0441\u0435\u0441\u0441\u0438\u0439: {n}",
    auto: {
      title: "\u0420\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u0435 AUTO",
      help: "\u0421\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u0435 AUTO \u0441 \u0440\u0443\u0447\u043D\u044B\u043C \u0440\u0435\u0436\u0438\u043C\u043E\u043C \u043F\u043E \u0442\u043E\u043A\u0435\u043D\u0430\u043C, \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u0438 \u0438 \u0443\u0441\u043F\u0435\u0448\u043D\u043E\u0441\u0442\u0438, \u0430 \u0442\u0430\u043A\u0436\u0435 \u0440\u0430\u0441\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u0435 \u0443\u0441\u0438\u043B\u0438\u0439 \u0432 \u0440\u0435\u0448\u0435\u043D\u0438\u044F\u0445 AUTO. \u041F\u043E\u043A\u0430 \u044D\u043D\u0434\u043F\u043E\u0438\u043D\u0442\u044B \u0445\u043E\u0441\u0442\u0430 \u043D\u0435 \u0433\u043E\u0442\u043E\u0432\u044B, \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0430\u0435\u0442\u0441\u044F \u043F\u0443\u0441\u0442\u043E\u0435 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435."
    }
  },
  calls: {
    filter: {
      range: "\u041F\u0435\u0440\u0438\u043E\u0434",
      model: "\u041C\u043E\u0434\u0435\u043B\u044C",
      task: "\u0417\u0430\u0434\u0430\u0447\u0430",
      flaggedOnly: "\u0422\u043E\u043B\u044C\u043A\u043E \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u043D\u044B\u0435"
    },
    range: {
      "7": "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 7 \u0434\u043D\u0435\u0439",
      "30": "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 30 \u0434\u043D\u0435\u0439",
      all: "\u0412\u0441\u0435",
      today: "\u0421\u0435\u0433\u043E\u0434\u043D\u044F"
    },
    table: {
      time: "\u0412\u0440\u0435\u043C\u044F",
      model: "\u041C\u043E\u0434\u0435\u043B\u044C",
      task: "\u0417\u0430\u0434\u0430\u0447\u0430",
      missInput: "\u0411\u0435\u0437 \u043A\u0435\u0448\u0430",
      cacheRead: "\u0427\u0442\u0435\u043D\u0438\u0435 \u043A\u0435\u0448\u0430",
      cacheWrite: "\u0417\u0430\u043F\u0438\u0441\u044C \u043A\u0435\u0448\u0430",
      output: "\u0412\u044B\u0445\u043E\u0434",
      total: "\u0412\u0441\u0435\u0433\u043E",
      cost: "\u0421\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C",
      duration: "\u0414\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C",
      flag: "\u0424\u043B\u0430\u0433"
    },
    flagged: "\u0421 \u0444\u043B\u0430\u0433\u043E\u043C",
    normal: "\u041E\u041A",
    empty: "\u0412\u044B\u0437\u043E\u0432\u044B \u043F\u043E\u043A\u0430 \u043D\u0435 \u0437\u0430\u043F\u0438\u0441\u0430\u043D\u044B \u2014 \u043E\u043D\u0438 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E \u0432\u044B\u0437\u043E\u0432\u0430 \u043C\u043E\u0434\u0435\u043B\u0438"
  },
  tasks: {
    filter: {
      type: "\u0422\u0438\u043F \u0437\u0430\u0434\u0430\u0447\u0438",
      status: "\u0421\u0442\u0430\u0442\u0443\u0441"
    },
    table: {
      name: "\u0417\u0430\u0434\u0430\u0447\u0430",
      project: "\u041F\u0440\u043E\u0435\u043A\u0442",
      type: "\u0422\u0438\u043F",
      status: "\u0421\u0442\u0430\u0442\u0443\u0441",
      calls: "\u0412\u044B\u0437\u043E\u0432\u044B",
      missInput: "\u0411\u0435\u0437 \u043A\u0435\u0448\u0430",
      cacheRead: "\u0427\u0442\u0435\u043D\u0438\u0435 \u043A\u0435\u0448\u0430",
      cacheWrite: "\u0417\u0430\u043F\u0438\u0441\u044C \u043A\u0435\u0448\u0430",
      output: "\u0412\u044B\u0445\u043E\u0434",
      total: "\u0412\u0441\u0435\u0433\u043E",
      cost: "\u0421\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C",
      findings: "\u041D\u0430\u0445\u043E\u0434\u043A\u0438",
      started: "\u041D\u0430\u0447\u0430\u0442\u0430",
      select: "\u0412\u044B\u0431\u0440\u0430\u0442\u044C"
    },
    empty: "\u0417\u0430\u0434\u0430\u0447 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u2014 \u043E\u043D\u0430 \u0441\u043E\u0437\u0434\u0430\u0451\u0442\u0441\u044F \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438 \u043F\u0440\u0438 \u043A\u0430\u0436\u0434\u043E\u043C \u0445\u043E\u0434\u0435 \u0434\u0438\u0430\u043B\u043E\u0433\u0430",
    help: {
      subview: "\u0417\u0430\u0434\u0430\u0447\u0438 \u0438 \u041F\u0440\u043E\u0435\u043A\u0442\u044B \u2014 \u0434\u0432\u0430 \u043F\u043E\u0434\u0440\u0430\u0437\u0434\u0435\u043B\u0430 \u0432\u043D\u0443\u0442\u0440\u0438 \u043E\u0434\u043D\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0438: \u0437\u0430\u0434\u0430\u0447\u0438 \u0441\u043E\u0437\u0434\u0430\u044E\u0442\u0441\u044F \u043D\u0430 \u043A\u0430\u0436\u0434\u044B\u0439 \u0445\u043E\u0434, \u043F\u0440\u043E\u0435\u043A\u0442\u044B \u0433\u0440\u0443\u043F\u043F\u0438\u0440\u0443\u044E\u0442\u0441\u044F \u043F\u043E \u0440\u0430\u0431\u043E\u0447\u0435\u043C\u0443 \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u0443. \u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u043F\u043E\u0434\u0440\u0430\u0437\u0434\u0435\u043B\u043E\u0432 \u043D\u0435 \u043C\u0435\u043D\u044F\u0435\u0442 \u0441\u0435\u043C\u044C \u043E\u0441\u043D\u043E\u0432\u043D\u044B\u0445 \u0432\u043A\u043B\u0430\u0434\u043E\u043A.",
      create: "\u0421\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u0437\u0430\u0434\u0430\u0447\u0438 \u0432\u0440\u0443\u0447\u043D\u0443\u044E: \u0438\u043C\u044F \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E, \u0442\u0438\u043F \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u044F\u0435\u0442 \u0431\u0430\u0437\u0443 \u0434\u043B\u044F \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044F, \u0430 \u0441\u0435\u0441\u0441\u0438\u044F \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u2014 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u0430\u043A\u0442\u0438\u0432\u043D\u0430\u044F.",
      merge: "\u041F\u0440\u0438 \u043E\u0431\u044A\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0438 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435 \u0437\u0430\u0434\u0430\u0447\u0438 \u0441\u043B\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u0432 \u043E\u0434\u043D\u0443; \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u0432\u044B\u0437\u043E\u0432\u043E\u0432 \u0438 \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u0438 \u0442\u043E\u0436\u0435 \u043E\u0431\u044A\u0435\u0434\u0438\u043D\u044F\u0435\u0442\u0441\u044F. \u041E\u0431\u044A\u0435\u0434\u0438\u043D\u044F\u0442\u044C \u043C\u043E\u0436\u043D\u043E \u0442\u043E\u043B\u044C\u043A\u043E \u0437\u0430\u0434\u0430\u0447\u0438 \u043E\u0434\u043D\u043E\u0439 \u0441\u0435\u0441\u0441\u0438\u0438."
    },
    subview: {
      tasks: "\u0417\u0430\u0434\u0430\u0447\u0438",
      projects: "\u041F\u0440\u043E\u0435\u043A\u0442\u044B"
    },
    newTask: "\u041D\u043E\u0432\u0430\u044F \u0437\u0430\u0434\u0430\u0447\u0430",
    newTaskTitle: "\u041D\u043E\u0432\u0430\u044F \u0437\u0430\u0434\u0430\u0447\u0430",
    newTaskName: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0437\u0430\u0434\u0430\u0447\u0438",
    newTaskType: "\u0422\u0438\u043F \u0437\u0430\u0434\u0430\u0447\u0438",
    newTaskSession: "\u0421\u0435\u0441\u0441\u0438\u044F",
    newTaskCreate: "\u0421\u043E\u0437\u0434\u0430\u0442\u044C",
    created: "\u0417\u0430\u0434\u0430\u0447\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0430",
    merge: "\u041E\u0431\u044A\u0435\u0434\u0438\u043D\u0438\u0442\u044C",
    mergeTitle: "\u041E\u0431\u044A\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0437\u0430\u0434\u0430\u0447",
    mergeName: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043F\u043E\u0441\u043B\u0435 \u043E\u0431\u044A\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F",
    mergeConfirm: "\u041E\u0431\u044A\u0435\u0434\u0438\u043D\u0438\u0442\u044C",
    mergeSelected: "\u0412\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435 \u0437\u0430\u0434\u0430\u0447\u0438",
    mergeHint: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0434\u0432\u0435 \u0438\u043B\u0438 \u0431\u043E\u043B\u0435\u0435 \u0437\u0430\u0434\u0430\u0447 \u043E\u0434\u043D\u043E\u0439 \u0441\u0435\u0441\u0441\u0438\u0438 \u0434\u043B\u044F \u043E\u0431\u044A\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F",
    merged: "\u041E\u0431\u044A\u0435\u0434\u0438\u043D\u0435\u043D\u043E",
    exportReport: "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u043E\u0442\u0447\u0451\u0442\u0430",
    selectOneForExport: "\u0414\u043B\u044F \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0430 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0440\u043E\u0432\u043D\u043E \u043E\u0434\u043D\u0443 \u0437\u0430\u0434\u0430\u0447\u0443",
    nameEmpty: "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435",
    openDetail: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u043E\u0434\u0440\u043E\u0431\u043D\u043E\u0441\u0442\u0438 \u0437\u0430\u0434\u0430\u0447\u0438",
    subviewLabel: "\u041F\u043E\u0434\u0440\u0430\u0437\u0434\u0435\u043B",
    helpList: "\u0417\u0430\u0434\u0430\u0447\u0438 \u0441\u043E\u0437\u0434\u0430\u044E\u0442\u0441\u044F \u043D\u0430 \u043A\u0430\u0436\u0434\u044B\u0439 \u0445\u043E\u0434. \u0422\u0438\u043F \u0438 \u0441\u0442\u0430\u0442\u0443\u0441 \u043C\u043E\u0436\u043D\u043E \u043C\u0435\u043D\u044F\u0442\u044C \u043F\u0440\u044F\u043C\u043E \u0432 \u0442\u0430\u0431\u043B\u0438\u0446\u0435; \u0449\u0451\u043B\u043A\u043D\u0438\u0442\u0435 \u0441\u0442\u0440\u043E\u043A\u0443, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u0430\u043D\u0435\u043B\u044C \u043F\u043E\u0434\u0440\u043E\u0431\u043D\u043E\u0441\u0442\u0435\u0439, \u0430 \u0434\u043B\u044F \u043E\u0431\u044A\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u044F \u0438\u043B\u0438 \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0430 \u043E\u0442\u0447\u0451\u0442\u0430 \u043E\u0442\u043C\u0435\u0442\u044C\u0442\u0435 \u0437\u0430\u0434\u0430\u0447\u0438."
  },
  status: {
    pending: "\u041E\u0436\u0438\u0434\u0430\u0435\u0442",
    running: "\u0412\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442\u0441\u044F",
    completed: "\u0417\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0430",
    paused: "\u041F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0430",
    failed: "\u0421\u0431\u043E\u0439"
  },
  type: {
    "simple-edit": "\u041F\u0440\u043E\u0441\u0442\u043E\u0435 \u0440\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435",
    "normal-dev": "\u041E\u0431\u044B\u0447\u043D\u0430\u044F \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u043A\u0430",
    "complex-dev": "\u0421\u043B\u043E\u0436\u043D\u0430\u044F \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u043A\u0430",
    troubleshoot: "\u0414\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0430",
    "project-analysis": "\u0410\u043D\u0430\u043B\u0438\u0437 \u043F\u0440\u043E\u0435\u043A\u0442\u0430"
  },
  finding: {
    repeated_read: "\u041F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0435 \u0447\u0442\u0435\u043D\u0438\u0435 \u0444\u0430\u0439\u043B\u0430",
    repeated_tool: "\u041F\u043E\u0432\u0442\u043E\u0440\u043D\u044B\u0439 \u0432\u044B\u0437\u043E\u0432 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u0430",
    repeated_build: "\u041F\u043E\u0432\u0442\u043E\u0440\u043D\u0430\u044F \u0441\u0431\u043E\u0440\u043A\u0430",
    repeated_test: "\u041F\u043E\u0432\u0442\u043E\u0440\u043D\u044B\u0439 \u0437\u0430\u043F\u0443\u0441\u043A \u0442\u0435\u0441\u0442\u043E\u0432",
    repeated_deploy: "\u041F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0435 \u0440\u0430\u0437\u0432\u0451\u0440\u0442\u044B\u0432\u0430\u043D\u0438\u0435",
    confirmation_rounds: "\u0412\u043E\u0437\u043C\u043E\u0436\u043D\u044B \u043B\u0438\u0448\u043D\u0438\u0435 \u0440\u0430\u0443\u043D\u0434\u044B \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F",
    repeated_plan: "\u0412\u043E\u0437\u043C\u043E\u0436\u043D\u043E \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0435 \u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435",
    repeated_summary: "\u0412\u043E\u0437\u043C\u043E\u0436\u043D\u043E \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0435 \u043F\u043E\u0434\u0432\u0435\u0434\u0435\u043D\u0438\u0435 \u0438\u0442\u043E\u0433\u043E\u0432",
    step_inflation: "\u041F\u0440\u0435\u0432\u044B\u0448\u0435\u043D\u0438\u0435 \u0447\u0438\u0441\u043B\u0430 \u0448\u0430\u0433\u043E\u0432 \u043E\u0442\u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0431\u0430\u0437\u043E\u0432\u043E\u0433\u043E",
    cache_hit_drop: "\u0414\u043E\u043B\u044F \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0439 \u0432 \u043A\u0435\u0448 \u0441\u043D\u0438\u0437\u0438\u043B\u0430\u0441\u044C",
    task_cost_anomaly: "\u0410\u043D\u043E\u043C\u0430\u043B\u0438\u044F \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u0438 \u0437\u0430\u0434\u0430\u0447\u0438"
  },
  severity: {
    info: "\u0418\u043D\u0444\u043E",
    warn: "\u041F\u0440\u0435\u0434\u0443\u043F\u0440.",
    high: "\u0412\u044B\u0441\u043E\u043A\u0438\u0439"
  },
  report: {
    taskLabel: "\u0417\u0430\u0434\u0430\u0447\u0430",
    pickTask: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0437\u0430\u0434\u0430\u0447\u0443",
    empty: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0437\u0430\u0434\u0430\u0447\u0443 \u0432\u044B\u0448\u0435, \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u043E\u0442\u0447\u0451\u0442 \u043E \u0435\u0451 \u0437\u0430\u0442\u0440\u0430\u0442\u0430\u0445",
    notFound: "\u0414\u043B\u044F \u044D\u0442\u043E\u0439 \u0437\u0430\u0434\u0430\u0447\u0438 \u043D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u043E \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u0438",
    metrics: {
      calls: "\u0412\u044B\u0437\u043E\u0432\u044B",
      tokens: "\u0412\u0441\u0435\u0433\u043E \u0442\u043E\u043A\u0435\u043D\u043E\u0432",
      cost: "\u041E\u0446\u0435\u043D\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C",
      duration: "\u0414\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C",
      steps: "\u0428\u0430\u0433\u0438 \u043C\u043E\u0434\u0435\u043B\u0438",
      toolCalls: "\u0412\u044B\u0437\u043E\u0432\u044B \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432"
    },
    percentile: {
      calls: "\u041F\u0435\u0440\u0446\u0435\u043D\u0442\u0438\u043B\u044C \u0432\u044B\u0437\u043E\u0432\u043E\u0432",
      tokens: "\u041F\u0435\u0440\u0446\u0435\u043D\u0442\u0438\u043B\u044C \u0442\u043E\u043A\u0435\u043D\u043E\u0432"
    },
    help: {
      percentile: "\u041F\u0435\u0440\u0446\u0435\u043D\u0442\u0438\u043B\u044C \u043E\u0442\u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0431\u0430\u0437\u043E\u0432\u043E\u0439 \u043B\u0438\u043D\u0438\u0438 \u0442\u043E\u0433\u043E \u0436\u0435 \u0442\u0438\u043F\u0430 \u0437\u0430\u0434\u0430\u0447 (0\u2013100; \u0447\u0435\u043C \u0432\u044B\u0448\u0435, \u0442\u0435\u043C \u0434\u043E\u0440\u043E\u0436\u0435). \u041F\u0443\u0441\u0442\u043E, \u0435\u0441\u043B\u0438 \u0432\u044B\u0431\u043E\u0440\u043A\u0430 \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0430\u043B\u0430.",
      baseline: "\u041C\u0435\u0434\u0438\u0430\u043D\u0430 \u0438 p80 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u044B\u0445 \u0437\u0430\u0434\u0430\u0447 \u0442\u043E\u0433\u043E \u0436\u0435 \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u0438 \u0442\u0438\u043F\u0430. \u041F\u0440\u0438 \u0432\u044B\u0431\u043E\u0440\u043A\u0435 \u043C\u0435\u043D\u044C\u0448\u0435 5 \u0432\u044B\u0432\u043E\u0434\u043E\u0432 \u043D\u0435 \u0434\u0435\u043B\u0430\u0435\u0442\u0441\u044F.",
      findings: "\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B \u0430\u043D\u0430\u043B\u0438\u0437\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F \u0447\u0442\u0435\u043D\u0438\u044F: \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u044B\u0435 \u0447\u0442\u0435\u043D\u0438\u044F, \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u044B\u0435 \u0441\u0431\u043E\u0440\u043A\u0438/\u0442\u0435\u0441\u0442\u044B, \u0440\u0430\u0437\u0434\u0443\u0432\u0430\u043D\u0438\u0435 \u0448\u0430\u0433\u043E\u0432, \u043F\u0430\u0434\u0435\u043D\u0438\u0435 \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0439 \u0432 \u043A\u0435\u0448, \u0430\u043D\u043E\u043C\u0430\u043B\u0438\u0438 \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u0438 \u0438 \u0442. \u0434. \u041A\u0430\u0436\u0434\u0443\u044E \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 \u043C\u043E\u0436\u043D\u043E \u043E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445.",
      topCalls: "\u0421\u0430\u043C\u044B\u0435 \u0434\u043E\u0440\u043E\u0433\u0438\u0435 \u0432\u044B\u0437\u043E\u0432\u044B \u043C\u043E\u0434\u0435\u043B\u0438 \u0432 \u044D\u0442\u043E\u0439 \u0437\u0430\u0434\u0430\u0447\u0435 \u0441 \u0443\u043A\u0430\u0437\u0430\u043D\u0438\u0435\u043C \u043F\u0440\u0438\u0447\u0438\u043D\u044B (\u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0432\u0445\u043E\u0434 / \u043D\u0438\u0437\u043A\u043E\u0435 \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0435 \u0432 \u043A\u0435\u0448 / \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0432\u044B\u0445\u043E\u0434 / \u043F\u043E\u0432\u0442\u043E\u0440).",
      suggestions: "\u0422\u043E\u043B\u044C\u043A\u043E \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u0438, \u043E\u043D\u0438 \u043D\u0438\u043A\u043E\u0433\u0434\u0430 \u043D\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u044E\u0442\u0441\u044F \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438. \u0424\u0430\u0437\u0430 1 \u043D\u0435 \u0432\u043C\u0435\u0448\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0432 \u0440\u0430\u0431\u043E\u0442\u0443."
    },
    baseline: {
      metric: "\u041C\u0435\u0442\u0440\u0438\u043A\u0430",
      median: "\u041C\u0435\u0434\u0438\u0430\u043D\u0430",
      p80: "p80",
      samples: "\u0412\u044B\u0431\u043E\u0440\u043E\u043A"
    },
    baselineInsufficient: "\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u0434\u0430\u043D\u043D\u044B\u0445 \u0434\u043B\u044F \u0432\u044B\u0432\u043E\u0434\u0430 \u043F\u043E \u0431\u0430\u0437\u043E\u0432\u043E\u0439 \u043B\u0438\u043D\u0438\u0438",
    baselineInsufficientShort: "\u041C\u0430\u043B\u043E \u0434\u0430\u043D\u043D\u044B\u0445",
    interference: "\u041F\u0430\u0440\u0430\u043B\u043B\u0435\u043B\u044C\u043D\u043E\u0435 \u0432\u043C\u0435\u0448\u0430\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E",
    findings: "\u041D\u0430\u0445\u043E\u0434\u043A\u0438",
    noFindings: "\u041D\u0430\u0445\u043E\u0434\u043E\u043A \u043D\u0435\u0442",
    topCalls: {
      turn: "\u0425\u043E\u0434/\u0448\u0430\u0433",
      reason: "\u041F\u0440\u0438\u0447\u0438\u043D\u0430"
    },
    noCalls: "\u0412\u044B\u0437\u043E\u0432\u043E\u0432 \u043D\u0435\u0442",
    suggestions: "\u0420\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u0438",
    noSuggestions: "\u0420\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u0439 \u043D\u0435\u0442",
    baselineTitle: "\u0411\u0430\u0437\u043E\u0432\u0430\u044F \u043B\u0438\u043D\u0438\u044F",
    topCallsTitle: "\u0421\u0430\u043C\u044B\u0435 \u0434\u043E\u0440\u043E\u0433\u0438\u0435 \u0432\u044B\u0437\u043E\u0432\u044B",
    auto: {
      title: "AUTO \u0438 \u0440\u0443\u0447\u043D\u043E\u0439 \u0440\u0435\u0436\u0438\u043C",
      help: "\u0422\u043E\u043A\u0435\u043D\u044B \u0432\u0445\u043E\u0434\u0430, \u0432\u044B\u0445\u043E\u0434\u0430, \u0440\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u044F \u0438 \u0447\u0442\u0435\u043D\u0438\u044F \u043A\u0435\u0448\u0430, \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C, \u0443\u0441\u043F\u0435\u0448\u043D\u043E\u0441\u0442\u044C \u0437\u0430\u0434\u0430\u0447 \u0438 \u0441\u0440\u0435\u0434\u043D\u0435\u0435 \u0447\u0438\u0441\u043B\u043E \u0442\u043E\u043A\u0435\u043D\u043E\u0432 \u043D\u0430 \u0437\u0430\u0434\u0430\u0447\u0443 \u2014 \u0441 \u0440\u0430\u0437\u0434\u0435\u043B\u0435\u043D\u0438\u0435\u043C \u043F\u043E \u0440\u0435\u0436\u0438\u043C\u0443: AUTO \u0438\u043B\u0438 \u0440\u0443\u0447\u043D\u043E\u0439. \u0414\u043B\u044F \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u0438 \u043D\u0443\u0436\u0435\u043D \u043F\u0440\u0430\u0439\u0441-\u043B\u0438\u0441\u0442 \u043D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A; \u0431\u0435\u0437 \u0446\u0435\u043D\u044B \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442\u0441\u044F \xAB\u0426\u0435\u043D\u0430 \u043D\u0435 \u0437\u0430\u0434\u0430\u043D\u0430\xBB.",
      historyTitle: "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 \u0440\u0435\u0448\u0435\u043D\u0438\u044F AUTO",
      historyHelp: "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 20 \u0440\u0435\u0448\u0435\u043D\u0438\u0439 AUTO: \u0441\u0435\u0441\u0441\u0438\u044F, \u0445\u043E\u0434/\u0448\u0430\u0433, \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435, \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u0443\u0441\u0438\u043B\u0438\u044F, \u044D\u0442\u0430\u043F, \u043F\u0440\u0438\u0447\u0438\u043D\u044B \u0438 \u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u043E \u043B\u0438 \u0440\u0435\u0448\u0435\u043D\u0438\u0435. \u0412 \u0440\u0435\u0436\u0438\u043C\u0435 \u043D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u044F \u0432 \u043F\u043E\u043B\u0435 \xAB\u041F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u043E\xBB \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0430\u0435\u0442\u0441\u044F \xAB\u0422\u043E\u043B\u044C\u043A\u043E \u0437\u0430\u043F\u0438\u0441\u0430\u043D\u043E\xBB.",
      globalHint: "\u0417\u0430\u0434\u0430\u0447\u0430 \u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D\u0430: \u043D\u0438\u0436\u0435 \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u043E \u043E\u0431\u0449\u0435\u0435 \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u0435 AUTO"
    }
  },
  settings: {
    savedState: "\u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F",
    notChanged: "\u0411\u0435\u0437 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0439",
    export: "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 CSV",
    reset: "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438",
    resetConfirm: "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0432\u0441\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043A \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F\u043C \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E?",
    section: {
      capture: "\u0421\u0431\u043E\u0440 \u0434\u0430\u043D\u043D\u044B\u0445",
      analytics: "\u0410\u043D\u0430\u043B\u0438\u0437\u044B",
      thresholds: "\u041F\u043E\u0440\u043E\u0433\u0438",
      prices: "\u0426\u0435\u043D\u044B",
      data: "\u0414\u0430\u043D\u043D\u044B\u0435",
      compression: "\u041A\u0435\u0448 \u0432\u044B\u0432\u043E\u0434\u0430 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432",
      context: "\u0410\u043D\u0430\u043B\u0438\u0437 \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0430",
      auto: "\u0420\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u0435 AUTO"
    },
    help: {
      capture: "\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u044C \u0441\u0431\u043E\u0440\u0430 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u044F\u0435\u0442, \u0437\u0430\u043F\u0438\u0441\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043B\u0438 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435. \u0420\u0435\u0436\u0438\u043C \u043D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u044F \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442 \u0430\u043D\u0430\u043B\u0438\u0437 \u0431\u0435\u0437 \u0432\u043C\u0435\u0448\u0430\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430. \u041B\u0438\u043C\u0438\u0442 \u0434\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u044C\u0441\u0442\u0432 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0438\u0432\u0430\u0435\u0442 \u043E\u0431\u044A\u0451\u043C \u0442\u0435\u043A\u0441\u0442\u0430, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043C\u043E\u0433\u0443\u0442 \u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043D\u0430\u0445\u043E\u0434\u043A\u0438.",
      analytics: "\u041A\u0430\u0436\u0434\u044B\u0439 \u0430\u043D\u0430\u043B\u0438\u0437 \u043C\u043E\u0436\u043D\u043E \u043E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E; \u043F\u0440\u0438 \u043E\u0442\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0438 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0439 \u0442\u0438\u043F \u043D\u0430\u0445\u043E\u0434\u043E\u043A \u043D\u0435 \u0441\u043E\u0437\u0434\u0430\u0451\u0442\u0441\u044F.",
      thresholds: "\u0427\u0438\u0441\u043B\u043E\u0432\u044B\u0435 \u043F\u043E\u0440\u043E\u0433\u0438 \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043E\u043A; \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0432\u0441\u0442\u0443\u043F\u0430\u044E\u0442 \u0432 \u0441\u0438\u043B\u0443 \u0441\u0440\u0430\u0437\u0443.",
      prices: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u0442\u0435 \u0446\u0435\u043D\u044B \u0447\u0435\u0442\u044B\u0440\u0451\u0445 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0439 \u0442\u043E\u043A\u0435\u043D\u043E\u0432 \u0434\u043B\u044F \u043F\u0430\u0440\u044B \xAB\u043F\u0440\u043E\u0432\u0430\u0439\u0434\u0435\u0440 + \u043C\u043E\u0434\u0435\u043B\u044C\xBB. \u0415\u0434\u0438\u043D\u0438\u0446\u0430 \u2014 \u0440\u0430\u0441\u0447\u0451\u0442\u043D\u0430\u044F \u0435\u0434\u0438\u043D\u0438\u0446\u0430 (\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E 1 000 000 \u0442\u043E\u043A\u0435\u043D\u043E\u0432). \u0421\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C \u2014 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u0430\u044F \u043E\u0446\u0435\u043D\u043A\u0430, \u0430 \u043D\u0435 \u0440\u0435\u0430\u043B\u044C\u043D\u044B\u0439 \u0441\u0447\u0451\u0442.",
      data: "\u0418\u043C\u043F\u043E\u0440\u0442 \u043A\u0435\u0448\u0430 \u043F\u0440\u043E\u0435\u043A\u0446\u0438\u0439 \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F \u0447\u0442\u0435\u043D\u0438\u044F \u0438 \u043D\u0435 \u0438\u0437\u043C\u0435\u043D\u044F\u0435\u0442 \u0441\u0435\u0441\u0441\u0438\u0438. CSV-\u044D\u043A\u0441\u043F\u043E\u0440\u0442 \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442 UTF-8 BOM \u0438 \u044D\u043A\u0440\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0444\u043E\u0440\u043C\u0443\u043B.",
      compression: "\u0421\u0436\u0438\u043C\u0430\u0435\u0442 \u0434\u043B\u0438\u043D\u043D\u044B\u0439 \u0432\u044B\u0432\u043E\u0434 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432 \u0438 \u0437\u0430\u043C\u0435\u043D\u044F\u0435\u0442 \u0435\u0433\u043E \u043A\u0440\u0430\u0442\u043A\u0438\u043C \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435\u043C, \u044D\u043A\u043E\u043D\u043E\u043C\u044F \u0442\u043E\u043A\u0435\u043D\u044B \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0430. \u0417\u0430\u043C\u0435\u043D\u044B \u0437\u0430\u043F\u0438\u0441\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u0432 \u0436\u0443\u0440\u043D\u0430\u043B \u0441\u0435\u0441\u0441\u0438\u0438 (\u0432\u0438\u0434\u043D\u044B \u0432 \u0438\u0441\u0442\u043E\u0440\u0438\u0438), \u0430 \u043F\u043E\u043B\u043D\u044B\u0439 \u043E\u0440\u0438\u0433\u0438\u043D\u0430\u043B \u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u0432 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E\u043C \u0431\u043B\u043E\u0431\u0435 \u0438 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D \u0432 \u043B\u044E\u0431\u043E\u0439 \u043C\u043E\u043C\u0435\u043D\u0442. \u0420\u0435\u0436\u0438\u043C \u043D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u044F \u0437\u0430\u043F\u0438\u0441\u044B\u0432\u0430\u0435\u0442 \u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0435 \u0431\u0435\u0437 \u0437\u0430\u043C\u0435\u043D\u044B \u0442\u043E\u0433\u043E, \u0447\u0442\u043E \u0432\u0438\u0434\u0438\u0442 \u043C\u043E\u0434\u0435\u043B\u044C. \u0412 \u0444\u0430\u0437\u0435 2 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442\u0441\u044F \u0440\u0435\u0436\u0438\u043C \u043D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u044F.",
      context: "\u0422\u043E\u043B\u044C\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0435\u043D\u0438\u0435, \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0438\u0441\u0438. \u0410\u043D\u0430\u043B\u0438\u0437\u0438\u0440\u0443\u0435\u0442 \u0434\u0443\u0431\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0432 \u0442\u0435\u043A\u0443\u0449\u0435\u043C \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0435 \u0438 \u043E\u0446\u0435\u043D\u0438\u0432\u0430\u0435\u0442 \u044D\u043A\u043E\u043D\u043E\u043C\u0438\u044E \u0441 \u0443\u0447\u0451\u0442\u043E\u043C \u0440\u0438\u0441\u043A\u0430 \u0434\u043B\u044F KV-\u043A\u0435\u0448\u0430; \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u2014 \u043F\u0440\u043E\u0431\u043D\u044B\u0439 \u0437\u0430\u043F\u0443\u0441\u043A. \u041F\u043E\u0440\u043E\u0433\u0438 \u0438 \u043A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 \u0440\u0438\u0441\u043A\u0430 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u044F\u044E\u0442 \u043A\u0430\u043D\u0434\u0438\u0434\u0430\u0442\u043E\u0432 \u0438 \u0440\u0435\u0448\u0435\u043D\u0438\u044F \u043F\u043E \u0440\u0438\u0441\u043A\u0443; \u0435\u0441\u043B\u0438 \u0446\u0435\u043D\u0430 \u043D\u0435 \u0437\u0430\u0434\u0430\u043D\u0430, \u0440\u0438\u0441\u043A \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u0438 \u043E\u0446\u0435\u043D\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u043F\u043E \u0434\u043E\u043B\u0435 \u0447\u0442\u0435\u043D\u0438\u044F \u043A\u0435\u0448\u0430.",
      auto: "AUTO \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u044F\u0435\u0442 \u0441\u043B\u043E\u0436\u043D\u043E\u0441\u0442\u044C \u0437\u0430\u0434\u0430\u0447\u0438 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u043C \u0441\u043E\u0431\u044B\u0442\u0438\u044F\u043C \u0438 \u043D\u0435 \u0432\u044B\u0437\u044B\u0432\u0430\u0435\u0442 \u043C\u043E\u0434\u0435\u043B\u044C. \u0420\u0443\u0447\u043D\u043E\u0439 \u0432\u044B\u0431\u043E\u0440 \u0443\u0440\u043E\u0432\u043D\u044F \u043E\u0442\u043A\u043B\u044E\u0447\u0430\u0435\u0442 AUTO. \u041D\u0430\u0447\u0430\u043B\u044C\u043D\u043E\u0435 \u0443\u0441\u0438\u043B\u0438\u0435 \u2014 \u0442\u043E\u043B\u044C\u043A\u043E OFF/LOW, \u043F\u043E\u0432\u044B\u0448\u0435\u043D\u0438\u0435 \u2014 \u043D\u0430 \u043E\u0434\u0438\u043D \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u0437\u0430 \u0440\u0430\u0437; \u0441\u0431\u043E\u0438 \u0441\u0440\u0435\u0434\u044B (\u043F\u0443\u0442\u044C, \u043F\u0440\u0430\u0432\u0430, \u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E\u0441\u0442\u0438, \u0441\u0435\u0442\u044C) \u043D\u0438\u043A\u043E\u0433\u0434\u0430 \u043D\u0435 \u043F\u0440\u0438\u0432\u043E\u0434\u044F\u0442 \u043A \u043F\u043E\u0432\u044B\u0448\u0435\u043D\u0438\u044E. \u0412 \u0440\u0435\u0436\u0438\u043C\u0435 \u043D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u044F \u0440\u0435\u0448\u0435\u043D\u0438\u044F \u0437\u0430\u043F\u0438\u0441\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F \u0443\u0440\u043E\u0432\u043D\u044F."
    },
    enabled: "\u0421\u043E\u0431\u0438\u0440\u0430\u0442\u044C \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0443 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F",
    observeOnly: "\u0422\u043E\u043B\u044C\u043A\u043E \u043D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u0435",
    alertOnly: "\u0422\u043E\u043B\u044C\u043A\u043E \u043E\u043F\u043E\u0432\u0435\u0449\u0435\u043D\u0438\u0435",
    evidenceTextLimit: "\u041B\u0438\u043C\u0438\u0442 \u0442\u0435\u043A\u0441\u0442\u0430 \u0434\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u044C\u0441\u0442\u0432",
    analytics: {
      repeatedRead: "\u041F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0435 \u0447\u0442\u0435\u043D\u0438\u0435 \u0444\u0430\u0439\u043B\u0430",
      repeatedTool: "\u041F\u043E\u0432\u0442\u043E\u0440\u043D\u044B\u0439 \u0432\u044B\u0437\u043E\u0432 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u0430",
      repeatedBuild: "\u041F\u043E\u0432\u0442\u043E\u0440\u043D\u0430\u044F \u0441\u0431\u043E\u0440\u043A\u0430",
      repeatedTest: "\u041F\u043E\u0432\u0442\u043E\u0440\u043D\u044B\u0439 \u0437\u0430\u043F\u0443\u0441\u043A \u0442\u0435\u0441\u0442\u043E\u0432",
      repeatedDeploy: "\u041F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0435 \u0440\u0430\u0437\u0432\u0451\u0440\u0442\u044B\u0432\u0430\u043D\u0438\u0435",
      confirmationRounds: "\u0420\u0430\u0443\u043D\u0434\u044B \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F",
      repeatedPlan: "\u041F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0435 \u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435",
      repeatedSummary: "\u041F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0435 \u043F\u043E\u0434\u0432\u0435\u0434\u0435\u043D\u0438\u0435 \u0438\u0442\u043E\u0433\u043E\u0432",
      stepInflation: "\u0420\u0430\u0437\u0434\u0443\u0432\u0430\u043D\u0438\u0435 \u0448\u0430\u0433\u043E\u0432",
      cacheHitDrop: "\u0421\u043D\u0438\u0436\u0435\u043D\u0438\u0435 \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0439 \u0432 \u043A\u0435\u0448",
      taskCostAnomaly: "\u0410\u043D\u043E\u043C\u0430\u043B\u0438\u044F \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u0438 \u0437\u0430\u0434\u0430\u0447\u0438"
    },
    thresholds: {
      repeatedReadCount: "\u0427\u0438\u0441\u043B\u043E \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u044B\u0445 \u0447\u0442\u0435\u043D\u0438\u0439",
      repeatedToolCount: "\u0427\u0438\u0441\u043B\u043E \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u044B\u0445 \u0432\u044B\u0437\u043E\u0432\u043E\u0432 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u0430",
      repeatedCommandCount: "\u0427\u0438\u0441\u043B\u043E \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u044B\u0445 \u043A\u043E\u043C\u0430\u043D\u0434",
      confirmationMaxChars: "\u041C\u0430\u043A\u0441. \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F",
      confirmationRounds: "\u0420\u0430\u0443\u043D\u0434\u044B \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F",
      repeatedTextCount: "\u0427\u0438\u0441\u043B\u043E \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u044B\u0445 \u0442\u0435\u043A\u0441\u0442\u043E\u0432",
      inflationFactor: "\u041A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 \u0440\u0430\u0437\u0434\u0443\u0432\u0430\u043D\u0438\u044F",
      simpleEditCallCap: "\u041B\u0438\u043C\u0438\u0442 \u0432\u044B\u0437\u043E\u0432\u043E\u0432 \u0434\u043B\u044F \u043F\u0440\u043E\u0441\u0442\u043E\u0433\u043E \u0440\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F",
      normalDevCallCap: "\u041B\u0438\u043C\u0438\u0442 \u0432\u044B\u0437\u043E\u0432\u043E\u0432 \u0434\u043B\u044F \u043E\u0431\u044B\u0447\u043D\u043E\u0439 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u043A\u0438",
      cacheDropFactor: "\u041A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 \u043F\u0430\u0434\u0435\u043D\u0438\u044F \u043A\u0435\u0448\u0430",
      costAnomalyFactor: "\u041A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 \u0430\u043D\u043E\u043C\u0430\u043B\u0438\u0438 \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u0438",
      minBaselineSamples: "\u041C\u0438\u043D. \u0432\u044B\u0431\u043E\u0440\u043E\u043A \u0431\u0430\u0437\u043E\u0432\u043E\u0439 \u043B\u0438\u043D\u0438\u0438"
    },
    auto: {
      on: "\u0412\u043A\u043B\u044E\u0447\u0435\u043D\u043E",
      off: "\u041E\u0442\u043A\u043B\u044E\u0447\u0435\u043D\u043E",
      monitorBadge: "\u0422\u043E\u043B\u044C\u043A\u043E \u043D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u0435",
      enabled: "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0440\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u0435 AUTO",
      includeSubagents: "\u0423\u0447\u0438\u0442\u044B\u0432\u0430\u0442\u044C \u0441\u0435\u0441\u0441\u0438\u0438 \u0441\u0443\u0431\u0430\u0433\u0435\u043D\u0442\u043E\u0432",
      monitorOnly: "\u0422\u043E\u043B\u044C\u043A\u043E \u043D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u0435 (\u0437\u0430\u043F\u0438\u0441\u044B\u0432\u0430\u0442\u044C, \u043D\u0435 \u043F\u0440\u0438\u043C\u0435\u043D\u044F\u0442\u044C)",
      resetOnNewTurn: "\u041F\u043E\u0432\u0442\u043E\u0440\u043D\u043E \u043A\u043B\u0430\u0441\u0441\u0438\u0444\u0438\u0446\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043A\u0430\u0436\u0434\u0443\u044E \u043D\u043E\u0432\u0443\u044E \u0437\u0430\u0434\u0430\u0447\u0443",
      initial: "\u041D\u0430\u0447\u0430\u043B\u044C\u043D\u043E\u0435 \u0443\u0441\u0438\u043B\u0438\u0435",
      initialHelp: "\u041D\u0430\u0447\u0430\u043B\u044C\u043D\u043E\u0435 \u0443\u0441\u0438\u043B\u0438\u0435 AUTO \u0434\u043B\u044F \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0442\u0438\u043F\u0430 \u0437\u0430\u0434\u0430\u0447. \u0414\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u044B \u0442\u043E\u043B\u044C\u043A\u043E OFF/LOW: \u0437\u0430\u0434\u0430\u0447\u0430 \u043D\u0438\u043A\u043E\u0433\u0434\u0430 \u043D\u0435 \u0441\u0442\u0430\u0440\u0442\u0443\u0435\u0442 \u0441 HIGH/MAX. \u041D\u0430\u0447\u0430\u043B\u044C\u043D\u044B\u0439 \u043F\u0440\u0435\u0434\u0435\u043B \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u0434\u043B\u044F \u0432\u0441\u0435\u0445 \u0442\u0438\u043F\u043E\u0432.",
      maxInitial: "\u041F\u0440\u0435\u0434\u0435\u043B \u043D\u0430\u0447\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u0443\u0441\u0438\u043B\u0438\u044F",
      reasoningFailuresToEscalate: "\u0421\u0431\u043E\u0435\u0432 \u0440\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u044F \u0434\u043E \u043F\u043E\u0432\u044B\u0448\u0435\u043D\u0438\u044F",
      filesForComplex: "\u0424\u0430\u0439\u043B\u043E\u0432 \u0434\u043B\u044F \u0441\u043B\u043E\u0436\u043D\u043E\u0439 \u0437\u0430\u0434\u0430\u0447\u0438",
      maxStepsWithoutProgress: "\u041C\u0430\u043A\u0441. \u0448\u0430\u0433\u043E\u0432 \u0431\u0435\u0437 \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441\u0430",
      maxEscalationsPerTask: "\u041C\u0430\u043A\u0441. \u043F\u043E\u0432\u044B\u0448\u0435\u043D\u0438\u0439 \u043D\u0430 \u0437\u0430\u0434\u0430\u0447\u0443"
    },
    price: {
      provider: "\u041F\u0440\u043E\u0432\u0430\u0439\u0434\u0435\u0440",
      model: "\u041C\u043E\u0434\u0435\u043B\u044C",
      input: "\u0426\u0435\u043D\u0430 \u0432\u0445\u043E\u0434\u0430 \u0431\u0435\u0437 \u043A\u0435\u0448\u0430",
      cacheRead: "\u0426\u0435\u043D\u0430 \u0447\u0442\u0435\u043D\u0438\u044F \u043A\u0435\u0448\u0430",
      cacheWrite: "\u0426\u0435\u043D\u0430 \u0437\u0430\u043F\u0438\u0441\u0438 \u043A\u0435\u0448\u0430",
      output: "\u0426\u0435\u043D\u0430 \u0432\u044B\u0445\u043E\u0434\u0430",
      currency: "\u0412\u0430\u043B\u044E\u0442\u0430",
      unitTokens: "\u0422\u043E\u043A\u0435\u043D\u043E\u0432 \u0432 \u0435\u0434\u0438\u043D\u0438\u0446\u0435",
      effectiveAt: "\u0414\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u0441",
      actions: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F",
      add: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0446\u0435\u043D\u0443",
      invalid: "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u043F\u0440\u043E\u0432\u0430\u0439\u0434\u0435\u0440\u0430 \u0438 \u043C\u043E\u0434\u0435\u043B\u044C"
    },
    pricesEmpty: "\u0426\u0435\u043D \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u2014 \u0434\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u0446\u0435\u043D\u0443, \u0447\u0442\u043E\u0431\u044B \u043E\u0446\u0435\u043D\u0438\u0432\u0430\u0442\u044C \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C",
    import: {
      button: "\u0418\u043C\u043F\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043A\u0435\u0448 \u043F\u0440\u043E\u0435\u043A\u0446\u0438\u0439",
      idle: "\u041D\u0435 \u0438\u043C\u043F\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u043E",
      result: "\u0418\u043C\u043F\u043E\u0440\u0442 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D"
    },
    compression: {
      mode: "\u0420\u0435\u0436\u0438\u043C",
      blobs: "\u0411\u043B\u043E\u0431\u044B",
      usage: "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435",
      missing: "\u041E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u0435\u0442",
      statsIdle: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u044F \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430\u2026",
      minBytes: "\u041C\u0438\u043D. \u0431\u0430\u0439\u0442",
      selectiveBytes: "\u041F\u043E\u0440\u043E\u0433 \u0432\u044B\u0431\u043E\u0440\u043E\u0447\u043D\u043E\u0433\u043E \u0440\u0435\u0437\u044E\u043C\u0435",
      smartBytes: "\u041F\u043E\u0440\u043E\u0433 \u0443\u043C\u043D\u043E\u0433\u043E \u0441\u0436\u0430\u0442\u0438\u044F",
      maxCacheMB: "\u041B\u0438\u043C\u0438\u0442 \u043A\u0435\u0448\u0430 (\u041C\u0411)",
      ttlDays: "\u0421\u0440\u043E\u043A \u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F, \u0434\u043D\u0435\u0439",
      type: {
        text: "\u041E\u0431\u044B\u0447\u043D\u044B\u0439 \u0442\u0435\u043A\u0441\u0442",
        "build-log": "\u0416\u0443\u0440\u043D\u0430\u043B \u0441\u0431\u043E\u0440\u043A\u0438",
        "test-output": "\u0412\u044B\u0432\u043E\u0434 \u0442\u0435\u0441\u0442\u043E\u0432",
        json: "JSON",
        xml: "XML",
        "file-list": "\u0421\u043F\u0438\u0441\u043E\u043A \u0444\u0430\u0439\u043B\u043E\u0432",
        "zip-list": "ZIP \u0438 \u0434\u0440\u0443\u0433\u043E\u0439 \u0442\u0435\u043A\u0441\u0442"
      },
      verify: "\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C",
      clear: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u043A\u0435\u0448",
      verifyMissing: "\u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u0435\u0442",
      verifyOrphan: "\u0441\u0438\u0440\u043E\u0442\u0430",
      verifyMismatch: "\u043D\u0435\u0441\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0435 \u0445\u0435\u0448\u0430",
      clearConfirm: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0432\u0435\u0441\u044C \u043A\u0435\u0448 \u0432\u044B\u0432\u043E\u0434\u0430 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432? \u042D\u0442\u043E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \u043D\u0435\u043B\u044C\u0437\u044F \u043E\u0442\u043C\u0435\u043D\u0438\u0442\u044C.",
      cleared: "\u041E\u0447\u0438\u0449\u0435\u043D\u043E",
      storageIdle: "\u041D\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043E"
    },
    context: {
      mode: "\u0420\u0435\u0436\u0438\u043C",
      modeNote: "\u0422\u043E\u043B\u044C\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0435\u043D\u0438\u0435, \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0438\u0441\u0438",
      minOccurrences: "\u041C\u0438\u043D. \u0432\u0445\u043E\u0436\u0434\u0435\u043D\u0438\u0439",
      minSurfaceNodes: "\u041C\u0438\u043D. \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u043D\u044B\u0445 \u0443\u0437\u043B\u043E\u0432",
      maxCandidates: "\u041C\u0430\u043A\u0441. \u043A\u0430\u043D\u0434\u0438\u0434\u0430\u0442\u043E\u0432",
      riskFactor: "\u041A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 \u0440\u0438\u0441\u043A\u0430",
      assumedCacheReadRatio: "\u0420\u0430\u0441\u0447\u0451\u0442\u043D\u0430\u044F \u0434\u043E\u043B\u044F \u0447\u0442\u0435\u043D\u0438\u044F \u043A\u0435\u0448\u0430"
    }
  },
  cache: {
    cards: {
      entries: "\u041A\u0435\u0448\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0435 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B",
      original: "\u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0440\u0430\u0437\u043C\u0435\u0440",
      compressed: "\u0421\u0436\u0430\u0442\u044B\u0439 \u0440\u0430\u0437\u043C\u0435\u0440",
      saved: "\u041E\u0446\u0435\u043D\u043E\u0447\u043D\u043E \u0441\u044D\u043A\u043E\u043D\u043E\u043C\u043B\u0435\u043D\u043E"
    },
    help: {
      entries: "\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0437\u0430\u043F\u0438\u0441\u0430\u043D\u043D\u044B\u0445 \u0438\u0441\u0445\u043E\u0434\u043D\u044B\u0445 \u0432\u044B\u0432\u043E\u0434\u043E\u0432 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432 (\u043F\u043E\u0432\u0442\u043E\u0440\u043D\u044B\u0435 \u0432\u044B\u0437\u043E\u0432\u044B \u0443\u0447\u0438\u0442\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E; \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u044F \u0434\u0435\u0434\u0443\u043F\u043B\u0438\u043A\u0430\u0446\u0438\u0438 \u0441\u0447\u0438\u0442\u0430\u044E\u0442\u0441\u044F \u0441\u0430\u043C\u043E\u0441\u0442\u043E\u044F\u0442\u0435\u043B\u044C\u043D\u043E).",
      original: "\u0421\u0443\u043C\u043C\u0430 \u0438\u0441\u0445\u043E\u0434\u043D\u044B\u0445 \u0431\u0430\u0439\u0442\u043E\u0432 \u0432\u0441\u0435\u0445 \u043A\u0435\u0448\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0445 \u0432\u044B\u0432\u043E\u0434\u043E\u0432 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432.",
      compressed: "\u0421\u0443\u043C\u043C\u0430 \u0441\u0436\u0430\u0442\u044B\u0445 \u0431\u0430\u0439\u0442\u043E\u0432, \u0444\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0438 \u0437\u0430\u043F\u0438\u0441\u0430\u043D\u043D\u044B\u0445 \u043D\u0430 \u0434\u0438\u0441\u043A.",
      saved: "\u041E\u0446\u0435\u043D\u043E\u0447\u043D\u0430\u044F \u044D\u043A\u043E\u043D\u043E\u043C\u0438\u044F = \u0438\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0440\u0430\u0437\u043C\u0435\u0440 \u2212 \u0441\u0436\u0430\u0442\u044B\u0439 \u0440\u0430\u0437\u043C\u0435\u0440 (\u0431\u0430\u0439\u0442\u044B \u0438 \u043F\u0440\u043E\u0446\u0435\u043D\u0442). \u042D\u0442\u043E \u043E\u0446\u0435\u043D\u043A\u0430 \u044D\u043A\u043E\u043D\u043E\u043C\u0438\u0438 \u043C\u0435\u0441\u0442\u0430 \u043D\u0430 \u0434\u0438\u0441\u043A\u0435, \u0430 \u043D\u0435 \u044D\u043A\u043E\u043D\u043E\u043C\u0438\u0438 \u043D\u0430 \u043E\u043F\u043B\u0430\u0442\u0435.",
      table: "\u041A\u0435\u0448\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0435 \u0432\u044B\u0432\u043E\u0434\u044B \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432, \u0441\u043D\u0430\u0447\u0430\u043B\u0430 \u043D\u043E\u0432\u044B\u0435. \u0429\u0451\u043B\u043A\u043D\u0438\u0442\u0435 \u0441\u0442\u0440\u043E\u043A\u0443, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0438\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0442\u0435\u043A\u0441\u0442. \xAB\u041D\u0435 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C\xBB \u043E\u0437\u043D\u0430\u0447\u0430\u0435\u0442, \u0447\u0442\u043E \u0444\u0430\u0439\u043B \u0431\u043B\u043E\u0431\u0430 \u0443\u0434\u0430\u043B\u0451\u043D \u0438\u043B\u0438 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u0435\u0442.",
      viewer: "\u041F\u0430\u043D\u0435\u043B\u044C \u0447\u0438\u0442\u0430\u0435\u0442 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0431\u043B\u043E\u0431 \u043F\u043E 8 \u041A\u0411 \u0437\u0430 \u0440\u0430\u0437, \u0441 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u043E\u043C \u043D\u0430\u0437\u0430\u0434/\u0432\u043F\u0435\u0440\u0451\u0434. \u041E\u043D\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F \u0447\u0442\u0435\u043D\u0438\u044F \u0438 \u043D\u0435 \u0438\u0437\u043C\u0435\u043D\u044F\u0435\u0442 \u0441\u0435\u0441\u0441\u0438\u0438 \u0438\u043B\u0438 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435 \u043A\u0435\u0448\u0430."
    },
    dedupe: "\u041F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u044F \u0434\u0435\u0434\u0443\u043F\u043B\u0438\u043A\u0430\u0446\u0438\u0438",
    missingWarn: "\u041E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0435 \u0431\u043B\u043E\u0431\u044B",
    filter: {
      tool: "\u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442",
      toolPlaceholder: "\u0424\u0438\u043B\u044C\u0442\u0440 \u043F\u043E \u0438\u043C\u0435\u043D\u0438 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u0430",
      recoverable: "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u043C\u044B\u0435",
      all: "\u0412\u0441\u0435",
      recoverableOnly: "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u043C\u044B\u0435",
      notRecoverable: "\u041D\u0435 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C"
    },
    table: {
      tool: "\u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442",
      original: "\u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0439",
      compressed: "\u0421\u0436\u0430\u0442\u044B\u0439",
      compression: "\u0421\u0436\u0430\u0442\u0438\u0435",
      mode: "\u0420\u0435\u0436\u0438\u043C",
      session: "\u0421\u0435\u0441\u0441\u0438\u044F",
      time: "\u0412\u0440\u0435\u043C\u044F",
      recoverable: "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u043C\u044B\u0439"
    },
    mode: {
      off: "\u0412\u044B\u043A\u043B.",
      observe: "\u041D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u0435",
      on: "\u0410\u0432\u0442\u043E\u0441\u0436\u0430\u0442\u0438\u0435"
    },
    recoverable: {
      yes: "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u043C\u044B\u0439",
      no: "\u041D\u0435 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C"
    },
    empty: "\u041A\u0435\u0448\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0445 \u0432\u044B\u0432\u043E\u0434\u043E\u0432 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u2014 \u043E\u0434\u0438\u043D \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0432\u044B\u0432\u043E\u0434 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438",
    openViewer: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043E\u0440\u0438\u0433\u0438\u043D\u0430\u043B",
    viewer: {
      title: "\u0418\u0441\u0445\u043E\u0434\u043D\u0438\u043A \u0432\u044B\u0432\u043E\u0434\u0430 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u0430",
      blobId: "ID \u0431\u043B\u043E\u0431\u0430",
      hash: "\u0425\u0435\u0448",
      size: "\u0420\u0430\u0437\u043C\u0435\u0440",
      type: "\u0422\u0438\u043F",
      tool: "\u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442",
      session: "\u0421\u0435\u0441\u0441\u0438\u044F",
      time: "\u0412\u0440\u0435\u043C\u044F",
      summary: "\u0420\u0435\u0437\u044E\u043C\u0435",
      summaryEmpty: "(\u0420\u0435\u0437\u044E\u043C\u0435 \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0433\u043E)",
      notRecoverable: "\u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0431\u043B\u043E\u0431 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u0435\u0442 \u0438\u043B\u0438 \u0443\u0434\u0430\u043B\u0451\u043D, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0435\u0433\u043E \u043D\u0435\u043B\u044C\u0437\u044F \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C.",
      emptyContent: "\u0412 \u044D\u0442\u043E\u043C \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u0435 \u043D\u0435\u0442 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0433\u043E \u0434\u043B\u044F \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F.",
      range: "\u0414\u0438\u0430\u043F\u0430\u0437\u043E\u043D",
      total: "\u0412\u0441\u0435\u0433\u043E",
      prev: "\u041D\u0430\u0437\u0430\u0434",
      next: "\u0414\u0430\u043B\u0435\u0435",
      close: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C"
    }
  },
  context: {
    sessionLabel: "\u0421\u0435\u0441\u0441\u0438\u044F",
    sessionDefault: "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u0430\u043A\u0442\u0438\u0432\u043D\u0430\u044F \u0441\u0435\u0441\u0441\u0438\u044F",
    refreshAnalysis: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0430\u043D\u0430\u043B\u0438\u0437",
    mode: {
      off: "\u0412\u044B\u043A\u043B.",
      "dry-run": "\u0422\u043E\u043B\u044C\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0435\u043D\u0438\u0435 (\u043F\u0440\u043E\u0431\u043D\u044B\u0439 \u0437\u0430\u043F\u0443\u0441\u043A)"
    },
    readOnly: "\u0422\u043E\u043B\u044C\u043A\u043E \u0447\u0442\u0435\u043D\u0438\u0435",
    protected: "\u0417\u0430\u0449\u0438\u0449\u0435\u043D\u043E",
    cards: {
      nodes: "\u041F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u043D\u044B\u0435 \u0443\u0437\u043B\u044B",
      tokens: "\u041E\u0446\u0435\u043D\u043E\u0447\u043D\u044B\u0435 \u0442\u043E\u043A\u0435\u043D\u044B",
      candidates: "\u041A\u0430\u043D\u0434\u0438\u0434\u0430\u0442\u044B",
      savings: "\u041F\u043E\u0442\u0435\u043D\u0446\u0438\u0430\u043B\u044C\u043D\u0430\u044F \u044D\u043A\u043E\u043D\u043E\u043C\u0438\u044F",
      riskyHint: "\u0440\u0438\u0441\u043A\u043E\u0432\u0430\u043D\u043D\u043E"
    },
    help: {
      page: "\u0422\u043E\u043B\u044C\u043A\u043E \u043E\u0431\u043D\u0430\u0440\u0443\u0436\u0435\u043D\u0438\u0435, \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0438\u0441\u0438. \u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u0430\u043D\u0430\u043B\u0438\u0437\u0438\u0440\u0443\u0435\u0442 \u0434\u0443\u0431\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0433\u043E \u0438 \u0440\u0438\u0441\u043A \u0434\u043B\u044F KV-\u043A\u0435\u0448\u0430 \u0432 \u0442\u0435\u043A\u0443\u0449\u0435\u043C \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0435; \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442\u0441\u044F \u043F\u0440\u043E\u0431\u043D\u044B\u0439 \u0437\u0430\u043F\u0443\u0441\u043A. \u041F\u0435\u0440\u0435\u0437\u0430\u043F\u0438\u0441\u044C \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0430 \u043B\u043E\u043C\u0430\u0435\u0442 \u043A\u0435\u0448\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u043F\u0440\u0435\u0444\u0438\u043A\u0441 \u0438 \u043E\u0431\u044B\u0447\u043D\u043E \u043E\u0431\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0434\u043E\u0440\u043E\u0436\u0435, \u0447\u0435\u043C \u044D\u043A\u043E\u043D\u043E\u043C\u0438\u0442 \u0442\u043E\u043A\u0435\u043D\u043E\u0432, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0432 \u0444\u0430\u0437\u0435 3 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0439 \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0438\u0441\u0438 \u043D\u0435\u0442. \xAB\u0417\u0430\u043F\u0438\u0441\u0430\u0442\u044C \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u0438 \u043F\u0440\u043E\u0431\u043D\u043E\u0433\u043E \u0437\u0430\u043F\u0443\u0441\u043A\u0430\xBB \u043B\u0438\u0448\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442 \u043A\u0430\u043D\u0434\u0438\u0434\u0430\u0442\u043E\u0432 \u0432 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u0437\u0430\u043F\u0438\u0441\u0438 \u0438 \u043D\u0435 \u0437\u0430\u0442\u0440\u0430\u0433\u0438\u0432\u0430\u0435\u0442 \u0441\u0435\u0441\u0441\u0438\u044E.",
      nodes: "\u041F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u043D\u044B\u0435 \u0443\u0437\u043B\u044B = \u0447\u0438\u0441\u043B\u043E \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439 \u0438\u043B\u0438 \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u043E\u0432 \u0432 \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0435 \u044D\u0442\u043E\u0433\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u0430 (system / developer / user / assistant / tool).",
      tokens: "\u0422\u043E\u043A\u0435\u043D\u044B \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0430 \u043E\u0446\u0435\u043D\u0435\u043D\u044B \u043F\u043E \u0447\u0438\u0441\u043B\u0443 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432, \u0430 \u043D\u0435 \u043F\u043E \u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u043C\u0443 \u0440\u0430\u0441\u0447\u0451\u0442\u0443.",
      candidates: "\u0423\u0434\u0430\u043B\u044F\u0435\u043C\u044B\u0435 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u044B \u0434\u0443\u0431\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u043E\u0433\u043E \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0433\u043E; contentHash \u0434\u043E\u043B\u0436\u0435\u043D \u0434\u043E\u0441\u0442\u0438\u0447\u044C \u043C\u0438\u043D\u0438\u043C\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u043E\u0440\u043E\u0433\u0430 \u0432\u0445\u043E\u0436\u0434\u0435\u043D\u0438\u0439, \u0447\u0442\u043E\u0431\u044B \u0431\u044B\u0442\u044C \u0443\u0447\u0442\u0451\u043D\u043D\u044B\u043C.",
      savings: "\u041E\u0446\u0435\u043D\u043E\u0447\u043D\u043E\u0435 \u0447\u0438\u0441\u043B\u043E \u0442\u043E\u043A\u0435\u043D\u043E\u0432, \u043A\u043E\u0442\u043E\u0440\u043E\u0435 \u043E\u0441\u0432\u043E\u0431\u043E\u0434\u0438\u0442\u0441\u044F, \u0435\u0441\u043B\u0438 \u0443\u0434\u0430\u043B\u0438\u0442\u044C \u0432\u0441\u0435 \u043A\u0430\u043D\u0434\u0438\u0434\u0430\u0442\u044B; \u0434\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C \u0438\u0437-\u0437\u0430 \u0441\u0431\u0440\u043E\u0441\u0430 KV-\u043A\u0435\u0448\u0430 \u043D\u0435 \u0432\u044B\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F.",
      composition: "\u0414\u043E\u043B\u044F \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0430 \u043F\u043E \u0440\u043E\u043B\u044F\u043C \u0438 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0430\u043C. \u0417\u0430\u0449\u0438\u0449\u0451\u043D\u043D\u044B\u0435 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 (system / user / dsh-mnemon \u2026) \u043D\u0438\u043A\u043E\u0433\u0434\u0430 \u043D\u0435 \u0441\u0442\u0430\u043D\u043E\u0432\u044F\u0442\u0441\u044F \u043A\u0430\u043D\u0434\u0438\u0434\u0430\u0442\u0430\u043C\u0438 \u043D\u0430 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0435.",
      candidateTable: "\u0429\u0451\u043B\u043A\u043D\u0438\u0442\u0435 \u0441\u0442\u0440\u043E\u043A\u0443 \u043A\u0430\u043D\u0434\u0438\u0434\u0430\u0442\u0430, \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u043C\u0435\u0441\u0442\u0430 \u043F\u043E\u044F\u0432\u043B\u0435\u043D\u0438\u044F (\u0445\u043E\u0434 / \u0448\u0430\u0433 / seq / \u0442\u043E\u043A\u0435\u043D\u044B). \u0417\u043D\u0430\u0447\u043E\u043A \u0440\u0438\u0441\u043A\u0430 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \xAB\u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E / \u0440\u0438\u0441\u043A\u043E\u0432\u0430\u043D\u043D\u043E / \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E\xBB \u0438 \u043F\u0440\u0438\u0447\u0438\u043D\u0443.",
      history: "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u0437\u0430\u043F\u0438\u0441\u0430\u043D\u043D\u044B\u0445 \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u0439 \u043F\u0440\u043E\u0431\u043D\u043E\u0433\u043E \u0437\u0430\u043F\u0443\u0441\u043A\u0430. \u0422\u043E\u043B\u044C\u043A\u043E \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u0437\u0430\u043F\u0438\u0441\u0438; \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0438\u0441\u044B\u0432\u0430\u0435\u0442\u0441\u044F."
    },
    section: {
      composition: "\u0421\u043E\u0441\u0442\u0430\u0432 \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0430",
      candidates: "\u0414\u0443\u0431\u043B\u0438\u043A\u0430\u0442\u044B-\u043A\u0430\u043D\u0434\u0438\u0434\u0430\u0442\u044B",
      history: "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043E\u043F\u0442\u0438\u043C\u0438\u0437\u0430\u0446\u0438\u0438"
    },
    roleBar: "\u041F\u043E \u0440\u043E\u043B\u044F\u043C",
    sources: "\u041F\u043E \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0430\u043C",
    role: {
      system: "\u0421\u0438\u0441\u0442\u0435\u043C\u0430",
      developer: "\u0420\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A",
      user: "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C",
      assistant: "\u0410\u0441\u0441\u0438\u0441\u0442\u0435\u043D\u0442",
      tool: "\u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442"
    },
    kind: {
      "tool-result": "\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u0430",
      "file-content": "\u0421\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435 \u0444\u0430\u0439\u043B\u0430"
    },
    table: {
      kind: "\u0412\u0438\u0434",
      subject: "\u041E\u0431\u044A\u0435\u043A\u0442",
      occurrences: "\u0412\u0445\u043E\u0436\u0434\u0435\u043D\u0438\u044F",
      removable: "\u0423\u0434\u0430\u043B\u044F\u0435\u043C\u043E",
      risk: "\u0420\u0438\u0441\u043A \u0434\u043B\u044F \u043A\u0435\u0448\u0430",
      advice: "\u0421\u043E\u0432\u0435\u0442"
    },
    risk: {
      safe: "\u0411\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E",
      risky: "\u0420\u0438\u0441\u043A\u043E\u0432\u0430\u043D\u043D\u043E",
      unknown: "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E"
    },
    advice: {
      recommend: "\u0420\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0443\u0435\u0442\u0441\u044F",
      avoid: "\u041D\u0435 \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0443\u0435\u0442\u0441\u044F"
    },
    occ: {
      title: "\u0412\u0445\u043E\u0436\u0434\u0435\u043D\u0438\u044F",
      riskLine: "\u041F\u0440\u0438\u0447\u0438\u043D\u0430 \u0440\u0438\u0441\u043A\u0430",
      seq: "seq",
      turn: "\u0425\u043E\u0434",
      step: "\u0428\u0430\u0433",
      role: "\u0420\u043E\u043B\u044C",
      source: "\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A",
      tokens: "\u0442\u043E\u043A\u0435\u043D\u044B",
      bytes: "\u0411\u0430\u0439\u0442\u044B",
      costLine: "\u042D\u043A\u043E\u043D\u043E\u043C\u0438\u044F / \u0434\u043E\u043F. \u0437\u0430\u0442\u0440\u0430\u0442\u044B"
    },
    totalRows: "\u0412\u0441\u0435\u0433\u043E",
    recordDryRun: "\u0417\u0430\u043F\u0438\u0441\u0430\u0442\u044C \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u0438 \u043F\u0440\u043E\u0431\u043D\u043E\u0433\u043E \u0437\u0430\u043F\u0443\u0441\u043A\u0430",
    recordedNote: "\u0417\u0430\u043F\u0438\u0441\u0430\u043D\u043E \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u0439: {n}",
    emptySession: "\u0412 \u044D\u0442\u043E\u0439 \u0441\u0435\u0441\u0441\u0438\u0438 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0430 \u0434\u043B\u044F \u0430\u043D\u0430\u043B\u0438\u0437\u0430 \u2014 \u043E\u0442\u043F\u0440\u0430\u0432\u044C\u0442\u0435 \u0445\u043E\u0434 \u0438 \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u0435",
    emptyCandidates: "\u0423\u0434\u0430\u043B\u044F\u0435\u043C\u044B\u0445 \u0434\u0443\u0431\u043B\u0438\u043A\u0430\u0442\u043E\u0432 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E",
    emptyHistory: "\u0417\u0430\u043F\u0438\u0441\u0435\u0439 \u043F\u0440\u043E\u0431\u043D\u043E\u0433\u043E \u0437\u0430\u043F\u0443\u0441\u043A\u0430 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u2014 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443 \u0432\u044B\u0448\u0435, \u0447\u0442\u043E\u0431\u044B \u0441\u043E\u0437\u0434\u0430\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C",
    emptyComposition: "\u0414\u0430\u043D\u043D\u044B\u0445 \u043E \u0441\u043E\u0441\u0442\u0430\u0432\u0435 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442",
    verified: "\u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043E",
    history: {
      time: "\u0412\u0440\u0435\u043C\u044F",
      type: "\u0422\u0438\u043F",
      original: "\u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0439",
      optimized: "\u041E\u043F\u0442\u0438\u043C\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439",
      savings: "\u041E\u0446\u0435\u043D\u043E\u0447\u043D\u0430\u044F \u044D\u043A\u043E\u043D\u043E\u043C\u0438\u044F",
      cacheImpact: "\u0412\u043B\u0438\u044F\u043D\u0438\u0435 \u043D\u0430 \u043A\u0435\u0448",
      status: "\u0421\u0442\u0430\u0442\u0443\u0441"
    }
  },
  taskdetail: {
    title: "\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u043E\u0441\u0442\u0438 \u0437\u0430\u0434\u0430\u0447\u0438",
    help: "\u041F\u0430\u043D\u0435\u043B\u044C \u043E\u0431\u044A\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u043C\u0435\u0442\u0440\u0438\u043A\u0438 \u0437\u0430\u0434\u0430\u0447\u0438, \u0434\u0435\u0432\u044F\u0442\u044C \u043F\u043E\u043B\u0435\u0439 \u0440\u0435\u0437\u044E\u043C\u0435, \u0441\u0432\u043E\u0434\u043A\u0443 \u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u0438 \u043A\u043E\u043C\u0430\u043D\u0434, \u043D\u0430\u0445\u043E\u0434\u043A\u0438 \u0438 \u0441\u0432\u0435\u0434\u0435\u043D\u0438\u044F \u043E \u0432\u044B\u0437\u043E\u0432\u0430\u0445. \xAB\u0421\u0433\u0435\u043D\u0435\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u043E \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438 (\u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E)\xBB \u043E\u0437\u043D\u0430\u0447\u0430\u0435\u0442, \u0447\u0442\u043E \u0442\u0435\u043A\u0441\u0442 \u0441\u043E\u0437\u0434\u0430\u043D \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u043C \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A\u043E\u043C; \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u043E\u043D \u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u043E\u0442\u0440\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u043E\u0439 \u0432\u0435\u0440\u0441\u0438\u0435\u0439. \u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435.",
    openReport: "\u0410\u043D\u0430\u043B\u0438\u0437 \u0437\u0430\u0442\u0440\u0430\u0442",
    close: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
    notFound: "\u0417\u0430\u0434\u0430\u0447\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430 \u0438\u043B\u0438 \u0434\u043B\u044F \u043D\u0435\u0451 \u043D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u043E \u043F\u043E\u0434\u0440\u043E\u0431\u043D\u043E\u0441\u0442\u044F\u0445",
    name: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0437\u0430\u0434\u0430\u0447\u0438",
    metrics: {
      calls: "\u0412\u044B\u0437\u043E\u0432\u044B",
      total: "\u0412\u0441\u0435\u0433\u043E \u0442\u043E\u043A\u0435\u043D\u043E\u0432",
      cost: "\u041E\u0446\u0435\u043D\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C",
      duration: "\u0414\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C"
    },
    buckets: {
      missInput: "\u0412\u0445\u043E\u0434 \u0431\u0435\u0437 \u043A\u0435\u0448\u0430",
      cacheRead: "\u0427\u0442\u0435\u043D\u0438\u0435 \u043A\u0435\u0448\u0430",
      cacheWrite: "\u0417\u0430\u043F\u0438\u0441\u044C \u043A\u0435\u0448\u0430",
      output: "\u0412\u044B\u0445\u043E\u0434"
    },
    summary: "\u0420\u0435\u0437\u044E\u043C\u0435 \u0437\u0430\u0434\u0430\u0447\u0438",
    summaryHelp: "\u0414\u0435\u0432\u044F\u0442\u044C \u043F\u043E\u043B\u0435\u0439 \u0440\u0435\u0437\u044E\u043C\u0435 \u0444\u0438\u043A\u0441\u0438\u0440\u0443\u044E\u0442 \u0446\u0435\u043B\u044C, \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0438 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0435 \u0448\u0430\u0433\u0438 \u0437\u0430\u0434\u0430\u0447\u0438. \u041E\u043D\u0438 \u0445\u0440\u0430\u043D\u044F\u0442\u0441\u044F \u0432 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E\u0439 \u0431\u0430\u0437\u0435 \u0438 \u043C\u043E\u0433\u0443\u0442 \u0431\u044B\u0442\u044C \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u044B \u0432 JSON/Markdown/CSV; \u0432 \u0436\u0443\u0440\u043D\u0430\u043B \u0441\u0435\u0441\u0441\u0438\u0438 \u0438\u043B\u0438 mnemon \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u0437\u0430\u043F\u0438\u0441\u044B\u0432\u0430\u0435\u0442\u0441\u044F.",
    autoDraft: "\u0421\u0433\u0435\u043D\u0435\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u043E \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438 (\u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E)",
    edited: "\u041E\u0442\u0440\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u043E",
    unsaved: "\u041D\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E",
    savedState: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E",
    saved: "\u0420\u0435\u0437\u044E\u043C\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E",
    saveSummary: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0440\u0435\u0437\u044E\u043C\u0435",
    writes: {
      tool: "\u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442",
      target: "\u0426\u0435\u043B\u044C",
      command: "\u041A\u043E\u043C\u0430\u043D\u0434\u0430",
      count: "\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E"
    },
    helpWrites: "\u0421\u0432\u043E\u0434\u043A\u0430 \u0444\u0430\u0439\u043B\u043E\u0432, \u0437\u0430\u043F\u0438\u0441\u0430\u043D\u043D\u044B\u0445 \u044D\u0442\u043E\u0439 \u0437\u0430\u0434\u0430\u0447\u0435\u0439, \u0438 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043D\u044B\u0445 \u043A\u043E\u043C\u0430\u043D\u0434 \u0441 \u0433\u0440\u0443\u043F\u043F\u0438\u0440\u043E\u0432\u043A\u043E\u0439 \u043F\u043E \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u0443 \u0438 \u0446\u0435\u043B\u0438 \u2014 \u0434\u043B\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u0444\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u043E\u0431\u044A\u0451\u043C\u0430 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0439.",
    toolCalls: "\u0432\u044B\u0437. \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432",
    emptyWrites: "\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0439 \u0444\u0430\u0439\u043B\u043E\u0432 \u0438 \u043A\u043E\u043C\u0430\u043D\u0434 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442",
    findings: "\u041D\u0430\u0445\u043E\u0434\u043A\u0438",
    helpFindings: "\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B \u0430\u043D\u0430\u043B\u0438\u0437\u0430 \u044D\u0442\u043E\u0439 \u0437\u0430\u0434\u0430\u0447\u0438 \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F \u0447\u0442\u0435\u043D\u0438\u044F (\u043F\u043E\u0432\u0442\u043E\u0440\u043D\u044B\u0435 \u0447\u0442\u0435\u043D\u0438\u044F, \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u044B\u0435 \u0441\u0431\u043E\u0440\u043A\u0438, \u0440\u0430\u0437\u0434\u0443\u0432\u0430\u043D\u0438\u0435 \u0448\u0430\u0433\u043E\u0432, \u0430\u043D\u043E\u043C\u0430\u043B\u0438\u0438 \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u0438 \u2026).",
    emptyFindings: "\u041D\u0430\u0445\u043E\u0434\u043E\u043A \u043D\u0435\u0442",
    calls: "\u0412\u044B\u0437\u043E\u0432\u044B (\u043F\u0435\u0440\u0432\u044B\u0435 50)",
    helpCalls: "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u0432\u044B\u0437\u043E\u0432\u044B \u043C\u043E\u0434\u0435\u043B\u0438 \u044D\u0442\u043E\u0439 \u0437\u0430\u0434\u0430\u0447\u0438 \u043F\u043E \u0432\u0440\u0435\u043C\u0435\u043D\u0438, \u0434\u043E 50 \u0441\u0442\u0440\u043E\u043A. \u041F\u043E\u043B\u043D\u044B\u0439 \u0441\u043F\u0438\u0441\u043E\u043A \u2014 \u0432\u043E \u0432\u043A\u043B\u0430\u0434\u043A\u0435 \xAB\u0412\u044B\u0437\u043E\u0432\u044B\xBB \u0441 \u0444\u0438\u043B\u044C\u0442\u0440\u043E\u043C \u043F\u043E \u0437\u0430\u0434\u0430\u0447\u0435.",
    emptyCalls: "\u0412\u044B\u0437\u043E\u0432\u043E\u0432 \u043D\u0435\u0442",
    export: "\u042D\u043A\u0441\u043F\u043E\u0440\u0442",
    writesTitle: "\u0417\u0430\u043F\u0438\u0441\u0438 / \u043A\u043E\u043C\u0430\u043D\u0434\u044B"
  },
  summary: {
    task: {
      objective: "\u0426\u0435\u043B\u044C",
      completed: "\u0412\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043D\u0430\u044F \u0440\u0430\u0431\u043E\u0442\u0430",
      decisions: "\u041A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 \u0440\u0435\u0448\u0435\u043D\u0438\u044F",
      files: "\u0418\u0437\u043C\u0435\u043D\u0451\u043D\u043D\u044B\u0435 \u0444\u0430\u0439\u043B\u044B",
      apiChanges: "\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F API",
      tests: "\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B \u0442\u0435\u0441\u0442\u043E\u0432",
      pending: "\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0435 \u0432\u043E\u043F\u0440\u043E\u0441\u044B",
      nextSteps: "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0435 \u0448\u0430\u0433\u0438",
      tokenStats: "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435 \u0442\u043E\u043A\u0435\u043D\u043E\u0432"
    }
  },
  projects: {
    title: "\u041F\u0440\u043E\u0435\u043A\u0442\u044B",
    help: {
      list: "\u041F\u0440\u043E\u0435\u043A\u0442\u044B \u0433\u0440\u0443\u043F\u043F\u0438\u0440\u0443\u044E\u0442 \u0441\u0435\u0441\u0441\u0438\u0438 \u0438 \u0437\u0430\u0434\u0430\u0447\u0438 \u043F\u043E \u0440\u0430\u0431\u043E\u0447\u0435\u043C\u0443 \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u0443. \u0421\u0442\u0430\u0442\u0443\u0441 \u0441\u0432\u043E\u0434\u043A\u0438 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442, \u0435\u0441\u0442\u044C \u043B\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u0440\u0435\u0437\u044E\u043C\u0435; \u0447\u0435\u0440\u043D\u043E\u0432\u044B\u0435 \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u0438 \u0441\u043E\u0437\u0434\u0430\u044E\u0442\u0441\u044F \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E."
    },
    empty: "\u041F\u0440\u043E\u0435\u043A\u0442\u043E\u0432 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u2014 \u043E\u043D\u0438 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u0434\u0438\u0430\u043B\u043E\u0433\u0430",
    open: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0432\u043E\u0434\u043A\u0443 \u043F\u0440\u043E\u0435\u043A\u0442\u0430",
    table: {
      project: "\u041F\u0443\u0442\u044C \u043F\u0440\u043E\u0435\u043A\u0442\u0430",
      sessions: "\u0421\u0435\u0441\u0441\u0438\u0438",
      tasks: "\u0417\u0430\u0434\u0430\u0447\u0438",
      calls: "\u0412\u044B\u0437\u043E\u0432\u044B",
      tokens: "\u0422\u043E\u043A\u0435\u043D\u044B",
      cost: "\u0421\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C",
      lastActivity: "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C",
      summary: "\u0421\u0432\u043E\u0434\u043A\u0430"
    },
    summary: {
      saved: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E",
      draft: "\u0427\u0435\u0440\u043D\u043E\u0432\u0438\u043A",
      none: "\u041D\u0435\u0442 \u0441\u0432\u043E\u0434\u043A\u0438"
    },
    editor: {
      title: "\u0421\u0432\u043E\u0434\u043A\u0430 \u043F\u0440\u043E\u0435\u043A\u0442\u0430",
      help: "\u0412\u043E\u0441\u0435\u043C\u044C \u0440\u0430\u0437\u0434\u0435\u043B\u043E\u0432 \u0441\u0432\u043E\u0434\u043A\u0438 \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u0445\u0440\u0430\u043D\u044F\u0442\u0441\u044F \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E \u0434\u043B\u044F \u0444\u0438\u043A\u0441\u0430\u0446\u0438\u0438 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u044F \u0438 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0438\u0439 \u043F\u0440\u043E\u0435\u043A\u0442\u0430. \u0427\u0435\u0440\u043D\u043E\u0432\u0438\u043A\u0438 \u0441\u043E\u0437\u0434\u0430\u044E\u0442\u0441\u044F \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E; \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u043E\u0442\u0440\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u043E\u0439 \u0432\u0435\u0440\u0441\u0438\u0438 \u0441\u043E\u0437\u0434\u0430\u0451\u0442 \u043D\u043E\u0432\u0443\u044E \u0432\u0435\u0440\u0441\u0438\u044E \u0441 \u0443\u0432\u0435\u043B\u0438\u0447\u0435\u043D\u043D\u044B\u043C \u043D\u043E\u043C\u0435\u0440\u043E\u043C \u0438 \u0437\u0430\u043C\u0435\u043D\u044F\u0435\u0442 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A. \u0412 mnemon \u0438\u043B\u0438 \u0436\u0443\u0440\u043D\u0430\u043B \u0441\u0435\u0441\u0441\u0438\u0438 \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u0437\u0430\u043F\u0438\u0441\u044B\u0432\u0430\u0435\u0442\u0441\u044F.",
      close: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
      save: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0441\u0432\u043E\u0434\u043A\u0443",
      savedNote: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E",
      draftHint: "\u042D\u0442\u043E \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E \u0441\u0433\u0435\u043D\u0435\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0435 \u0447\u0435\u0440\u043D\u043E\u0432\u044B\u0435 \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u0438; \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u0441\u043E\u0437\u0434\u0430\u0442\u044C \u0432\u0435\u0440\u0441\u0438\u044E",
      draftSuggestions: "\u0427\u0435\u0440\u043D\u043E\u0432\u044B\u0435 \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u0438",
      applyDraft: "\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C \u0432\u0441\u0435 \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A\u0438",
      helpDraft: "\u0427\u0435\u0440\u043D\u043E\u0432\u044B\u0435 \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u0438 \u2014 \u044D\u0442\u043E \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u044B\u0439 \u0442\u0435\u043A\u0441\u0442; \u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u0437\u0430\u043F\u043E\u043B\u043D\u044F\u0435\u0442 \u0440\u0430\u0437\u0434\u0435\u043B\u044B, \u043D\u043E \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0432\u0441\u0451 \u0440\u0430\u0432\u043D\u043E \u043D\u0443\u0436\u043D\u043E."
    },
    section: {
      overview: "\u041E\u0431\u0437\u043E\u0440",
      architecture: "\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u0430",
      database: "\u0411\u0430\u0437\u0430 \u0434\u0430\u043D\u043D\u044B\u0445",
      apis: "\u041A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 API",
      completed: "\u0417\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u044B\u0435 \u043C\u043E\u0434\u0443\u043B\u0438",
      status: "\u0422\u0435\u043A\u0443\u0449\u0435\u0435 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435",
      pending: "\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0435 \u0432\u043E\u043F\u0440\u043E\u0441\u044B",
      constraints: "\u041E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0438\u044F \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F"
    }
  },
  auto: {
    help: "\u0420\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u0435 AUTO: \u043A\u043B\u0430\u0441\u0441\u0438\u0444\u0438\u0446\u0438\u0440\u0443\u0435\u0442 \u043A\u0430\u0436\u0434\u0443\u044E \u0437\u0430\u0434\u0430\u0447\u0443 \u043F\u043E \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u043C \u0441\u0438\u0433\u043D\u0430\u043B\u0430\u043C \u0438 \u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0442 \u0441 OFF/LOW; \u0442\u043E\u043B\u044C\u043A\u043E \u0441\u0431\u043E\u0438 \u0440\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u044F \u043F\u043E\u0432\u044B\u0448\u0430\u044E\u0442 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u043D\u0430 \u043E\u0434\u0438\u043D (OFF \u2192 LOW \u2192 HIGH \u2192 MAX), \u0430 \u0441\u0431\u043E\u0438 \u0441\u0440\u0435\u0434\u044B (\u043F\u0443\u0442\u044C, \u043F\u0440\u0430\u0432\u0430, \u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E\u0441\u0442\u0438, \u0441\u0435\u0442\u044C) \u043D\u0438\u043A\u043E\u0433\u0434\u0430 \u043D\u0435 \u043F\u043E\u0432\u044B\u0448\u0430\u044E\u0442. \u0422\u043E\u043B\u044C\u043A\u043E \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u043F\u0440\u0430\u0432\u0438\u043B\u0430, \u0431\u0435\u0437 \u0434\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0445 \u0432\u044B\u0437\u043E\u0432\u043E\u0432 \u043C\u043E\u0434\u0435\u043B\u0438; \u0440\u0443\u0447\u043D\u043E\u0439 \u0432\u044B\u0431\u043E\u0440 \u0443\u0440\u043E\u0432\u043D\u044F \u043E\u0442\u043A\u043B\u044E\u0447\u0430\u0435\u0442 AUTO.",
    chipTitle: "\u0421\u0442\u0430\u0442\u0443\u0441 AUTO: \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u0440\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u044F \u0441\u043B\u0435\u0434\u0443\u0435\u0442 \u0441\u043B\u043E\u0436\u043D\u043E\u0441\u0442\u0438 \u0437\u0430\u0434\u0430\u0447\u0438; \u0440\u0443\u0447\u043D\u043E\u0439 \u0432\u044B\u0431\u043E\u0440 \u0443\u0440\u043E\u0432\u043D\u044F \u043E\u0442\u043A\u043B\u044E\u0447\u0430\u0435\u0442 AUTO",
    mode: {
      auto: "AUTO",
      manual: "\u0420\u0443\u0447\u043D\u043E\u0439",
      off: "\u0412\u044B\u043A\u043B.",
      unknown: "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E"
    },
    effort: {
      off: "\u0412\u044B\u043A\u043B.",
      low: "\u041D\u0438\u0437\u043A\u043E\u0435",
      high: "\u0412\u044B\u0441\u043E\u043A\u043E\u0435",
      max: "\u041C\u0430\u043A\u0441."
    },
    effortShort: {
      off: "\u0412\u044B\u043A\u043B.",
      low: "\u041D\u0438\u0437\u043A.",
      high: "\u0412\u044B\u0441.",
      max: "\u041C\u0430\u043A\u0441."
    },
    menu: {
      aria: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043C\u0435\u043D\u044E \u0440\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u044F AUTO",
      title: "\u0420\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u0435 AUTO",
      groupAuto: "\u0410\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438",
      auto: "AUTO",
      autoHint: "\u0412\u044B\u0431\u0438\u0440\u0430\u0442\u044C \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u0434\u043B\u044F \u043A\u0430\u0436\u0434\u043E\u0439 \u0437\u0430\u0434\u0430\u0447\u0438; \u043F\u043E\u0432\u044B\u0448\u0430\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u0440\u0438 \u0441\u0431\u043E\u044F\u0445 \u0440\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u044F",
      manual: "\u0420\u0443\u0447\u043D\u043E\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C",
      decision: "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0435 \u0440\u0435\u0448\u0435\u043D\u0438\u0435",
      stage: "\u044D\u0442\u0430\u043F",
      noDecision: "\u0420\u0435\u0448\u0435\u043D\u0438\u0439 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442",
      unavailable: "\u0421\u0435\u0440\u0432\u0438\u0441 AUTO \u043D\u0435 \u0433\u043E\u0442\u043E\u0432 (\u044D\u043D\u0434\u043F\u043E\u0438\u043D\u0442\u044B \u0445\u043E\u0441\u0442\u0430 \u043E\u0442\u043A\u043B\u044E\u0447\u0435\u043D\u044B)",
      working: "\u0412\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442\u0441\u044F\u2026"
    },
    manualFallback: "AUTO \u043E\u0442\u043A\u043B\u044E\u0447\u0451\u043D, \u043D\u043E \u0448\u0442\u0430\u0442\u043D\u044B\u0439 \u0432\u044B\u0431\u043E\u0440 \u0443\u0440\u043E\u0432\u043D\u044F \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D; \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u0435 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u0432 \u0441\u0435\u043B\u0435\u043A\u0442\u043E\u0440\u0435 \u043C\u043E\u0434\u0435\u043B\u0438.",
    manualFailed: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u044B\u0439\u0442\u0438 \u0438\u0437 AUTO, \u0430 \u0448\u0442\u0430\u0442\u043D\u044B\u0439 \u0432\u044B\u0431\u043E\u0440 \u0443\u0440\u043E\u0432\u043D\u044F \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D; \u043F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u0441\u0435\u0440\u0432\u0438\u0441\u0430.",
    estimated: "\u041E\u0446\u0435\u043D\u043A\u0430",
    kpi: {
      saved: "\u0421\u044D\u043A\u043E\u043D\u043E\u043C\u043B\u0435\u043D\u043E",
      extra: "\u041F\u0435\u0440\u0435\u0440\u0430\u0441\u0445\u043E\u0434",
      savedVsManual: "\u042D\u043A\u043E\u043D\u043E\u043C\u0438\u044F \u043E\u0442\u043D. \u0440\u0443\u0447\u043D\u043E\u0433\u043E",
      extraVsManual: "\u041F\u0435\u0440\u0435\u0440\u0430\u0441\u0445\u043E\u0434 \u043E\u0442\u043D. \u0440\u0443\u0447\u043D\u043E\u0433\u043E",
      autoManual: "AUTO / \u0440\u0443\u0447\u043D\u043E\u0439",
      savedHint: "\u0420\u0443\u0447\u043D\u043E\u0439 \u2212 AUTO; \u043F\u043E\u043B\u043E\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043E\u0437\u043D\u0430\u0447\u0430\u0435\u0442 \u044D\u043A\u043E\u043D\u043E\u043C\u0438\u044E AUTO",
      savedHelp: "\u0420\u0430\u0437\u043D\u0438\u0446\u0430 \u0441\u0440\u0435\u0434\u043D\u0435\u0433\u043E \u0447\u0438\u0441\u043B\u0430 \u0442\u043E\u043A\u0435\u043D\u043E\u0432 \u043D\u0430 \u0437\u0430\u0434\u0430\u0447\u0443 (\u0440\u0443\u0447\u043D\u043E\u0439 \u2212 AUTO); \u043F\u043E\u043B\u043E\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043E\u0437\u043D\u0430\u0447\u0430\u0435\u0442 \u044D\u043A\u043E\u043D\u043E\u043C\u0438\u044E AUTO.",
      noBaseline: "\u041D\u0435\u0442 \u0431\u0430\u0437\u043E\u0432\u043E\u0439 \u043B\u0438\u043D\u0438\u0438"
    },
    unavailable: "\u0414\u0430\u043D\u043D\u044B\u0435 AUTO \u043D\u0435 \u0433\u043E\u0442\u043E\u0432\u044B: \u044D\u043D\u0434\u043F\u043E\u0438\u043D\u0442\u044B \u0445\u043E\u0441\u0442\u0430 /auto/* \u0435\u0449\u0451 \u043D\u0435 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u044B.",
    action: {
      classify: "\u041A\u043B\u0430\u0441\u0441\u0438\u0444\u0438\u0446\u0438\u0440\u043E\u0432\u0430\u0442\u044C",
      escalate: "\u041F\u043E\u0432\u044B\u0441\u0438\u0442\u044C",
      hold: "\u041E\u0441\u0442\u0430\u0432\u0438\u0442\u044C",
      reset: "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C",
      "manual-exit": "\u0420\u0443\u0447\u043D\u043E\u0439 \u0432\u044B\u0445\u043E\u0434",
      skip: "\u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C"
    },
    compare: {
      title: "AUTO \u0438 \u0440\u0443\u0447\u043D\u043E\u0439 \u0440\u0435\u0436\u0438\u043C",
      metric: "\u041C\u0435\u0442\u0440\u0438\u043A\u0430",
      tasks: "\u0417\u0430\u0434\u0430\u0447\u0438",
      calls: "\u0412\u044B\u0437\u043E\u0432\u044B",
      inputTokens: "\u0412\u0445\u043E\u0434 \u0431\u0435\u0437 \u043A\u0435\u0448\u0430",
      cacheReadTokens: "\u0427\u0442\u0435\u043D\u0438\u0435 \u043A\u0435\u0448\u0430",
      outputTokens: "\u0412\u044B\u0445\u043E\u0434",
      reasoningTokens: "\u0422\u043E\u043A\u0435\u043D\u044B \u0440\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u044F",
      reasoningNote: "\u0422\u043E\u043A\u0435\u043D\u044B \u0440\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u044F: \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442\u0441\u044F \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 API, \u0435\u0441\u043B\u0438 \u043E\u043D\u043E \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E; \u0438\u043D\u0430\u0447\u0435 \u043E\u043D\u0438 \u043E\u0446\u0435\u043D\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u043F\u043E \u0431\u043B\u043E\u043A\u0430\u043C \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0433\u043E \u0440\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u044F \u0438 \u043F\u043E\u043C\u0435\u0447\u0430\u044E\u0442\u0441\u044F \u043A\u0430\u043A \u043E\u0446\u0435\u043D\u043E\u0447\u043D\u044B\u0435.",
      estimatedSuffix: "(\u043E\u0446\u0435\u043D\u043A\u0430)",
      estimatedTitle: "\u041E\u0446\u0435\u043D\u043E\u0447\u043D\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435: API \u043D\u0435 \u0432\u0435\u0440\u043D\u0443\u043B \u0442\u043E\u043A\u0435\u043D\u044B \u0440\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u044F, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043E\u0446\u0435\u043D\u0435\u043D\u043E \u043F\u043E \u0431\u043B\u043E\u043A\u0430\u043C \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0433\u043E \u0440\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u044F (\u044D\u0442\u043E \u043D\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 API).",
      groupUsage: "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435",
      groupEfficiency: "\u042D\u0444\u0444\u0435\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C",
      totalHelp: "\u0421\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u0435 \u043E\u0431\u0449\u0435\u0433\u043E \u0447\u0438\u0441\u043B\u0430 \u0442\u043E\u043A\u0435\u043D\u043E\u0432 \u043C\u0435\u0436\u0434\u0443 AUTO \u0438 \u0440\u0443\u0447\u043D\u044B\u043C \u0440\u0435\u0436\u0438\u043C\u043E\u043C. \u0412 \u0441\u0442\u043E\u043B\u0431\u0446\u0435 AUTO \u043F\u043E\u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0437\u043D\u0430\u0447\u043E\u043A \xAB\u041E\u0446\u0435\u043D\u043A\u0430\xBB, \u0435\u0441\u043B\u0438 \u0432 \u043D\u0435\u0433\u043E \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u044B \u043E\u0446\u0435\u043D\u043E\u0447\u043D\u044B\u0435 \u0442\u043E\u043A\u0435\u043D\u044B \u0440\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u044F.",
      callsHelp: "\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0432\u044B\u0437\u043E\u0432\u043E\u0432. \u041E\u0434\u043D\u0430 \u0437\u0430\u0434\u0430\u0447\u0430 AUTO \u043C\u043E\u0436\u0435\u0442 \u0432\u043A\u043B\u044E\u0447\u0430\u0442\u044C \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0432\u044B\u0437\u043E\u0432\u043E\u0432, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u044D\u0442\u043E \u0447\u0438\u0441\u043B\u043E \u043E\u0442\u043B\u0438\u0447\u0430\u0435\u0442\u0441\u044F \u043E\u0442 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u0430 \u0437\u0430\u0434\u0430\u0447.",
      successHint: "\u0417\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E \xF7 \u0432\u0441\u0435\u0433\u043E \u0445\u043E\u0434\u043E\u0432",
      tableTitle: "\u041C\u0435\u0442\u0440\u0438\u043A\u0438",
      totalTokens: "\u0412\u0441\u0435\u0433\u043E \u0442\u043E\u043A\u0435\u043D\u043E\u0432",
      cost: "\u041E\u0446\u0435\u043D\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C",
      successRate: "\u0423\u0441\u043F\u0435\u0448\u043D\u043E\u0441\u0442\u044C \u0437\u0430\u0434\u0430\u0447",
      avgTokensPerTask: "\u0421\u0440\u0435\u0434\u043D\u0435\u0435 \u0442\u043E\u043A\u0435\u043D\u043E\u0432 \u043D\u0430 \u0437\u0430\u0434\u0430\u0447\u0443",
      effortDistribution: "\u0420\u0430\u0441\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u0435 \u0443\u0441\u0438\u043B\u0438\u0439",
      noEffort: "\u0414\u0430\u043D\u043D\u044B\u0445 \u043E\u0431 \u0443\u0441\u0438\u043B\u0438\u044F\u0445 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442",
      estimates: "\u0412\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u043E\u0446\u0435\u043D\u043A\u0438",
      decisionsUnit: "\u0440\u0435\u0448.",
      escalationsUnit: "\u043F\u043E\u0432\u044B\u0448."
    },
    history: {
      empty: "\u0420\u0435\u0448\u0435\u043D\u0438\u0439 AUTO \u043F\u043E\u043A\u0430 \u043D\u0435\u0442",
      time: "\u0412\u0440\u0435\u043C\u044F",
      session: "\u0421\u0435\u0441\u0441\u0438\u044F",
      task: "\u0417\u0430\u0434\u0430\u0447\u0430",
      action: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435",
      effort: "\u0423\u0441\u0438\u043B\u0438\u0435",
      stage: "\u042D\u0442\u0430\u043F",
      reason: "\u041F\u0440\u0438\u0447\u0438\u043D\u0430",
      applied: "\u041F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u043E",
      appliedYes: "\u041F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u043E",
      appliedNo: "\u0422\u043E\u043B\u044C\u043A\u043E \u0437\u0430\u043F\u0438\u0441\u0430\u043D\u043E"
    }
  },
  "live.today": "\u0421\u0435\u0433\u043E\u0434\u043D\u044F",
  "live.session": "\u0421\u0435\u0441\u0441\u0438\u044F",
  "live.saved": "\u0421\u044D\u043A\u043E\u043D\u043E\u043C\u043B\u0435\u043D\u043E (\u043E\u0446\u0435\u043D\u043A\u0430)",
  "live.savedCost": "\u0421\u044D\u043A\u043E\u043D\u043E\u043C\u043B\u0435\u043D\u043D\u0430\u044F \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C",
  "live.priceUnset": "\u0426\u0435\u043D\u0430 \u043D\u0435 \u0437\u0430\u0434\u0430\u043D\u0430",
  "live.loadReference": "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u044B\u0435 \u0446\u0435\u043D\u044B",
  "live.referenceNone": "\u041D\u0435\u0442 \u043F\u043E\u0434\u0445\u043E\u0434\u044F\u0449\u0435\u0439 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u043E\u0439 \u0446\u0435\u043D\u044B \u2014 \u0437\u0430\u0434\u0430\u0439\u0442\u0435 \u0435\u0451 \u0432\u0440\u0443\u0447\u043D\u0443\u044E \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445",
  "live.hide": "\u0421\u043A\u0440\u044B\u0442\u044C \u0436\u0438\u0432\u0443\u044E \u043F\u0430\u043D\u0435\u043B\u044C",
  "live.hint": "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u0430\u043D\u0435\u043B\u044C \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u0442\u043E\u043A\u0435\u043D\u0430\u043C\u0438",
  "live.loading": "\u2026",
  "live.calls": "\u0412\u044B\u0437\u043E\u0432\u044B",
  "live.sessionTokens": "\u0421\u0435\u0441\u0441\u0438\u044F",
  "live.context": "\u041A\u043E\u043D\u0442\u0435\u043A\u0441\u0442",
  "live.ofWindow": "\u0438\u0437 \u043E\u043A\u043D\u0430",
  "live.compressMarker": "\u041B\u0438\u043D\u0438\u044F \u0441\u0436\u0430\u0442\u0438\u044F (\u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0430): \u044D\u0442\u043E\u0442 \u043F\u043B\u0430\u0433\u0438\u043D \u043D\u0438\u043A\u043E\u0433\u0434\u0430 \u043D\u0435 \u0441\u0436\u0438\u043C\u0430\u0435\u0442 \u0438\u0441\u0442\u043E\u0440\u0438\u044E",
  "live.show": "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043F\u0430\u043D\u0435\u043B\u044C \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F",
  "auto.labelTagTitle": "AUTO \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442 \u0443\u0441\u0438\u043B\u0438\u0435 \u0440\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u044F",
  brand: {
    zhName: "\u667A\u63A7\u5F15\u64CE",
    enName: "ControlX",
    tagline: "\u0414\u0432\u0438\u0436\u043E\u043A \u043E\u043F\u0442\u0438\u043C\u0438\u0437\u0430\u0446\u0438\u0438 AI-\u0440\u0435\u0441\u0443\u0440\u0441\u043E\u0432",
    slogan: "\u041F\u0443\u0441\u0442\u044C AI \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0443\u043C\u043D\u0435\u0435, \u0430 \u043D\u0435 \u0431\u043E\u043B\u044C\u0448\u0435."
  },
  "overview.scopeNote": "\u041E\u0431\u043B\u0430\u0441\u0442\u044C \u043F\u0440\u0438\u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u043A \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u043D\u043E\u0439 \u0441\u0442\u0440\u043E\u043A\u0435; \u0442\u0435\u043A\u0443\u0449\u0438\u0435 \u0438\u0442\u043E\u0433\u0438 \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u0432\u0438\u0434\u0438\u043C\u044B\u043C\u0438",
  "overview.trend.expand": "\u0420\u0430\u0437\u0432\u0435\u0440\u043D\u0443\u0442\u044C",
  "overview.trend.collapse": "\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C",
  "auto.inline.title": "AUTO: \u0432\u044B\u0431\u043E\u0440 \u0443\u0441\u0438\u043B\u0438\u044F \u0440\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u044F \u043F\u043E \u0441\u043B\u043E\u0436\u043D\u043E\u0441\u0442\u0438 \u0437\u0430\u0434\u0430\u0447\u0438 (\u0440\u0443\u0447\u043D\u044B\u0435 OFF/LOW/HIGH/MAX \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u0432 \u043C\u0435\u043D\u044E)",
  "live.savedShort": "\u0421\u044D\u043A\u043E\u043D\u043E\u043C\u043B\u0435\u043D\u043E",
  "live.balance": "\u0411\u0430\u043B\u0430\u043D\u0441",
  "live.metric.input": "\u0412\u0445\u043E\u0434",
  "live.metric.compressed": "\u0421\u044D\u043A\u043E\u043D\u043E\u043C\u043B\u0435\u043D\u043E",
  "live.metric.cacheHit": "\u041A\u0435\u0448",
  "live.metric.billable": "\u041E\u043F\u043B\u0430\u0447\u0438\u0432\u0430\u0435\u043C\u043E",
  "live.metric.context": "\u041A\u043E\u043D\u0442\u0435\u043A\u0441\u0442",
  "live.noData": "\u043D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445",
  "live.zero": "0",
  "live.hint.input": "\u0412\u0441\u0435 \u0432\u0445\u043E\u0434\u043D\u044B\u0435 \u0442\u043E\u043A\u0435\u043D\u044B \u0440\u0435\u0430\u043B\u044C\u043D\u044B\u0445 \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432 \u044D\u0442\u043E\u0439 \u0441\u0435\u0441\u0441\u0438\u0438 (\u0432\u043A\u043B\u044E\u0447\u0430\u044F \u0441\u0443\u0431\u0430\u0433\u0435\u043D\u0442\u043E\u0432), \u043F\u043E \u0434\u0430\u043D\u043D\u044B\u043C \u043F\u0440\u043E\u0432\u0430\u0439\u0434\u0435\u0440\u0430.",
  "live.hint.compressed": "\u0422\u043E\u043A\u0435\u043D\u044B, \u0443\u0431\u0440\u0430\u043D\u043D\u044B\u0435 \u0441\u0436\u0430\u0442\u0438\u0435\u043C \u0432\u044B\u0432\u043E\u0434\u0430 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432, \u043A\u043E\u0442\u043E\u0440\u043E\u0435 \u0440\u0435\u0430\u043B\u044C\u043D\u043E \u043F\u0440\u0438\u043C\u0435\u043D\u044F\u043B\u043E\u0441\u044C \u043A \u0437\u0430\u043F\u0440\u043E\u0441\u0430\u043C \u043C\u043E\u0434\u0435\u043B\u0438 (\u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u0430\u044F \u043E\u0446\u0435\u043D\u043A\u0430).",
  "live.hint.cacheHit": "\u0412\u0445\u043E\u0434\u043D\u044B\u0435 \u0442\u043E\u043A\u0435\u043D\u044B \u0441 \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0435\u043C \u0432 \u043A\u0435\u0448 \u043F\u043E \u0434\u0430\u043D\u043D\u044B\u043C \u043F\u0440\u043E\u0432\u0430\u0439\u0434\u0435\u0440\u0430 (cache_read_input_tokens); \u0435\u0441\u043B\u0438 \u0434\u0430\u043D\u043D\u044B\u0445 \u043D\u0435\u0442, \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442\u0441\u044F \xAB\u043D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445\xBB.",
  "live.hint.billable": "\u0412\u0445\u043E\u0434\u043D\u044B\u0435 \u0442\u043E\u043A\u0435\u043D\u044B \u043F\u043E \u043F\u043E\u043B\u043D\u043E\u0439 \u0446\u0435\u043D\u0435 = \u0432\u0445\u043E\u0434 \u0431\u0435\u0437 \u043A\u0435\u0448\u0430 + \u0437\u0430\u043F\u0438\u0441\u044C \u043A\u0435\u0448\u0430; \u0447\u0442\u0435\u043D\u0438\u0435 \u043A\u0435\u0448\u0430 \u043E\u043F\u043B\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E \u043F\u043E \u0441\u043D\u0438\u0436\u0435\u043D\u043D\u043E\u0439 \u0446\u0435\u043D\u0435.",
  "live.hint.context": "\u0422\u043E\u043A\u0435\u043D\u044B \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0430, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0437\u0430\u043F\u0440\u043E\u0441; \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D\u044B \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E \u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u043C \u043E\u0446\u0435\u043D\u0449\u0438\u043A\u043E\u043C tokenMeter.",
  "benefit.unavailable": "\u041E\u0446\u0435\u043D\u043A\u0430 \u0432\u044B\u0433\u043E\u0434\u044B \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 (\u0441\u0435\u0440\u0432\u0438\u0441 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0438 \u043D\u0435 \u0433\u043E\u0442\u043E\u0432)",
  budget: {
    title: "\u0411\u044E\u0434\u0436\u0435\u0442",
    help: "\u0417\u0430\u0434\u0430\u0439\u0442\u0435 \u043B\u0438\u043C\u0438\u0442 \u0432 \u0442\u043E\u043A\u0435\u043D\u0430\u0445 \u0438\u043B\u0438 \u0434\u0435\u043D\u044C\u0433\u0430\u0445. ControlX \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442 \u0435\u0433\u043E \u043F\u0435\u0440\u0435\u0434 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u043C \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u043C \u043A \u043C\u043E\u0434\u0435\u043B\u0438 \u0438 \u043F\u0440\u0438 \u0441\u0440\u0430\u0431\u0430\u0442\u044B\u0432\u0430\u043D\u0438\u0438 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0438\u0442\u0435\u043B\u044F \u043F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442 \u0448\u0430\u0433, \u0447\u0442\u043E\u0431\u044B \u0432\u044B \u043F\u0440\u0438\u043D\u044F\u043B\u0438 \u0440\u0435\u0448\u0435\u043D\u0438\u0435. \u0421\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C \u043E\u0446\u0435\u043D\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E \u043F\u043E \u043F\u0440\u0430\u0439\u0441-\u043B\u0438\u0441\u0442\u0443, \u0430 \u043D\u0435 \u043F\u043E \u0441\u0447\u0451\u0442\u0443 \u043F\u0440\u043E\u0432\u0430\u0439\u0434\u0435\u0440\u0430.",
    status: {
      off: "\u0412\u044B\u043A\u043B.",
      unset: "\u041D\u0435\u0442 \u043B\u0438\u043C\u0438\u0442\u0430",
      ok: "\u041E\u041A",
      warn: "\u041F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435",
      gate: "\u0411\u044E\u0434\u0436\u0435\u0442\u043D\u044B\u0439 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0438\u0442\u0435\u043B\u044C",
      unavailable: "\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E"
    },
    scope: {
      day: "\u0421\u0435\u0433\u043E\u0434\u043D\u044F",
      session: "\u042D\u0442\u0430 \u0441\u0435\u0441\u0441\u0438\u044F",
      task: "\u042D\u0442\u0430 \u0437\u0430\u0434\u0430\u0447\u0430"
    },
    unit: {
      tokens: "\u0422\u043E\u043A\u0435\u043D\u044B (\u041C)",
      money: "\u0414\u0435\u043D\u044C\u0433\u0438"
    },
    todayLimit: "\u0411\u044E\u0434\u0436\u0435\u0442 \u043D\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F",
    todayUsed: "\u0418\u0437\u0440\u0430\u0441\u0445\u043E\u0434\u043E\u0432\u0430\u043D\u043E \u0441\u0435\u0433\u043E\u0434\u043D\u044F",
    todayRemaining: "\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C \u0441\u0435\u0433\u043E\u0434\u043D\u044F",
    nextEstimate: "\u041E\u0446\u0435\u043D\u043A\u0430 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u0430",
    nextEstimateHelp: "\u0412\u0445\u043E\u0434 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442 \u0442\u0435\u043A\u0443\u0449\u0438\u0439 \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442 \u0438\u043B\u0438 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435; \u0432\u044B\u0445\u043E\u0434 \u2014 \u0438\u0441\u0442\u043E\u0440\u0438\u044E p50\u2013p80 \u0434\u043B\u044F \u0442\u043E\u0439 \u0436\u0435 \u043C\u043E\u0434\u0435\u043B\u0438 \u0438 \u0442\u0438\u043F\u0430 \u0437\u0430\u0434\u0430\u0447\u0438. \u041F\u0440\u0438 \u043C\u0435\u043D\u0435\u0435 \u0447\u0435\u043C 3 \u0432\u0430\u043B\u0438\u0434\u043D\u044B\u0445 \u0432\u044B\u0431\u043E\u0440\u043A\u0430\u0445 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u2014. \u0412\u043D\u0435\u0448\u043D\u044F\u044F \u043C\u043E\u0434\u0435\u043B\u044C \u043D\u0435 \u0432\u044B\u0437\u044B\u0432\u0430\u0435\u0442\u0441\u044F.",
    progress: "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435 \u0431\u044E\u0434\u0436\u0435\u0442\u0430",
    progressHelp: "\u041B\u0438\u043C\u0438\u0442 \xAB\u0421\u0435\u0433\u043E\u0434\u043D\u044F\xBB \u0441\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0432 \u043C\u0435\u0441\u0442\u043D\u0443\u044E \u043F\u043E\u043B\u043D\u043E\u0447\u044C; \u044D\u0442\u0430 \u0441\u0435\u0441\u0441\u0438\u044F \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u0441\u0443\u0431\u0430\u0433\u0435\u043D\u0442\u043E\u0432; \u0437\u0430\u0434\u0430\u0447\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442 \u0441\u0432\u043E\u044E \u043F\u0440\u0438\u043D\u0430\u0434\u043B\u0435\u0436\u043D\u043E\u0441\u0442\u044C \u043F\u043E\u0441\u043B\u0435 \u043F\u0430\u0443\u0437\u044B \u0438 \u0432\u043E\u0437\u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F \u043F\u043E \u0431\u044E\u0434\u0436\u0435\u0442\u0443. \u0421\u0440\u0430\u0431\u0430\u0442\u044B\u0432\u0430\u0435\u0442 \u043B\u044E\u0431\u0430\u044F \u043E\u0431\u043B\u0430\u0441\u0442\u044C, \u0434\u043E\u0441\u0442\u0438\u0433\u0448\u0430\u044F \u043B\u0438\u043C\u0438\u0442\u0430.",
    unlimited: "\u0411\u0435\u0437 \u043B\u0438\u043C\u0438\u0442\u0430",
    unavailable: "\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E",
    line80: "\u041F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435 80%",
    line100: "\u041E\u0433\u0440\u0430\u043D\u0438\u0447\u0438\u0442\u0435\u043B\u044C 100%",
    used: "\u0418\u0437\u0440\u0430\u0441\u0445\u043E\u0434\u043E\u0432\u0430\u043D\u043E",
    remaining: "\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C",
    estimate: {
      input: "\u0412\u0445\u043E\u0434",
      output: "\u0412\u044B\u0445\u043E\u0434",
      range: "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0437\u0430\u043F\u0440\u043E\u0441",
      samples: "\u0412\u044B\u0431\u043E\u0440\u043E\u043A",
      source: "\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A",
      estimated: "\u041E\u0446\u0435\u043D\u043A\u0430",
      unavailable: "\u041E\u0446\u0435\u043D\u043A\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430",
      reason: {
        insufficient_samples: "\u041C\u0435\u043D\u0435\u0435 3 \u0432\u0430\u043B\u0438\u0434\u043D\u044B\u0445 \u0432\u044B\u0431\u043E\u0440\u043E\u043A",
        no_model: "\u0417\u0430\u043F\u0440\u043E\u0441\u043E\u0432 \u043A \u043C\u043E\u0434\u0435\u043B\u0438 \u0435\u0449\u0451 \u043D\u0435 \u0431\u044B\u043B\u043E",
        no_input: "\u0414\u0430\u043D\u043D\u044B\u0445 \u043E \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0435 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442",
        price_unavailable: "\u041F\u0440\u0430\u0439\u0441-\u043B\u0438\u0441\u0442 \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D \u043D\u0435 \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E",
        no_session: "\u0421\u0435\u0441\u0441\u0438\u0438 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442",
        samples_unavailable: "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430",
        disabled: "\u041E\u0446\u0435\u043D\u043A\u0430 \u043E\u0442\u043A\u043B\u044E\u0447\u0435\u043D\u0430"
      }
    },
    source: {
      same_model_same_task: "\u0422\u0430 \u0436\u0435 \u043C\u043E\u0434\u0435\u043B\u044C \xB7 \u0442\u043E\u0442 \u0436\u0435 \u0442\u0438\u043F \u0437\u0430\u0434\u0430\u0447\u0438",
      same_model_fallback: "\u0422\u0430 \u0436\u0435 \u043C\u043E\u0434\u0435\u043B\u044C \xB7 \u0434\u0440\u0443\u0433\u0438\u0435 \u0437\u0430\u0434\u0430\u0447\u0438"
    },
    estimatedNotice: "\u041B\u043E\u043A\u0430\u043B\u044C\u043D\u0430\u044F \u043E\u0446\u0435\u043D\u043A\u0430, \u0430 \u043D\u0435 \u0441\u0447\u0451\u0442 \u043F\u0440\u043E\u0432\u0430\u0439\u0434\u0435\u0440\u0430",
    priceIncomplete: "\u0414\u0435\u043D\u0435\u0436\u043D\u044B\u0439 \u0431\u044E\u0434\u0436\u0435\u0442 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D: \u043F\u0440\u0430\u0439\u0441-\u043B\u0438\u0441\u0442 \u043D\u0435\u043F\u043E\u043B\u043D\u044B\u0439. \u0417\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0446\u0435\u043D\u044B \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0438\u0442\u0435\u0441\u044C \u043D\u0430 \u0431\u044E\u0434\u0436\u0435\u0442 \u0432 \u0442\u043E\u043A\u0435\u043D\u0430\u0445.",
    lastError: "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0431\u044E\u0434\u0436\u0435\u0442\u0430 \u043D\u0435 \u0443\u0434\u0430\u043B\u0430\u0441\u044C; \u0438\u0441\u0445\u043E\u0434\u043D\u0430\u044F \u0437\u0430\u0434\u0430\u0447\u0430 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u0435\u0442\u0441\u044F. \u0417\u0430\u0449\u0438\u0442\u0430 \u0431\u044E\u0434\u0436\u0435\u0442\u0430 \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430.",
    events: "\u0421\u043E\u0431\u044B\u0442\u0438\u044F \u0431\u044E\u0434\u0436\u0435\u0442\u0430",
    eventsHelp: "\u0425\u0440\u0430\u043D\u044F\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E, \u043D\u0435 \u0431\u043E\u043B\u0435\u0435 1000 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0445 \u0441\u0442\u0440\u043E\u043A. \u0417\u0430\u043F\u0438\u0441\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F, \u0441\u0440\u0430\u0431\u0430\u0442\u044B\u0432\u0430\u043D\u0438\u044F \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0438\u0442\u0435\u043B\u044F, \u0440\u0435\u0448\u0435\u043D\u0438\u044F \u0438 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A.",
    eventsEmpty: "\u0421\u043E\u0431\u044B\u0442\u0438\u0439 \u0431\u044E\u0434\u0436\u0435\u0442\u0430 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442",
    eventsHeader: {
      time: "\u0412\u0440\u0435\u043C\u044F",
      event: "\u0421\u043E\u0431\u044B\u0442\u0438\u0435",
      detail: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435"
    },
    event: {
      warn: "\u041F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435 80%",
      gate: "\u041E\u0436\u0438\u0434\u0430\u043D\u0438\u0435 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0438\u0442\u0435\u043B\u044F",
      pause: "\u0417\u0430\u0434\u0430\u0447\u0430 \u043F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0430",
      downgrade: "\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u043D\u0430 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u043D\u0438\u0436\u0435",
      continue_once: "\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u043E\u0434\u0438\u043D \u0440\u0430\u0437",
      over_limit: "\u0424\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0435 \u043F\u0440\u0435\u0432\u044B\u0448\u0435\u043D\u0438\u0435",
      budget_changed: "\u0411\u044E\u0434\u0436\u0435\u0442 \u0438\u0437\u043C\u0435\u043D\u0451\u043D",
      check_error: "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u0431\u044E\u0434\u0436\u0435\u0442\u0430"
    },
    settings: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0431\u044E\u0434\u0436\u0435\u0442\u0430",
    settingsHelp: "\u041E\u0433\u0440\u0430\u043D\u0438\u0447\u0438\u0442\u0435\u043B\u044C \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D; \u043F\u0440\u0438 \u043E\u0442\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0438 \u043F\u043E\u0432\u0435\u0434\u0435\u043D\u0438\u0435 1.4.0 \u043D\u0435\u043C\u0435\u0434\u043B\u0435\u043D\u043D\u043E \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442\u0441\u044F. \u0411\u044E\u0434\u0436\u0435\u0442 \u0432 \u0442\u043E\u043A\u0435\u043D\u0430\u0445 \u043D\u0435 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0446\u0435\u043D; \u0434\u0435\u043D\u0435\u0436\u043D\u044B\u0439 \u0431\u044E\u0434\u0436\u0435\u0442 \u2014 \u043F\u043E\u043B\u043D\u043E\u0433\u043E \u043F\u0440\u0430\u0439\u0441-\u043B\u0438\u0441\u0442\u0430. \u041F\u0443\u0441\u0442\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043E\u0437\u043D\u0430\u0447\u0430\u0435\u0442 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 \u043B\u0438\u043C\u0438\u0442\u0430 \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u043E\u0431\u043B\u0430\u0441\u0442\u0438.",
    enable: "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0431\u044E\u0434\u0436\u0435\u0442",
    unitLabel: "\u0415\u0434\u0438\u043D\u0438\u0446\u0430 \u0431\u044E\u0434\u0436\u0435\u0442\u0430",
    unitHelp: "\u0422\u043E\u043A\u0435\u043D\u044B \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u044E\u0442 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0435 \u0438\u0442\u043E\u0433\u0438 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F \u0438 \u0432\u0432\u043E\u0434\u044F\u0442\u0441\u044F \u0432 \u043C\u043B\u043D (1 = 1 \u043C\u043B\u043D); \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438 \u043C\u0430\u0441\u0448\u0442\u0430\u0431\u0438\u0440\u0443\u0435\u0442\u0441\u044F K / M / B. \u0414\u0435\u043D\u044C\u0433\u0438 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u044E\u0442 \u0442\u0435\u043A\u0443\u0449\u0438\u0439 \u043F\u0440\u0430\u0439\u0441-\u043B\u0438\u0441\u0442. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043E\u0434\u043D\u0443 \u0435\u0434\u0438\u043D\u0438\u0446\u0443; \u043E\u043D\u0438 \u043D\u0438\u043A\u043E\u0433\u0434\u0430 \u043D\u0435 \u0441\u043C\u0435\u0448\u0438\u0432\u0430\u044E\u0442\u0441\u044F.",
    limit: {
      day: "\u0414\u043D\u0435\u0432\u043D\u043E\u0439 \u043B\u0438\u043C\u0438\u0442",
      session: "\u041B\u0438\u043C\u0438\u0442 \u0442\u0435\u043A\u0443\u0449\u0435\u0439 \u0441\u0435\u0441\u0441\u0438\u0438",
      task: "\u041B\u0438\u043C\u0438\u0442 \u0442\u0435\u043A\u0443\u0449\u0435\u0439 \u0437\u0430\u0434\u0430\u0447\u0438"
    },
    limitHelp: "\u041B\u044E\u0431\u0443\u044E \u043E\u0431\u043B\u0430\u0441\u0442\u044C \u043C\u043E\u0436\u043D\u043E \u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043F\u0443\u0441\u0442\u043E\u0439. \u0414\u043B\u044F \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0438\u0442\u0435\u043B\u044F \u043D\u0443\u0436\u0435\u043D \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u0438\u043D \u043B\u0438\u043C\u0438\u0442; \u043F\u0443\u0441\u0442\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u2014 \u043D\u0435 \u043D\u043E\u043B\u044C.",
    warnEnabled: "\u041F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435 80%",
    estimateEnabled: "\u041E\u0446\u0435\u043D\u043A\u0430 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u0430",
    save: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
    saving: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435\u2026",
    reset: "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E",
    resetDone: "\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u044B",
    savedOk: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E",
    error: {
      noLimit: "\u0417\u0430\u0434\u0430\u0439\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u0438\u043D \u043B\u0438\u043C\u0438\u0442 \u0431\u044E\u0434\u0436\u0435\u0442\u0430 \u043F\u0435\u0440\u0435\u0434 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435\u043C \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0438\u0442\u0435\u043B\u044F",
      invalidNumber: "\u041B\u0438\u043C\u0438\u0442 \u0431\u044E\u0434\u0436\u0435\u0442\u0430 \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u0447\u0438\u0441\u043B\u043E\u043C \u2265 0 \u0438\u043B\u0438 \u043F\u0443\u0441\u0442\u044B\u043C",
      invalid: "\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0431\u044E\u0434\u0436\u0435\u0442\u0430",
      save: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0431\u044E\u0434\u0436\u0435\u0442\u0430",
      load: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435 \u0431\u044E\u0434\u0436\u0435\u0442\u0430"
    },
    gate: {
      title: "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0448\u0430\u0433 \u043F\u0440\u0435\u0432\u044B\u0441\u0438\u0442 \u0431\u044E\u0434\u0436\u0435\u0442. \u041E\u0431\u043B\u0430\u0441\u0442\u044C: {scope}",
      used: "\u0418\u0437\u0440\u0430\u0441\u0445\u043E\u0434\u043E\u0432\u0430\u043D\u043E",
      limit: "\u041B\u0438\u043C\u0438\u0442",
      remaining: "\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C",
      estimate: "\u041E\u0446\u0435\u043D\u043A\u0430 \u044D\u0442\u043E\u0433\u043E \u0448\u0430\u0433\u0430",
      reserved: "\u041F\u0430\u0440\u0430\u043B\u043B\u0435\u043B\u044C\u043D\u044B\u0435 \u0437\u0430\u043F\u0440\u043E\u0441\u044B \u0437\u0430\u0440\u0435\u0437\u0435\u0440\u0432\u0438\u0440\u043E\u0432\u0430\u043B\u0438 {amount}",
      pause: "\u041F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0437\u0430\u0434\u0430\u0447\u0443",
      pauseHint: "\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0437\u0430\u043F\u0440\u043E\u0441 \u043A \u043C\u043E\u0434\u0435\u043B\u0438; \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0432\u043E\u0437\u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F \u043D\u0435\u0442",
      downgrade: "\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u043D\u0430 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u043D\u0438\u0436\u0435",
      downgradeHint: "\u0422\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F \u0437\u0430\u0434\u0430\u0447 AUTO; {from} \u2192 {to}, \u0442\u043E\u043B\u044C\u043A\u043E \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0448\u0430\u0433",
      once: "\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u043E\u0434\u0438\u043D \u0440\u0430\u0437",
      onceHint: "\u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u044D\u0442\u043E\u0442 \u0437\u0430\u043F\u0440\u043E\u0441; \u043F\u0435\u0440\u0435\u0434 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u043C \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0441\u044F",
      later: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0438 \u0440\u0435\u0448\u0438\u0442\u044C \u043F\u043E\u0437\u0436\u0435",
      resumeUnavailable: "\u042D\u0442\u0443 \u0441\u0435\u0441\u0441\u0438\u044E \u043D\u0435\u043B\u044C\u0437\u044F \u0432\u043E\u0437\u043E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438: \u043F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0435 \u0435\u0451 \u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u044C\u0442\u0435 \u0437\u0430\u043F\u0440\u043E\u0441 \u0432\u0440\u0443\u0447\u043D\u0443\u044E.",
      actionFailed: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \u043D\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E: {message}",
      resumedOnce: "\u0420\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u043E \u043E\u0434\u0438\u043D \u0440\u0430\u0437; \u043F\u0435\u0440\u0435\u0434 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u043C \u0448\u0430\u0433\u043E\u043C \u0431\u044E\u0434\u0436\u0435\u0442 \u0431\u0443\u0434\u0435\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D \u0441\u043D\u043E\u0432\u0430",
      resumedDowngrade: "\u0423\u0440\u043E\u0432\u0435\u043D\u044C \u0441\u043D\u0438\u0436\u0435\u043D \u043D\u0430 \u043E\u0434\u0438\u043D \u0434\u043B\u044F \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E \u0448\u0430\u0433\u0430; \u0437\u0430\u0442\u0435\u043C AUTO \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442 \u0441\u0432\u043E\u0451 \u0443\u0441\u0438\u043B\u0438\u0435",
      paused: "\u041F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E; \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0448\u0430\u0433 \u043D\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442 \u0437\u0430\u043F\u0440\u043E\u0441 \u043A \u043C\u043E\u0434\u0435\u043B\u0438",
      close: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C"
    },
    usage: {
      title: "\u0414\u0435\u0442\u0430\u043B\u0438 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F \u0441\u0435\u0441\u0441\u0438\u0438",
      total: "\u041E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0435 \u0442\u043E\u043A\u0435\u043D\u044B \u0441\u0435\u0441\u0441\u0438\u0438",
      input: "\u041D\u0430\u043A\u043E\u043F\u043B\u0435\u043D\u043D\u044B\u0439 \u0432\u0445\u043E\u0434",
      cacheHit: "\u041F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u044F \u0432 \u043A\u0435\u0448",
      billable: "\u041E\u043F\u043B\u0430\u0447\u0438\u0432\u0430\u0435\u043C\u044B\u0439 \u0432\u0445\u043E\u0434",
      output: "\u0412\u044B\u0445\u043E\u0434",
      compressed: "\u0421\u044D\u043A\u043E\u043D\u043E\u043C\u043B\u0435\u043D\u043E \u0441\u0436\u0430\u0442\u0438\u0435\u043C",
      context: "\u0422\u0435\u043A\u0443\u0449\u0438\u0439 \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442"
    },
    usageHelp: "\u041E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0435 \u0438\u0442\u043E\u0433\u0438 \u043F\u0440\u043E\u0435\u043A\u0446\u0438\u0438 \u0441\u0435\u0441\u0441\u0438\u0438, \u0442\u043E\u0442 \u0436\u0435 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A, \u0447\u0442\u043E \u0438 \u043D\u0438\u0436\u043D\u044F\u044F \u043F\u0430\u043D\u0435\u043B\u044C: \u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0435 \u0442\u043E\u043A\u0435\u043D\u044B \u0441\u0435\u0441\u0441\u0438\u0438 = \u043D\u0430\u043A\u043E\u043F\u043B\u0435\u043D\u043D\u044B\u0439 \u0432\u0445\u043E\u0434 (\u0431\u0435\u0437 \u043A\u0435\u0448\u0430 + \u0447\u0442\u0435\u043D\u0438\u0435 \u043A\u0435\u0448\u0430 + \u0437\u0430\u043F\u0438\u0441\u044C \u043A\u0435\u0448\u0430) + \u0432\u044B\u0445\u043E\u0434.",
    topbar: {
      day: "\u0411\u044E\u0434\u0436\u0435\u0442 \u043D\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F",
      session: "\u0411\u044E\u0434\u0436\u0435\u0442 \u0441\u0435\u0441\u0441\u0438\u0438",
      task: "\u0411\u044E\u0434\u0436\u0435\u0442 \u0437\u0430\u0434\u0430\u0447\u0438"
    }
  },
  "live.peak": "\u041F\u0438\u043A",
  "live.offpeak": "\u0412\u043D\u0435 \u043F\u0438\u043A\u0430",
  "live.periodHelp": "DeepSeek \u0442\u0430\u0440\u0438\u0444\u0438\u0446\u0438\u0440\u0443\u0435\u0442 \u043F\u0438\u043A\u043E\u0432\u044B\u0435 \u0447\u0430\u0441\u044B \u043F\u043E \u043F\u0435\u043A\u0438\u043D\u0441\u043A\u043E\u043C\u0443 \u0432\u0440\u0435\u043C\u0435\u043D\u0438: 09:00\u201312:00 \u0438 14:00\u201318:00 \u043F\u043E \u0431\u0443\u0434\u043D\u044F\u043C (= UTC 01:00\u201304:00 / 06:00\u201310:00); \u0432\u0441\u0451 \u043E\u0441\u0442\u0430\u043B\u044C\u043D\u043E\u0435 \u2014 \u0432\u043D\u0435 \u043F\u0438\u043A\u0430.",
  "live.toggle": "\u0420\u0430\u0437\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0438\u043B\u0438 \u0441\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0441\u0432\u0435\u0434\u0435\u043D\u0438\u044F \u043E\u0431 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0438",
  "detour.title": "\u0417\u0430\u0449\u0438\u0442\u0430 \u043E\u0442 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0439",
  "detour.enable": "\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0430\u0449\u0438\u0442\u0443 \u043E\u0442 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0439",
  "detour.status.off": "\u0412\u044B\u043A\u043B.",
  "detour.status.ok": "\u041D\u043E\u0440\u043C\u0430",
  "detour.status.warn": "\u041F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435",
  "detour.status.gate": "\u0417\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D\u043E",
  "detour.steps": "\u0428\u0430\u0433\u043E\u0432 \u0437\u0430 \u0445\u043E\u0434",
  "detour.idle": "\u041D\u0435\u0442 \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441\u0430",
  "detour.repeat": "\u041F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435",
  "detour.turn": "\u0425\u043E\u0434",
  "detour.limitSteps": "\u041B\u0438\u043C\u0438\u0442 \u0448\u0430\u0433\u043E\u0432",
  "detour.limitIdle": "\u041B\u0438\u043C\u0438\u0442 \u0431\u0435\u0437 \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441\u0430",
  "detour.limitRepeat": "\u041B\u0438\u043C\u0438\u0442 \u043F\u043E\u0432\u0442\u043E\u0440\u043E\u0432",
  "detour.warn": "\u041F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0434\u0438\u0442\u044C",
  "detour.gate": "\u0417\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u0442\u044C",
  "detour.savedOk": "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E",
  "detour.reason.step_budget": "\u041F\u0440\u0435\u0432\u044B\u0448\u0435\u043D \u043B\u0438\u043C\u0438\u0442 \u0448\u0430\u0433\u043E\u0432",
  "detour.reason.no_progress": "\u041D\u0435\u0442 \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441\u0430",
  "detour.reason.repeated_action": "\u041F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435",
  "detour.gate.title": "\u041E\u0431\u043D\u0430\u0440\u0443\u0436\u0435\u043D\u043E \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0435",
  "detour.gate.steps": "\u0428\u0430\u0433\u043E\u0432 \u0437\u0430 \u0445\u043E\u0434",
  "detour.gate.pause": "\u041F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0437\u0430\u0434\u0430\u0447\u0443",
  "detour.gate.once": "\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u043E\u0434\u0438\u043D \u0440\u0430\u0437",
  overviewPage: {
    usageHelp: "{label} = \u0432\u0445\u043E\u0434 \u0431\u0435\u0437 \u043A\u0435\u0448\u0430 {input} + \u0447\u0442\u0435\u043D\u0438\u0435 \u043A\u0435\u0448\u0430 {cache} + \u0432\u044B\u0445\u043E\u0434 {output} = {total} (\u0442\u0430 \u0436\u0435 \u0431\u0430\u0437\u0430, \u0447\u0442\u043E \u0438 \u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435 \u0441\u0435\u0441\u0441\u0438\u0438)",
    unknownDirectory: "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u043A\u0430\u0442\u0430\u043B\u043E\u0433",
    tip: {
      tokens: "{date}: {value}",
      call: "{date}: \u0432\u044B\u0437\u043E\u0432\u043E\u0432 \u2014 {value}"
    },
    sessionWithLabel: "\u042D\u0442\u0430 \u0441\u0435\u0441\u0441\u0438\u044F \xB7 {label}",
    currentSessionFallback: "\u0441\u0435\u0441\u0441\u0438\u044F, \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u043D\u0430\u044F \u043D\u0430 \u044D\u0442\u043E\u0439 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435",
    help: {
      sessionUsage: "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435 \u0442\u043E\u043A\u0435\u043D\u043E\u0432 \u044D\u0442\u043E\u0439 \u0441\u0435\u0441\u0441\u0438\u0435\u0439 ({name})",
      taskUsage: "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435 \u0442\u043E\u043A\u0435\u043D\u043E\u0432 \u044D\u0442\u043E\u0439 \u0437\u0430\u0434\u0430\u0447\u0435\u0439",
      todayUsage: "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435 \u0442\u043E\u043A\u0435\u043D\u043E\u0432 \u0441\u0435\u0433\u043E\u0434\u043D\u044F",
      allTimeUsage: "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435 \u0442\u043E\u043A\u0435\u043D\u043E\u0432 \u0437\u0430 \u0432\u0441\u0451 \u0432\u0440\u0435\u043C\u044F",
      cacheHitRate: "\u0427\u0442\u0435\u043D\u0438\u0435 \u043A\u0435\u0448\u0430 \xF7 (\u0447\u0442\u0435\u043D\u0438\u0435 \u043A\u0435\u0448\u0430 + \u0432\u0445\u043E\u0434 \u0431\u0435\u0437 \u043A\u0435\u0448\u0430); \u0441\u043E\u0432\u043F\u0430\u0434\u0430\u0435\u0442 \u0441 \u043F\u0440\u043E\u0446\u0435\u043D\u0442\u043E\u043C \u0432 \u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0439 \u0441\u0442\u0440\u043E\u043A\u0435 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u044F.",
      calls: "\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432 \u0432 \u0442\u0435\u043A\u0443\u0449\u0435\u0439 \u043E\u0431\u043B\u0430\u0441\u0442\u0438 ({range}).",
      input: "\u041E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0439 \xAB\u0432\u0445\u043E\u0434 \u0431\u0435\u0437 \u043A\u0435\u0448\u0430\xBB: \u0442\u043E\u043A\u0435\u043D\u044B, \u0444\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0435 \u0431\u0435\u0437 \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u044F \u0432 \u043A\u0435\u0448.",
      cacheRead: "\u041E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0435 \xAB\u0447\u0442\u0435\u043D\u0438\u0435 \u043A\u0435\u0448\u0430\xBB: \u0432\u0445\u043E\u0434, \u043F\u043E\u043F\u0430\u0432\u0448\u0438\u0439 \u0432 \u043A\u0435\u0448 (\u0434\u0435\u0448\u0435\u0432\u043B\u0435, \u043D\u043E \u0432\u0441\u0451 \u0435\u0449\u0451 \u0443\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0432 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0438 \u0442\u043E\u043A\u0435\u043D\u043E\u0432).",
      output: "\u041E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0439 \xAB\u0432\u044B\u0445\u043E\u0434\xBB: \u0442\u043E\u043A\u0435\u043D\u044B, \u0441\u0433\u0435\u043D\u0435\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0435 \u043C\u043E\u0434\u0435\u043B\u044C\u044E.",
      cost: "\u041E\u0446\u0435\u043D\u043A\u0430 \u043F\u043E \u043F\u0440\u0430\u0439\u0441-\u043B\u0438\u0441\u0442\u0443 \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445, \u0430 \u043D\u0435 \u0444\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0441\u0447\u0451\u0442; \u0435\u0441\u043B\u0438 \u0446\u0435\u043D\u0430 \u043D\u0435 \u0437\u0430\u0434\u0430\u043D\u0430, \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442\u0441\u044F \xAB\u0426\u0435\u043D\u0430 \u043D\u0435 \u0437\u0430\u0434\u0430\u043D\u0430\xBB."
    },
    label: {
      allTime: "\u0417\u0430 \u0432\u0441\u0451 \u0432\u0440\u0435\u043C\u044F",
      cacheHitRate: "\u0414\u043E\u043B\u044F \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0439 \u0432 \u043A\u0435\u0448",
      calls: "\u0412\u044B\u0437\u043E\u0432\u044B \u043C\u043E\u0434\u0435\u043B\u0438",
      input: "\u0412\u0445\u043E\u0434 \u0431\u0435\u0437 \u043A\u0435\u0448\u0430",
      cacheRead: "\u0427\u0442\u0435\u043D\u0438\u0435 \u043A\u0435\u0448\u0430",
      output: "\u0412\u044B\u0445\u043E\u0434",
      cost: "\u041E\u0446\u0435\u043D\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C",
      dailyTokens: "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435 \u0442\u043E\u043A\u0435\u043D\u043E\u0432 \u043F\u043E \u0434\u043D\u044F\u043C",
      dailyCalls: "\u0412\u044B\u0437\u043E\u0432\u044B \u043F\u043E \u0434\u043D\u044F\u043C"
    },
    callSuffix: "{value} \u0432\u044B\u0437.",
    callsSuffix: "{value} \u0432\u044B\u0437.",
    panel: {
      auto: "\u0420\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u0435 AUTO",
      benefit: "\u041E\u0446\u0435\u043D\u043A\u0430 \u044D\u043A\u043E\u043D\u043E\u043C\u0438\u0438",
      trend: "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435 \u043F\u043E \u0434\u043D\u044F\u043C",
      models: "\u0414\u043E\u043B\u044F \u043C\u043E\u0434\u0435\u043B\u0435\u0439",
      projects: "\u0420\u0435\u0439\u0442\u0438\u043D\u0433 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u0432",
      tasks: "\u0420\u0435\u0439\u0442\u0438\u043D\u0433 \u0437\u0430\u0434\u0430\u0447"
    },
    days: {
      "7": "7 \u0434\u043D\u0435\u0439",
      "30": "30 \u0434\u043D\u0435\u0439"
    },
    aria: {
      panel: "\u041F\u0430\u043D\u0435\u043B\u0438 \u043E\u0431\u0437\u043E\u0440\u0430",
      days: "\u0414\u043D\u0438",
      range: "\u041E\u0431\u043B\u0430\u0441\u0442\u044C"
    },
    trend: {
      collapse: "\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C",
      expand: "\u0420\u0430\u0437\u0432\u0435\u0440\u043D\u0443\u0442\u044C"
    }
  },
  benefitPage: {
    scenario: {
      conservative: "\u041A\u043E\u043D\u0441\u0435\u0440\u0432\u0430\u0442\u0438\u0432\u043D\u044B\u0439 (\u0438\u0437\u043C\u0435\u0440\u0435\u043D\u043D\u044B\u0439)",
      neutral: "\u041D\u0435\u0439\u0442\u0440\u0430\u043B\u044C\u043D\u044B\u0439 (\u0438\u0437\u043C\u0435\u0440\u0435\u043D\u043D\u044B\u0435 \u0441\u043E\u0431\u044B\u0442\u0438\u044F \xD7 \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u043D\u043E\u0435 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435)",
      optimistic: "\u041E\u043F\u0442\u0438\u043C\u0438\u0441\u0442\u0438\u0447\u043D\u044B\u0439 \u043F\u0440\u0435\u0434\u0435\u043B (\u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u043E\u0446\u0435\u043D\u043A\u0438 \u043F\u043E \u0431\u0430\u0439\u0442\u0430\u043C)"
    },
    basis: {
      conservative: "\u0418\u0437\u043C\u0435\u0440\u0435\u043D\u043D\u044B\u0435 \u0437\u0430\u043F\u0438\u0441\u0438",
      neutral: "\u041F\u0440\u043E\u0435\u043A\u0446\u0438\u044F \u043F\u043E \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u043D\u044B\u043C \u0437\u0430\u043F\u0438\u0441\u044F\u043C",
      optimistic: "\u041F\u0440\u043E\u0435\u043A\u0446\u0438\u044F (\u0431\u043E\u043B\u044C\u0448\u0435 \u0434\u043E\u043F\u0443\u0449\u0435\u043D\u0438\u0439)"
    },
    real: {
      title: "\u0422\u0435\u043A\u0443\u0449\u0430\u044F \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u043D\u0430\u044F \u044D\u0444\u0444\u0435\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C",
      help: "\u0412\u0441\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u0431\u0435\u0440\u0443\u0442\u0441\u044F \u0438\u0437 usage_records \u0438 tool_results \u044D\u0442\u043E\u0433\u043E \u043F\u043B\u0430\u0433\u0438\u043D\u0430: \u043F\u043E\u0442\u0440\u0435\u0431\u043B\u0435\u043D\u043E = \u0432\u0445\u043E\u0434 \u0431\u0435\u0437 \u043A\u0435\u0448\u0430 + \u0447\u0442\u0435\u043D\u0438\u0435 \u043A\u0435\u0448\u0430 + \u0432\u044B\u0445\u043E\u0434.\n\xAB\u0418\u0437\u043C\u0435\u0440\u0435\u043D\u043D\u0430\u044F \u044D\u043A\u043E\u043D\u043E\u043C\u0438\u044F \u0441\u0436\u0430\u0442\u0438\u044F\xBB \u0443\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0441\u0436\u0430\u0442\u0438\u0435 \u0432\u044B\u0432\u043E\u0434\u0430 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432 \u0441 \u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u043C\u0438 \u043E\u0446\u0435\u043D\u043A\u0430\u043C\u0438 \u0442\u043E\u043A\u0435\u043D\u043E\u0432 \u0434\u043E \u0438 \u043F\u043E\u0441\u043B\u0435, \u043A\u043E\u0442\u043E\u0440\u043E\u0435 \u0440\u0435\u0430\u043B\u044C\u043D\u043E \u043F\u0440\u0438\u043C\u0435\u043D\u0438\u043B\u043E\u0441\u044C (mode=on).",
      sessionConsumed: "\u041F\u043E\u0442\u0440\u0435\u0431\u043B\u0435\u043D\u043E \u0437\u0430 \u044D\u0442\u0443 \u0441\u0435\u0441\u0441\u0438\u044E",
      sessionConsumedHelp: "\u0424\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0435 \u043F\u043E\u0442\u0440\u0435\u0431\u043B\u0435\u043D\u0438\u0435 \u044D\u0442\u043E\u0439 \u0441\u0435\u0441\u0441\u0438\u0438 (\u0432\u043A\u043B\u044E\u0447\u0430\u044F \u0441\u0443\u0431\u0430\u0433\u0435\u043D\u0442\u043E\u0432): {consumed} \u0442\u043E\u043A\u0435\u043D\u043E\u0432 \u0437\u0430 {calls} \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432.",
      realSaved: "\u0418\u0437\u043C\u0435\u0440\u0435\u043D\u043D\u0430\u044F \u044D\u043A\u043E\u043D\u043E\u043C\u0438\u044F \u0441\u0436\u0430\u0442\u0438\u044F",
      compressionEvents: "\u042D\u0444\u0444\u0435\u043A\u0442\u0438\u0432\u043D\u044B\u0445 \u0441\u0436\u0430\u0442\u0438\u0439: {count}",
      realSavedHelp: "\u0422\u043E\u043A\u0435\u043D\u044B, \u0441\u044D\u043A\u043E\u043D\u043E\u043C\u043B\u0435\u043D\u043D\u044B\u0435 \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u043D\u044B\u043C\u0438 \u0441\u043E\u0431\u044B\u0442\u0438\u044F\u043C\u0438 \u0441\u0436\u0430\u0442\u0438\u044F \u0432 \u044D\u0442\u043E\u0439 \u0441\u0435\u0441\u0441\u0438\u0438, \u0433\u0434\u0435 \u0434\u043E \u0438 \u043F\u043E\u0441\u043B\u0435 \u0435\u0441\u0442\u044C \u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0435 \u043E\u0446\u0435\u043D\u043A\u0438 \u0442\u043E\u043A\u0435\u043D\u043E\u0432.",
      input: "\u0412\u0445\u043E\u0434 \u0431\u0435\u0437 \u043A\u0435\u0448\u0430",
      inputHelp: "\u0412\u0445\u043E\u0434\u043D\u044B\u0435 \u0442\u043E\u043A\u0435\u043D\u044B \u0431\u0435\u0437 \u043A\u0435\u0448\u0430 \u043F\u043E \u0444\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u043C\u0443 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044E API.",
      cacheRead: "\u0427\u0442\u0435\u043D\u0438\u0435 \u043A\u0435\u0448\u0430",
      cacheReadHelp: "\u0422\u043E\u043A\u0435\u043D\u044B \u0447\u0442\u0435\u043D\u0438\u044F \u043A\u0435\u0448\u0430 \u043F\u043E \u0444\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u043C\u0443 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044E API; \u043E\u043D\u0438 \u0442\u0430\u0440\u0438\u0444\u0438\u0446\u0438\u0440\u0443\u044E\u0442\u0441\u044F, \u0430 \u043D\u0435 \u044F\u0432\u043B\u044F\u044E\u0442\u0441\u044F \u044D\u043A\u043E\u043D\u043E\u043C\u0438\u0435\u0439.",
      output: "\u0412\u044B\u0445\u043E\u0434 \u043C\u043E\u0434\u0435\u043B\u0438",
      outputHelp: "\u0412\u044B\u0445\u043E\u0434\u043D\u044B\u0435 \u0442\u043E\u043A\u0435\u043D\u044B \u043F\u043E \u0444\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u043C\u0443 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044E API.",
      corpusLine: "\u041F\u043E\u043B\u043D\u044B\u0439 \u043A\u043E\u0440\u043F\u0443\u0441: {calls} \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432 / {consumed} \u0442\u043E\u043A. \u043F\u043E\u0442\u0440\u0435\u0431\u043B\u0435\u043D\u043E; \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u043D\u0430\u044F \u044D\u043A\u043E\u043D\u043E\u043C\u0438\u044F {saved} \u0442\u043E\u043A. ({events} \u0441\u043E\u0431\u044B\u0442\u0438\u0439);\n\u043F\u043B\u044E\u0441 {bytesEvents} \u0443\u0441\u0442\u0430\u0440\u0435\u0432\u0448\u0438\u0445 \u0441\u0436\u0430\u0442\u0438\u0439 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E \u0431\u0430\u0439\u0442\u0430\u043C ({bytes} \u0411), \u043D\u0435 \u0443\u0447\u0442\u0451\u043D\u043D\u044B\u0445 \u0432 \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u043D\u043E\u0439 \u0432\u0435\u043B\u0438\u0447\u0438\u043D\u0435."
    },
    table: {
      scenario: "\u0421\u0446\u0435\u043D\u0430\u0440\u0438\u0439",
      basis: "\u041E\u0441\u043D\u043E\u0432\u0430",
      savedPerM: "\u042D\u043A\u043E\u043D\u043E\u043C\u0438\u044F \u043D\u0430 1 \u043C\u043B\u043D \u043F\u043E\u0442\u0440\u0435\u0431\u043B\u0451\u043D\u043D\u044B\u0445",
      ratio: "\u0414\u043E\u043B\u044F \u044D\u043A\u043E\u043D\u043E\u043C\u0438\u0438",
      cost: "\u041E\u0446\u0435\u043D\u043E\u0447\u043D\u0430\u044F \u044D\u043A\u043E\u043D\u043E\u043C\u0438\u044F \u0441\u0440\u0435\u0434\u0441\u0442\u0432"
    },
    money: "CNY {value}",
    perMillion: {
      title: "\u041E\u0446\u0435\u043D\u043E\u0447\u043D\u0430\u044F \u044D\u043A\u043E\u043D\u043E\u043C\u0438\u044F \u043D\u0430 1 \u043C\u043B\u043D \u0442\u043E\u043A\u0435\u043D\u043E\u0432",
      help: "\u0414\u043B\u044F 1 000 000 \u043F\u043E\u0442\u0440\u0435\u0431\u043B\u0451\u043D\u043D\u044B\u0445 \u0442\u043E\u043A\u0435\u043D\u043E\u0432: \u043F\u0440\u043E\u0433\u043D\u043E\u0437 \u044D\u043A\u043E\u043D\u043E\u043C\u0438\u0438 \u0442\u043E\u043A\u0435\u043D\u043E\u0432 \u0438 \u0441\u0440\u0435\u0434\u0441\u0442\u0432 \u043F\u043E \u0442\u0440\u0451\u043C \u0441\u0446\u0435\u043D\u0430\u0440\u0438\u044F\u043C (\u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C \u043E\u0446\u0435\u043D\u0435\u043D\u0430 \u043F\u043E \u0446\u0435\u043D\u0435 \u0447\u0442\u0435\u043D\u0438\u044F \u043A\u0435\u0448\u0430 0,5 CNY \u0437\u0430 \u043C\u0438\u043B\u043B\u0438\u043E\u043D \u0442\u043E\u043A\u0435\u043D\u043E\u0432; \u043E\u0446\u0435\u043D\u043A\u0430, \u0430 \u043D\u0435 \u0441\u0447\u0451\u0442).",
      same: "\u0414\u043B\u044F \u044D\u0442\u043E\u0439 \u0432\u044B\u0431\u043E\u0440\u043A\u0438 \u0432\u0441\u0435 \u0442\u0440\u0438 \u0441\u0446\u0435\u043D\u0430\u0440\u0438\u044F \u0441\u043E\u0432\u043F\u0430\u0434\u0430\u044E\u0442: \u0432 \u0431\u0430\u0437\u0435 \u0435\u0441\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u0441\u043E\u0431\u044B\u0442\u0438\u044F \u0441 \u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u043C\u0438 \u043E\u0446\u0435\u043D\u043A\u0430\u043C\u0438 \u0442\u043E\u043A\u0435\u043D\u043E\u0432 \u0434\u043E \u0438 \u043F\u043E\u0441\u043B\u0435; \u0443\u0441\u0442\u0430\u0440\u0435\u0432\u0448\u0438\u0445 \u0441\u0436\u0430\u0442\u0438\u0439 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E \u0431\u0430\u0439\u0442\u0430\u043C \u043D\u0435\u0442.",
      factor: "\u041A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 \u043F\u0435\u0440\u0435\u0441\u0447\u0451\u0442\u0430: \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u043E {ratio} \u0442\u043E\u043A\u0435\u043D\u043E\u0432/\u0431\u0430\u0439\u0442 (\u043F\u043E {events} \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u043D\u044B\u043C \u0441\u043E\u0431\u044B\u0442\u0438\u044F\u043C \u0441\u0436\u0430\u0442\u0438\u044F \u0441 \u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u043C\u0438 \u043E\u0446\u0435\u043D\u043A\u0430\u043C\u0438)."
    },
    projects: {
      title: "\u041F\u0440\u043E\u0433\u043D\u043E\u0437 \u0437\u0430\u0442\u0440\u0430\u0442 \u0438 \u044D\u043A\u043E\u043D\u043E\u043C\u0438\u0438 (\u043D\u0435\u0439\u0442\u0440\u0430\u043B\u044C\u043D\u044B\u0439 \u0441\u0446\u0435\u043D\u0430\u0440\u0438\u0439)",
      help: "\u0411\u0430\u0437\u043E\u0432\u0430\u044F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0431\u0435\u0440\u0451\u0442\u0441\u044F \u0438\u0437 \u0440\u0435\u0430\u043B\u044C\u043D\u044B\u0445 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0445 \u0432\u044B\u0431\u043E\u0440\u043E\u043A \u043F\u0440\u043E\u0435\u043A\u0442\u0430; \u0434\u043B\u044F \u043A\u0440\u0443\u043F\u043D\u044B\u0445 SaaS-\u043F\u0440\u043E\u0435\u043A\u0442\u043E\u0432 \u0440\u0435\u0430\u043B\u044C\u043D\u043E\u0439 \u0432\u044B\u0431\u043E\u0440\u043A\u0438 \u043D\u0435\u0442, \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442\u0441\u044F \u0438\u043D\u0442\u0435\u0440\u0432\u0430\u043B\u044C\u043D\u0430\u044F \u043F\u0440\u043E\u0435\u043A\u0446\u0438\u044F. \u042D\u043A\u043E\u043D\u043E\u043C\u0438\u044F \u043E\u0446\u0435\u043D\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u043F\u043E \u0446\u0435\u043D\u0435 \u0447\u0442\u0435\u043D\u0438\u044F \u043A\u0435\u0448\u0430 0,5 CNY \u0437\u0430 \u043C\u0438\u043B\u043B\u0438\u043E\u043D \u0442\u043E\u043A\u0435\u043D\u043E\u0432.",
      colScale: "\u041C\u0430\u0441\u0448\u0442\u0430\u0431 \u043F\u0440\u043E\u0435\u043A\u0442\u0430",
      colBefore: "\u0411\u0435\u0437 ControlX",
      colAfter: "\u0421 ControlX",
      colNeutral: "\u042D\u043A\u043E\u043D\u043E\u043C\u0438\u044F (\u043D\u0435\u0439\u0442\u0440\u0430\u043B\u044C\u043D\u0430\u044F)",
      colOptimistic: "\u042D\u043A\u043E\u043D\u043E\u043C\u0438\u044F (\u043E\u043F\u0442\u0438\u043C\u0438\u0441\u0442\u0438\u0447\u043D\u044B\u0439 \u043F\u0440\u0435\u0434\u0435\u043B)",
      basisReal: "\u0418\u0437\u043C\u0435\u0440\u0435\u043D\u043D\u0430\u044F \u0432\u044B\u0431\u043E\u0440\u043A\u0430",
      basisExtrapolated: "\u041F\u0440\u043E\u0435\u043A\u0446\u0438\u044F",
      typical: "(\u0442\u0438\u043F\u0438\u0447\u043D\u043E: {value})",
      costSub: "(CNY {value})",
      sources: "\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438: ",
      sourceSeparator: "; "
    }
  },
  apiError: {
    INVALID_PARAM: "\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440",
    PAYLOAD_TOO_LARGE: "\u0422\u0435\u043B\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u0430 \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0432\u0435\u043B\u0438\u043A\u043E",
    INVALID_JSON: "\u0422\u0435\u043B\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u0430 \u043D\u0435 \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u043C JSON",
    INVALID_BODY: "\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u043E\u0435 \u0442\u0435\u043B\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u0430",
    MISSING_PARAM: "\u041D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440",
    CACHE_UNAVAILABLE: "\u0421\u0435\u0440\u0432\u0438\u0441 \u043A\u0435\u0448\u0430 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D",
    CONTEXT_UNAVAILABLE: "\u0421\u0435\u0440\u0432\u0438\u0441 \u0430\u043D\u0430\u043B\u0438\u0437\u0430 \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D",
    TASK_SERVICE_UNAVAILABLE: "\u0421\u0435\u0440\u0432\u0438\u0441 \u0437\u0430\u0434\u0430\u0447 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D",
    PROJECT_SERVICE_UNAVAILABLE: "\u0421\u0435\u0440\u0432\u0438\u0441 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u0432 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D",
    INVALID_URL: "\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 URL \u0437\u0430\u043F\u0440\u043E\u0441\u0430",
    AUTO_UNAVAILABLE: "\u0421\u0435\u0440\u0432\u0438\u0441 AUTO \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D",
    NOT_FOUND: "\u041D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E",
    BUDGET_UNAVAILABLE: "\u0421\u0435\u0440\u0432\u0438\u0441 \u0431\u044E\u0434\u0436\u0435\u0442\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D",
    DETOUR_UNAVAILABLE: "\u0421\u0435\u0440\u0432\u0438\u0441 \u0437\u0430\u0449\u0438\u0442\u044B \u043E\u0442 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0439 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D",
    METHOD_NOT_ALLOWED: "\u041C\u0435\u0442\u043E\u0434 \u043D\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0451\u043D",
    INVALID_RANGE: "\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D",
    BUDGET_NO_LIMIT: "\u041B\u0438\u043C\u0438\u0442 \u0431\u044E\u0434\u0436\u0435\u0442\u0430 \u043D\u0435 \u0437\u0430\u0434\u0430\u043D",
    BUDGET_SAVE_FAILED: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0431\u044E\u0434\u0436\u0435\u0442\u0430",
    DETOUR_SAVE_FAILED: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0437\u0430\u0449\u0438\u0442\u044B \u043E\u0442 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0439",
    DOWNGRADE_UNAVAILABLE: "\u041F\u043E\u043D\u0438\u0436\u0435\u043D\u0438\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E",
    GATE_NOT_FOUND: "\u042D\u0442\u043E\u0442 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0438\u0442\u0435\u043B\u044C \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u0430\u043A\u0442\u0438\u0432\u0435\u043D",
    INVALID_ACTION: "\u041D\u0435\u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u043C\u043E\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435",
    INVALID_BUDGET: "\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0431\u044E\u0434\u0436\u0435\u0442\u0430",
    INVALID_DETOUR: "\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0437\u0430\u0449\u0438\u0442\u044B \u043E\u0442 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0439",
    RESOLVE_FAILED: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0438\u0442\u0435\u043B\u044C",
    RESUME_FAILED: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043E\u0437\u043E\u0431\u043D\u043E\u0432\u0438\u0442\u044C",
    RESUME_UNAVAILABLE: "\u0412\u043E\u0437\u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E",
    FORBIDDEN: "\u0414\u043E\u0441\u0442\u0443\u043F \u0437\u0430\u043F\u0440\u0435\u0449\u0451\u043D",
    INTERNAL: "\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u044F\u044F \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u043B\u0430\u0433\u0438\u043D\u0430",
    HTTP_ERROR: "\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u043F\u0440\u043E\u0441\u0430 (HTTP {status})",
    NETWORK: "\u0421\u0435\u0442\u044C \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u2014 \u043F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435, \u0437\u0430\u043F\u0443\u0449\u0435\u043D \u043B\u0438 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0441\u0435\u0440\u0432\u0438\u0441",
    BAD_RESPONSE: "\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 \u043E\u0442\u0432\u0435\u0442 \u0441\u0435\u0440\u0432\u0438\u0441\u0430"
  }
};

// locale/pt.json
var pt_default = {
  panel: {
    label: "ControlX",
    title: "ControlX \xB7 Mecanismo de Otimiza\xE7\xE3o de Recursos de IA",
    help: "O ControlX monitora o uso de tokens, escolhe o esfor\xE7o de racioc\xEDnio automaticamente (AUTO), comprime e reutiliza a sa\xEDda de ferramentas e analisa custos e desperd\xEDcio. Todos os dados permanecem locais.",
    localStatus: "Local"
  },
  tabs: {
    label: "Abas",
    overview: "Vis\xE3o geral",
    calls: "Chamadas",
    tasks: "Tarefas",
    report: "An\xE1lise de custos",
    settings: "Configura\xE7\xF5es",
    cache: "Cache de ferramentas",
    context: "An\xE1lise de contexto",
    budget: "Or\xE7amento"
  },
  common: {
    all: "Todos",
    allTasks: "Todas as tarefas",
    analysisOnly: "Somente leitura",
    callsShort: "chamadas",
    cancel: "Cancelar",
    delete: "Excluir",
    edit: "Editar",
    exportCsv: "Exportar CSV",
    help: "Ajuda",
    loading: "Carregando\u2026",
    next: "Pr\xF3ximo",
    noPrice: "Pre\xE7o n\xE3o configurado",
    prev: "Anterior",
    refresh: "Atualizar",
    retry: "Tentar novamente",
    rows: "linhas",
    save: "Salvar",
    saved: "Salvo",
    saving: "Salvando\u2026",
    sessions: "sess\xF5es",
    unknown: "Desconhecido",
    untitled: "Tarefa sem t\xEDtulo"
  },
  error: {
    generic: "Falha na solicita\xE7\xE3o; tente novamente",
    network: "Rede indispon\xEDvel; verifique se o servi\xE7o local est\xE1 em execu\xE7\xE3o"
  },
  footer: {
    poweredBy: "Desenvolvido por ZHIRAI",
    copyright: "\xA9 2026 ZHIRAI Tecnologia"
  },
  chart: {
    empty: "Ainda sem dados",
    trend: "Gr\xE1fico de tend\xEAncia de tokens",
    calls: "Gr\xE1fico de chamadas di\xE1rias",
    share: "Gr\xE1fico de participa\xE7\xE3o"
  },
  overview: {
    rangeLabel: "Per\xEDodo",
    range: {
      today: "Hoje",
      session: "Sess\xE3o",
      task: "Tarefa",
      all: "Tudo"
    },
    cards: {
      todayTokens: "Tokens de hoje",
      sessionTokens: "Tokens da sess\xE3o",
      taskTokens: "Tokens da tarefa",
      cacheHitRate: "Taxa de acerto do cache",
      missInput: "Entrada sem cache",
      output: "Tokens de sa\xEDda",
      calls: "Chamadas",
      cost: "Custo estimado",
      findings: "Achados",
      allTime: "Tokens acumulados"
    },
    help: {
      todayTokens: "Total de tokens desde a meia-noite local (soma das quatro categorias).",
      sessionTokens: "Total de tokens da sess\xE3o ativa; quando nenhum ID de sess\xE3o \xE9 informado, usa a sess\xE3o mais recente.",
      taskTokens: "Total de tokens do \xFAltimo turno (tarefa autom\xE1tica).",
      cacheHitRate: "Taxa de acerto do cache = tokens de leitura do cache \xF7 (leitura do cache + entrada sem cache).",
      missInput: "Tokens de entrada sem cache: a parte enviada recentemente que n\xE3o acertou o cache de prompt.",
      output: "Total de tokens de sa\xEDda do modelo; tokens de racioc\xEDnio s\xE3o contabilizados separadamente.",
      calls: "N\xFAmero de chamadas ao modelo no per\xEDodo (registros finais deduplicados por turno/etapa).",
      cost: "Estimado localmente com base na tabela de pre\xE7os, n\xE3o \xE9 uma fatura real. Sem pre\xE7o configurado, exibe \u201CPre\xE7o n\xE3o configurado\u201D em vez de 0.",
      findings: "Achados gerados pelas tarefas no per\xEDodo (leitura repetida, compila\xE7\xE3o repetida, infla\xE7\xE3o de etapas, anomalia de custo etc.).",
      trend: "Agregados di\xE1rios: linha = total de tokens, barras = chamadas. Alterne entre 7 e 30 dias.",
      rankModels: "Participa\xE7\xE3o de tokens por modelo (5 principais).",
      rankProjects: "Ranking de tokens por projeto.",
      rankTasks: "Ranking de tokens por tarefa; clique em uma tarefa para abrir seu relat\xF3rio de custos.",
      allTime: "Total de tokens em todo o hist\xF3rico, incluindo sess\xF5es importadas do cache de proje\xE7\xE3o."
    },
    trend: {
      title: "Tend\xEAncia",
      tokens: "Tend\xEAncia de tokens",
      calls: "Chamadas di\xE1rias"
    },
    rank: {
      models: "Participa\xE7\xE3o por modelo",
      projects: "Ranking de projetos",
      tasks: "Ranking de tarefas"
    },
    days: {
      "7": "7 dias",
      "30": "30 dias"
    },
    empty: "Ainda n\xE3o h\xE1 chamadas \u2014 fa\xE7a uma chamada ao modelo e os dados aparecer\xE3o aqui",
    emptyRank: "Ainda n\xE3o h\xE1 dados de ranking",
    importedSessions: "Sess\xF5es hist\xF3ricas importadas: {n}",
    auto: {
      title: "Racioc\xEDnio AUTO",
      help: "Compara\xE7\xE3o de tokens / custo / taxa de sucesso entre AUTO e o modo manual, al\xE9m da distribui\xE7\xE3o de esfor\xE7o das decis\xF5es do AUTO. Exibe estado vazio at\xE9 os endpoints do host estarem prontos."
    }
  },
  calls: {
    filter: {
      range: "Per\xEDodo",
      model: "Modelo",
      task: "Tarefa",
      flaggedOnly: "Somente sinalizadas"
    },
    range: {
      "7": "\xDAltimos 7 dias",
      "30": "\xDAltimos 30 dias",
      all: "Tudo",
      today: "Hoje"
    },
    table: {
      time: "Hora",
      model: "Modelo",
      task: "Tarefa",
      missInput: "Sem cache",
      cacheRead: "Leitura do cache",
      cacheWrite: "Escrita no cache",
      output: "Sa\xEDda",
      total: "Total",
      cost: "Custo",
      duration: "Dura\xE7\xE3o",
      flag: "Sinal"
    },
    flagged: "Sinalizada",
    normal: "OK",
    empty: "Ainda n\xE3o h\xE1 chamadas registradas \u2014 elas aparecem ap\xF3s a pr\xF3xima chamada ao modelo"
  },
  tasks: {
    filter: {
      type: "Tipo de tarefa",
      status: "Status"
    },
    table: {
      name: "Tarefa",
      project: "Projeto",
      type: "Tipo",
      status: "Status",
      calls: "Chamadas",
      missInput: "Sem cache",
      cacheRead: "Leitura do cache",
      cacheWrite: "Escrita no cache",
      output: "Sa\xEDda",
      total: "Total",
      cost: "Custo",
      findings: "Achados",
      started: "In\xEDcio",
      select: "Selecionar"
    },
    empty: "Ainda n\xE3o h\xE1 tarefas \u2014 um turno de conversa cria uma automaticamente",
    help: {
      subview: "Tarefas e Projetos s\xE3o duas subse\xE7\xF5es dentro da mesma aba: tarefas s\xE3o criadas por turno; projetos s\xE3o agregados por diret\xF3rio de trabalho. Alternar entre as subse\xE7\xF5es nunca altera as sete abas principais.",
      create: "Criar uma tarefa manualmente: o nome \xE9 obrigat\xF3rio, o tipo determina a linha de base de compara\xE7\xE3o e a sess\xE3o padr\xE3o \xE9 a \xFAltima ativa.",
      merge: "Mesclar combina as tarefas selecionadas em uma s\xF3; as estat\xEDsticas de chamadas e custos tamb\xE9m s\xE3o mescladas. S\xF3 \xE9 poss\xEDvel mesclar tarefas da mesma sess\xE3o."
    },
    subview: {
      tasks: "Tarefas",
      projects: "Projetos"
    },
    newTask: "Nova tarefa",
    newTaskTitle: "Nova tarefa",
    newTaskName: "Nome da tarefa",
    newTaskType: "Tipo de tarefa",
    newTaskSession: "Sess\xE3o",
    newTaskCreate: "Criar",
    created: "Tarefa criada",
    merge: "Mesclar",
    mergeTitle: "Mesclar tarefas",
    mergeName: "Nome ap\xF3s mesclagem",
    mergeConfirm: "Confirmar mesclagem",
    mergeSelected: "Tarefas selecionadas",
    mergeHint: "Selecione duas ou mais tarefas da mesma sess\xE3o para mesclar",
    merged: "Mescladas",
    exportReport: "Exportar relat\xF3rio",
    selectOneForExport: "Selecione exatamente uma tarefa antes de exportar",
    nameEmpty: "O nome \xE9 obrigat\xF3rio",
    openDetail: "Abrir detalhes da tarefa",
    subviewLabel: "Subse\xE7\xE3o",
    helpList: "As tarefas s\xE3o criadas por turno. Tipo e status podem ser editados diretamente na tabela; clique em qualquer linha para abrir o painel de detalhes e selecione tarefas para mesclar ou exportar um relat\xF3rio."
  },
  status: {
    pending: "Pendente",
    running: "Em execu\xE7\xE3o",
    completed: "Conclu\xEDda",
    paused: "Pausada",
    failed: "Falhou"
  },
  type: {
    "simple-edit": "Edi\xE7\xE3o simples",
    "normal-dev": "Desenvolvimento normal",
    "complex-dev": "Desenvolvimento complexo",
    troubleshoot: "Solu\xE7\xE3o de problemas",
    "project-analysis": "An\xE1lise de projeto"
  },
  finding: {
    repeated_read: "Leitura repetida de arquivo",
    repeated_tool: "Chamada repetida de ferramenta",
    repeated_build: "Compila\xE7\xE3o repetida",
    repeated_test: "Execu\xE7\xE3o repetida de teste",
    repeated_deploy: "Implanta\xE7\xE3o repetida",
    confirmation_rounds: "Poss\xEDveis rodadas extras de confirma\xE7\xE3o",
    repeated_plan: "Poss\xEDvel planejamento repetido",
    repeated_summary: "Poss\xEDvel resumo repetido",
    step_inflation: "Contagem de etapas acima da linha de base",
    cache_hit_drop: "Taxa de acerto do cache caiu",
    task_cost_anomaly: "Anomalia de custo da tarefa"
  },
  severity: {
    info: "Info",
    warn: "Aviso",
    high: "Alta"
  },
  report: {
    taskLabel: "Tarefa",
    pickTask: "Selecione uma tarefa",
    empty: "Selecione uma tarefa acima para ver o relat\xF3rio de custos",
    notFound: "Esta tarefa n\xE3o tem dados de custo",
    metrics: {
      calls: "Chamadas",
      tokens: "Total de tokens",
      cost: "Custo estimado",
      duration: "Dura\xE7\xE3o",
      steps: "Etapas do modelo",
      toolCalls: "Chamadas de ferramentas"
    },
    percentile: {
      calls: "Percentil de chamadas",
      tokens: "Percentil de tokens"
    },
    help: {
      percentile: "Percentil em rela\xE7\xE3o \xE0 linha de base do mesmo tipo de tarefa (0\u2013100; quanto maior, mais caro). Vazio quando h\xE1 poucas amostras.",
      baseline: "Mediana e p80 das tarefas conclu\xEDdas com o mesmo projeto e tipo de tarefa. N\xE3o h\xE1 conclus\xE3o com menos de 5 amostras.",
      findings: "Resultados de an\xE1lise somente leitura: leituras repetidas, compila\xE7\xE3o/teste repetidos, infla\xE7\xE3o de etapas, queda de cache, anomalia de custo etc. Cada verifica\xE7\xE3o pode ser desativada em Configura\xE7\xF5es.",
      topCalls: "As chamadas ao modelo mais caras desta tarefa, com o motivo (entrada grande / baixo acerto no cache / sa\xEDda grande / nova tentativa).",
      suggestions: "Apenas sugest\xF5es; nunca s\xE3o executadas automaticamente. A Fase 1 n\xE3o realiza nenhuma interven\xE7\xE3o."
    },
    baseline: {
      metric: "M\xE9trica",
      median: "Mediana",
      p80: "p80",
      samples: "Amostras"
    },
    baselineInsufficient: "Amostras insuficientes para uma conclus\xE3o sobre a linha de base",
    baselineInsufficientShort: "Poucas amostras",
    interference: "Interfer\xEAncia concorrente",
    findings: "Achados",
    noFindings: "Nenhum achado",
    topCalls: {
      turn: "Turno/Etapa",
      reason: "Motivo"
    },
    noCalls: "Nenhuma chamada",
    suggestions: "Sugest\xF5es",
    noSuggestions: "Nenhuma sugest\xE3o",
    baselineTitle: "Linha de base",
    topCallsTitle: "Chamadas mais caras",
    auto: {
      title: "AUTO vs manual",
      help: "Tokens de entrada / sa\xEDda / racioc\xEDnio / leitura do cache, custo, taxa de sucesso da tarefa e m\xE9dia de tokens por tarefa, separados conforme a chamada tenha ocorrido em modo AUTO ou manual. O custo depende da tabela de pre\xE7os na p\xE1gina Configura\xE7\xF5es; sem pre\xE7o, exibe \u201CPre\xE7o n\xE3o configurado\u201D.",
      historyTitle: "Decis\xF5es recentes do AUTO",
      historyHelp: "As 20 decis\xF5es mais recentes do AUTO: sess\xE3o, turno/etapa, a\xE7\xE3o, mudan\xE7a de esfor\xE7o, est\xE1gio, motivos e se foi aplicada. No modo somente monitoramento, aplicada aparece como \u201CSomente registrada\u201D.",
      globalHint: "Nenhuma tarefa selecionada: abaixo est\xE1 a compara\xE7\xE3o global do AUTO"
    }
  },
  settings: {
    savedState: "Estado de salvamento",
    notChanged: "Sem altera\xE7\xF5es",
    export: "Exportar CSV",
    reset: "Restaurar padr\xF5es",
    resetConfirm: "Restaurar todas as configura\xE7\xF5es para os padr\xF5es?",
    section: {
      capture: "Coleta",
      analytics: "An\xE1lises",
      thresholds: "Limites",
      prices: "Pre\xE7os",
      data: "Dados",
      compression: "Cache de sa\xEDda de ferramentas",
      context: "An\xE1lise de contexto",
      auto: "Racioc\xEDnio AUTO"
    },
    help: {
      capture: "A chave de coleta controla se o uso \xE9 registrado. Somente observar mant\xE9m a an\xE1lise sem interven\xE7\xE3o. O limite de evid\xEAncias define quanto texto os achados podem guardar.",
      analytics: "Cada an\xE1lise pode ser desativada individualmente; ao desativ\xE1-la, esse tipo de achado deixa de ser produzido.",
      thresholds: "Limites num\xE9ricos usados pelas verifica\xE7\xF5es; as altera\xE7\xF5es entram em vigor imediatamente.",
      prices: "Configure os pre\xE7os das quatro categorias por provedor + modelo. A unidade \xE9 a unidade de cobran\xE7a (padr\xE3o: 1.000.000 tokens). Os custos s\xE3o estimativas locais, n\xE3o faturas reais.",
      data: "A importa\xE7\xE3o do cache de proje\xE7\xE3o \xE9 somente leitura e nunca modifica sess\xF5es. A exporta\xE7\xE3o CSV inclui BOM UTF-8 e escape contra inje\xE7\xE3o de f\xF3rmulas.",
      compression: "Comprime resultados longos de ferramentas e os substitui por um resumo para economizar tokens de contexto. As substitui\xE7\xF5es s\xE3o gravadas no log da sess\xE3o (vis\xEDveis no hist\xF3rico), enquanto o original completo permanece em um blob local e pode ser restaurado a qualquer momento. O modo de observa\xE7\xE3o registra e armazena sem substituir o que o modelo v\xEA. A Fase 2 usa o modo de observa\xE7\xE3o por padr\xE3o.",
      context: "Apenas detec\xE7\xE3o, nunca reescrita. Analisa conte\xFAdo duplicado no contexto atual e estima a economia frente ao risco do cache KV; simula\xE7\xE3o por padr\xE3o. Limites e fator de risco orientam decis\xF5es de candidatos e risco; sem pre\xE7o configurado, a propor\xE7\xE3o de leitura do cache estima o custo de risco.",
      auto: "O AUTO classifica a dificuldade da tarefa usando apenas eventos locais e nunca chama um modelo para isso. Escolher um n\xEDvel manualmente encerra o AUTO. O esfor\xE7o inicial s\xF3 pode ser OFF/LOW, e a escalada \xE9 de um n\xEDvel por vez; falhas de ambiente (caminho, permiss\xE3o, depend\xEAncia, rede) nunca escalam. O modo somente monitoramento registra decis\xF5es sem trocar o n\xEDvel."
    },
    enabled: "Coletar uso",
    observeOnly: "Somente observar",
    alertOnly: "Somente alertar",
    evidenceTextLimit: "Limite de texto de evid\xEAncia",
    analytics: {
      repeatedRead: "Leitura repetida de arquivo",
      repeatedTool: "Chamada repetida de ferramenta",
      repeatedBuild: "Compila\xE7\xE3o repetida",
      repeatedTest: "Execu\xE7\xE3o repetida de teste",
      repeatedDeploy: "Implanta\xE7\xE3o repetida",
      confirmationRounds: "Rodadas de confirma\xE7\xE3o",
      repeatedPlan: "Planejamento repetido",
      repeatedSummary: "Resumo repetido",
      stepInflation: "Infla\xE7\xE3o de etapas",
      cacheHitDrop: "Queda de acerto do cache",
      taskCostAnomaly: "Anomalia de custo da tarefa"
    },
    thresholds: {
      repeatedReadCount: "Contagem de leituras repetidas",
      repeatedToolCount: "Contagem de chamadas repetidas de ferramenta",
      repeatedCommandCount: "Contagem de comandos repetidos",
      confirmationMaxChars: "M\xE1x. de caracteres de confirma\xE7\xE3o",
      confirmationRounds: "Rodadas de confirma\xE7\xE3o",
      repeatedTextCount: "Contagem de textos repetidos",
      inflationFactor: "Fator de infla\xE7\xE3o",
      simpleEditCallCap: "Limite de chamadas para edi\xE7\xE3o simples",
      normalDevCallCap: "Limite de chamadas para desenvolvimento normal",
      cacheDropFactor: "Fator de queda do cache",
      costAnomalyFactor: "Fator de anomalia de custo",
      minBaselineSamples: "M\xEDn. de amostras da linha de base"
    },
    auto: {
      on: "Ativado",
      off: "Desativado",
      monitorBadge: "Somente monitoramento",
      enabled: "Ativar racioc\xEDnio AUTO",
      includeSubagents: "Incluir sess\xF5es de subagentes",
      monitorOnly: "Somente monitoramento (registrar, n\xE3o aplicar)",
      resetOnNewTurn: "Reclassificar a cada nova tarefa",
      initial: "Esfor\xE7o inicial",
      initialHelp: "Por tipo de tarefa, defina o esfor\xE7o inicial do AUTO. Apenas OFF/LOW s\xE3o permitidos: uma tarefa nunca come\xE7a em HIGH/MAX. O limite inicial se aplica a todos os tipos.",
      maxInitial: "Limite de esfor\xE7o inicial",
      reasoningFailuresToEscalate: "Falhas de racioc\xEDnio para escalar",
      filesForComplex: "Arquivos para tarefa complexa",
      maxStepsWithoutProgress: "M\xE1x. de etapas sem progresso",
      maxEscalationsPerTask: "M\xE1x. de escaladas por tarefa"
    },
    price: {
      provider: "Provedor",
      model: "Modelo",
      input: "Pre\xE7o de entrada sem cache",
      cacheRead: "Pre\xE7o de leitura do cache",
      cacheWrite: "Pre\xE7o de escrita no cache",
      output: "Pre\xE7o de sa\xEDda",
      currency: "Moeda",
      unitTokens: "Tokens por unidade",
      effectiveAt: "Vigente em",
      actions: "A\xE7\xF5es",
      add: "Adicionar pre\xE7o",
      invalid: "Provedor e modelo s\xE3o obrigat\xF3rios"
    },
    pricesEmpty: "Ainda n\xE3o h\xE1 pre\xE7os \u2014 adicione um para estimar custos",
    import: {
      button: "Importar cache de proje\xE7\xE3o",
      idle: "N\xE3o importado",
      result: "Importa\xE7\xE3o conclu\xEDda"
    },
    compression: {
      mode: "Modo",
      blobs: "Blobs",
      usage: "Uso",
      missing: "Ausentes",
      statsIdle: "Carregando estado do armazenamento\u2026",
      minBytes: "M\xEDn. de bytes",
      selectiveBytes: "Limite do resumo seletivo",
      smartBytes: "Limite da compress\xE3o inteligente",
      maxCacheMB: "Limite do cache (MB)",
      ttlDays: "Dias de reten\xE7\xE3o",
      type: {
        text: "Texto simples",
        "build-log": "Log de compila\xE7\xE3o",
        "test-output": "Sa\xEDda de teste",
        json: "JSON",
        xml: "XML",
        "file-list": "Lista de arquivos",
        "zip-list": "ZIP e outros textos"
      },
      verify: "Verificar",
      clear: "Limpar cache",
      verifyMissing: "ausente",
      verifyOrphan: "\xF3rf\xE3o",
      verifyMismatch: "hash divergente",
      clearConfirm: "Limpar todo o cache de sa\xEDda de ferramentas? Esta a\xE7\xE3o n\xE3o pode ser desfeita.",
      cleared: "Limpo",
      storageIdle: "N\xE3o verificado"
    },
    context: {
      mode: "Modo",
      modeNote: "Apenas detec\xE7\xE3o, nunca reescreve",
      minOccurrences: "M\xEDn. de ocorr\xEAncias",
      minSurfaceNodes: "M\xEDn. de n\xF3s de superf\xEDcie",
      maxCandidates: "M\xE1x. de candidatos",
      riskFactor: "Fator de risco",
      assumedCacheReadRatio: "Propor\xE7\xE3o estimada de leitura do cache"
    }
  },
  cache: {
    cards: {
      entries: "Resultados em cache",
      original: "Tamanho original",
      compressed: "Tamanho comprimido",
      saved: "Economia estimada"
    },
    help: {
      entries: "N\xFAmero de sa\xEDdas brutas de ferramentas registradas (chamadas repetidas contam separadamente; acertos de deduplica\xE7\xE3o s\xE3o contados \xE0 parte).",
      original: "Soma dos bytes originais de cada sa\xEDda de ferramenta em cache.",
      compressed: "Soma dos bytes comprimidos efetivamente gravados em disco.",
      saved: "Economia estimada = tamanho original \u2212 tamanho comprimido (bytes e porcentagem). Isso estima o uso de disco, n\xE3o a economia de cobran\xE7a.",
      table: "Sa\xEDdas de ferramentas em cache, das mais recentes para as mais antigas. Clique em qualquer linha para ler o texto original. \u201CN\xE3o recuper\xE1vel\u201D significa que o arquivo do blob foi removido ou est\xE1 ausente.",
      viewer: "O painel l\xEA o blob original local em blocos de 8 KB, com pagina\xE7\xE3o anterior/pr\xF3xima. \xC9 somente leitura e nunca modifica sess\xF5es nem o conte\xFAdo do cache."
    },
    dedupe: "Acertos de deduplica\xE7\xE3o",
    missingWarn: "Blobs ausentes",
    filter: {
      tool: "Ferramenta",
      toolPlaceholder: "Filtrar por nome da ferramenta",
      recoverable: "Recuper\xE1vel",
      all: "Todos",
      recoverableOnly: "Somente recuper\xE1veis",
      notRecoverable: "N\xE3o recuper\xE1vel"
    },
    table: {
      tool: "Ferramenta",
      original: "Original",
      compressed: "Comprimido",
      compression: "Compress\xE3o",
      mode: "Modo",
      session: "Sess\xE3o",
      time: "Hora",
      recoverable: "Recuper\xE1vel"
    },
    mode: {
      off: "Desligado",
      observe: "Observar",
      on: "Comprimir automaticamente"
    },
    recoverable: {
      yes: "Recuper\xE1vel",
      no: "N\xE3o recuper\xE1vel"
    },
    empty: "Ainda n\xE3o h\xE1 sa\xEDdas de ferramentas em cache \u2014 uma sa\xEDda grande \xE9 registrada automaticamente",
    openViewer: "Abrir original",
    viewer: {
      title: "Origem da sa\xEDda da ferramenta",
      blobId: "ID do blob",
      hash: "Hash",
      size: "Tamanho",
      type: "Tipo",
      tool: "Ferramenta",
      session: "Sess\xE3o",
      time: "Hora",
      summary: "Resumo",
      summaryEmpty: "(O resumo aparece quando o conte\xFAdo \xE9 carregado)",
      notRecoverable: "O blob original est\xE1 ausente ou foi removido; por isso n\xE3o pode ser exibido.",
      emptyContent: "Este segmento n\xE3o tem conte\xFAdo para exibir.",
      range: "Intervalo",
      total: "Total",
      prev: "Anterior",
      next: "Pr\xF3ximo",
      close: "Fechar"
    }
  },
  context: {
    sessionLabel: "Sess\xE3o",
    sessionDefault: "Sess\xE3o ativa mais recente",
    refreshAnalysis: "Atualizar an\xE1lise",
    mode: {
      off: "Desligado",
      "dry-run": "Apenas detec\xE7\xE3o (simula\xE7\xE3o)"
    },
    readOnly: "Somente leitura",
    protected: "Protegido",
    cards: {
      nodes: "N\xF3s de superf\xEDcie",
      tokens: "Tokens estimados",
      candidates: "Candidatos",
      savings: "Economia potencial",
      riskyHint: "arriscado"
    },
    help: {
      page: "Apenas detec\xE7\xE3o, nunca reescrita. Esta p\xE1gina analisa conte\xFAdo duplicado e risco de cache KV no contexto atual e usa simula\xE7\xE3o por padr\xE3o. Reescrever o contexto quebra o prefixo em cache, o que geralmente custa mais que os tokens economizados; por isso a Fase 3 n\xE3o oferece reescrita autom\xE1tica. \u201CRegistrar sugest\xF5es de simula\xE7\xE3o\u201D apenas grava candidatos em registros locais e nunca altera a sess\xE3o.",
      nodes: "N\xF3s de superf\xEDcie = n\xFAmero de mensagens ou segmentos neste contexto da requisi\xE7\xE3o (system / developer / user / assistant / tool).",
      tokens: "Tokens de contexto estimados a partir da contagem de caracteres, n\xE3o \xE9 um valor oficial de cobran\xE7a.",
      candidates: "Itens de conte\xFAdo duplicado remov\xEDveis; um contentHash precisa atingir o limite m\xEDnimo de ocorr\xEAncias para ser contabilizado.",
      savings: "Tokens estimados economizados se todos os candidatos fossem removidos; o custo extra de um cache KV invalidado n\xE3o \xE9 descontado.",
      composition: "Participa\xE7\xE3o do contexto por papel e por origem. Origens protegidas (system / user / dsh-mnemon \u2026) nunca podem se tornar candidatas \xE0 remo\xE7\xE3o.",
      candidateTable: "Clique em uma linha de candidato para expandir onde ela aparece (turno / etapa / seq / tokens). O selo de risco mostra seguro / arriscado / desconhecido e o motivo.",
      history: "Hist\xF3rico de sugest\xF5es de simula\xE7\xE3o registradas. Somente registros locais; nada \xE9 reescrito."
    },
    section: {
      composition: "Composi\xE7\xE3o do contexto",
      candidates: "Candidatos duplicados",
      history: "Hist\xF3rico de otimiza\xE7\xE3o"
    },
    roleBar: "Por papel",
    sources: "Por origem",
    role: {
      system: "Sistema",
      developer: "Desenvolvedor",
      user: "Usu\xE1rio",
      assistant: "Assistente",
      tool: "Ferramenta"
    },
    kind: {
      "tool-result": "Resultado da ferramenta",
      "file-content": "Conte\xFAdo de arquivo"
    },
    table: {
      kind: "Tipo",
      subject: "Assunto",
      occurrences: "Ocorr\xEAncias",
      removable: "Remov\xEDvel",
      risk: "Risco de cache",
      advice: "Recomenda\xE7\xE3o"
    },
    risk: {
      safe: "Seguro",
      risky: "Arriscado",
      unknown: "Desconhecido"
    },
    advice: {
      recommend: "Recomendado",
      avoid: "N\xE3o recomendado"
    },
    occ: {
      title: "Ocorr\xEAncias",
      riskLine: "Motivo do risco",
      seq: "seq",
      turn: "Turno",
      step: "Etapa",
      role: "Papel",
      source: "Origem",
      tokens: "tokens",
      bytes: "Bytes",
      costLine: "Economia / custo extra"
    },
    totalRows: "Total",
    recordDryRun: "Registrar sugest\xF5es de simula\xE7\xE3o",
    recordedNote: "Sugest\xF5es registradas: {n}",
    emptySession: "Esta sess\xE3o ainda n\xE3o tem contexto analis\xE1vel \u2014 envie um turno e atualize",
    emptyCandidates: "Nenhuma duplicata remov\xEDvel encontrada",
    emptyHistory: "Ainda n\xE3o h\xE1 registros de simula\xE7\xE3o \u2014 use o bot\xE3o acima para registrar um",
    emptyComposition: "Ainda n\xE3o h\xE1 dados de composi\xE7\xE3o",
    verified: "verificado",
    history: {
      time: "Hora",
      type: "Tipo",
      original: "Original",
      optimized: "Otimizado",
      savings: "Economia estimada",
      cacheImpact: "Impacto no cache",
      status: "Status"
    }
  },
  taskdetail: {
    title: "Detalhes da tarefa",
    help: "Este painel resume as m\xE9tricas da tarefa, os nove campos de resumo, a agrega\xE7\xE3o de escritas/comandos, achados e detalhes das chamadas. \u201CGerado automaticamente (local)\u201D significa que o texto veio de um rascunho local; salvar o transforma em uma vers\xE3o editada. As exporta\xE7\xF5es leem apenas dados locais.",
    openReport: "An\xE1lise de custos",
    close: "Fechar",
    notFound: "Tarefa n\xE3o encontrada ou sem dados de detalhe",
    name: "Nome da tarefa",
    metrics: {
      calls: "Chamadas",
      total: "Total de tokens",
      cost: "Custo estimado",
      duration: "Dura\xE7\xE3o"
    },
    buckets: {
      missInput: "Entrada sem cache",
      cacheRead: "Leitura do cache",
      cacheWrite: "Escrita no cache",
      output: "Sa\xEDda"
    },
    summary: "Resumo da tarefa",
    summaryHelp: "Os nove campos de resumo registram o objetivo, a sa\xEDda e os pr\xF3ximos passos da tarefa. Eles ficam no banco de dados local e podem ser exportados como JSON/Markdown/CSV; nada \xE9 gravado no log da sess\xE3o nem no mnemon.",
    autoDraft: "Gerado automaticamente (local)",
    edited: "Editado",
    unsaved: "N\xE3o salvo",
    savedState: "Salvo",
    saved: "Resumo salvo",
    saveSummary: "Salvar resumo",
    writes: {
      tool: "Ferramenta",
      target: "Destino",
      command: "Comando",
      count: "Contagem"
    },
    helpWrites: "Agrega os arquivos gravados e os comandos executados por esta tarefa, agrupados por ferramenta e destino, para revisar o escopo real de altera\xE7\xF5es.",
    toolCalls: "chamadas de ferramentas",
    emptyWrites: "Ainda n\xE3o h\xE1 altera\xE7\xF5es em arquivos ou comandos",
    findings: "Achados",
    helpFindings: "Resultados de an\xE1lise somente leitura desta tarefa (leituras repetidas, compila\xE7\xF5es repetidas, infla\xE7\xE3o de etapas, anomalias de custo \u2026).",
    emptyFindings: "Nenhum achado",
    calls: "Chamadas (primeiras 50)",
    helpCalls: "Lista as chamadas ao modelo desta tarefa por hor\xE1rio, at\xE9 50 linhas. Use a aba Chamadas filtrada por tarefa para a lista completa.",
    emptyCalls: "Nenhuma chamada",
    export: "Exportar",
    writesTitle: "Escritas / comandos"
  },
  summary: {
    task: {
      objective: "Objetivo",
      completed: "Trabalho conclu\xEDdo",
      decisions: "Decis\xF5es principais",
      files: "Arquivos alterados",
      apiChanges: "Altera\xE7\xF5es de API",
      tests: "Resultados dos testes",
      pending: "Pend\xEAncias",
      nextSteps: "Pr\xF3ximos passos",
      tokenStats: "Uso de tokens"
    }
  },
  projects: {
    title: "Projetos",
    help: {
      list: "Os projetos agregam sess\xF5es e tarefas por diret\xF3rio de trabalho. O status do resumo mostra se existe uma vers\xE3o salva; sugest\xF5es de rascunho s\xE3o geradas localmente."
    },
    empty: "Ainda n\xE3o h\xE1 projetos \u2014 eles aparecem ap\xF3s a primeira conversa",
    open: "Abrir resumo do projeto",
    table: {
      project: "Caminho do projeto",
      sessions: "Sess\xF5es",
      tasks: "Tarefas",
      calls: "Chamadas",
      tokens: "Tokens",
      cost: "Custo",
      lastActivity: "\xDAltima atividade",
      summary: "Resumo"
    },
    summary: {
      saved: "Salvo",
      draft: "Rascunho",
      none: "Sem resumo"
    },
    editor: {
      title: "Resumo do projeto",
      help: "As oito se\xE7\xF5es de resumo do projeto s\xE3o armazenadas localmente para registrar o estado e as restri\xE7\xF5es do projeto. Rascunhos s\xE3o gerados localmente; salvar uma vers\xE3o editada cria uma nova vers\xE3o com n\xFAmero incrementado e substitui o rascunho anterior. Nada \xE9 gravado no mnemon nem no log da sess\xE3o.",
      close: "Fechar",
      save: "Salvar resumo",
      savedNote: "Salvo",
      draftHint: "Estas s\xE3o sugest\xF5es de rascunho geradas localmente; salve para criar uma vers\xE3o",
      draftSuggestions: "Sugest\xF5es de rascunho",
      applyDraft: "Aplicar todos os rascunhos",
      helpDraft: "As sugest\xF5es de rascunho s\xE3o texto de refer\xEAncia local; aplicar preenche as se\xE7\xF5es, mas ainda \xE9 necess\xE1rio salvar."
    },
    section: {
      overview: "Vis\xE3o geral",
      architecture: "Arquitetura",
      database: "Banco de dados",
      apis: "APIs principais",
      completed: "M\xF3dulos conclu\xEDdos",
      status: "Status atual",
      pending: "Pend\xEAncias",
      constraints: "Restri\xE7\xF5es do usu\xE1rio"
    }
  },
  auto: {
    help: "Racioc\xEDnio AUTO: classifica cada tarefa a partir de sinais locais e come\xE7a em OFF/LOW; apenas falhas de racioc\xEDnio escalam um n\xEDvel (OFF \u2192 LOW \u2192 HIGH \u2192 MAX), enquanto falhas de ambiente (caminho, permiss\xE3o, depend\xEAncia, rede) nunca escalam. Apenas regras locais, sem chamadas extras ao modelo; escolher um n\xEDvel manualmente encerra o AUTO.",
    chipTitle: "Status do AUTO: o n\xEDvel de racioc\xEDnio acompanha a dificuldade da tarefa; escolher um n\xEDvel manualmente encerra o AUTO",
    mode: {
      auto: "AUTO",
      manual: "Manual",
      off: "Desligado",
      unknown: "Desconhecido"
    },
    effort: {
      off: "Desligado",
      low: "Baixo",
      high: "Alto",
      max: "M\xE1ximo"
    },
    effortShort: {
      off: "Desl.",
      low: "Baixo",
      high: "Alto",
      max: "M\xE1x."
    },
    menu: {
      aria: "Abrir o menu de racioc\xEDnio AUTO",
      title: "Racioc\xEDnio AUTO",
      groupAuto: "Autom\xE1tico",
      auto: "AUTO",
      autoHint: "Escolha um n\xEDvel por tarefa; escale apenas em falhas de racioc\xEDnio",
      manual: "N\xEDvel manual",
      decision: "Decis\xE3o mais recente",
      stage: "est\xE1gio",
      noDecision: "Nenhuma decis\xE3o ainda",
      unavailable: "O servi\xE7o AUTO n\xE3o est\xE1 pronto (endpoints do host desativados)",
      working: "Processando\u2026"
    },
    manualFallback: "O AUTO foi encerrado, mas a entrada oficial de n\xEDveis est\xE1 indispon\xEDvel; confirme o n\xEDvel no seletor de modelos.",
    manualFailed: "Falha ao encerrar o AUTO e a entrada oficial de n\xEDveis est\xE1 indispon\xEDvel; verifique o estado do servi\xE7o.",
    estimated: "Est.",
    kpi: {
      saved: "Economizado",
      extra: "Extra",
      savedVsManual: "Economizado vs manual",
      extraVsManual: "Extra vs manual",
      autoManual: "AUTO / manual",
      savedHint: "Manual \u2212 AUTO; positivo significa que o AUTO economiza",
      savedHelp: "Diferen\xE7a na m\xE9dia de tokens por tarefa (manual \u2212 AUTO); positivo significa que o AUTO economiza.",
      noBaseline: "Sem linha de base"
    },
    unavailable: "Os dados do AUTO n\xE3o est\xE3o prontos: os endpoints /auto/* do host ainda n\xE3o est\xE3o ativados.",
    action: {
      classify: "Classificar",
      escalate: "Escalar",
      hold: "Manter",
      reset: "Redefinir",
      "manual-exit": "Sa\xEDda manual",
      skip: "Pular"
    },
    compare: {
      title: "AUTO vs manual",
      metric: "M\xE9trica",
      tasks: "Tarefas",
      calls: "Chamadas",
      inputTokens: "Entrada sem cache",
      cacheReadTokens: "Leitura do cache",
      outputTokens: "Sa\xEDda",
      reasoningTokens: "Tokens de racioc\xEDnio",
      reasoningNote: "Tokens de racioc\xEDnio: use o valor da API quando dispon\xEDvel; caso contr\xE1rio, estime a partir dos blocos de conte\xFAdo de racioc\xEDnio e marque como estimado.",
      estimatedSuffix: "(est.)",
      estimatedTitle: "Valor estimado: a API n\xE3o retornou tokens de racioc\xEDnio, ent\xE3o isso \xE9 estimado a partir dos blocos de conte\xFAdo de racioc\xEDnio (n\xE3o \xE9 um valor da API).",
      groupUsage: "Uso",
      groupEfficiency: "Efici\xEAncia",
      totalHelp: "Compara\xE7\xE3o de tokens totais entre AUTO e manual. A coluna AUTO exibe o selo 'Est.' quando inclui tokens de racioc\xEDnio estimados.",
      callsHelp: "N\xFAmero de chamadas. Uma tarefa AUTO pode abranger v\xE1rias chamadas, por isso difere da contagem de tarefas.",
      successHint: "Conclu\xEDdas \xF7 total de turnos",
      tableTitle: "M\xE9tricas",
      totalTokens: "Total de tokens",
      cost: "Custo estimado",
      successRate: "Taxa de sucesso da tarefa",
      avgTokensPerTask: "M\xE9dia de tokens / tarefa",
      effortDistribution: "Distribui\xE7\xE3o de esfor\xE7o",
      noEffort: "Ainda n\xE3o h\xE1 dados de esfor\xE7o",
      estimates: "Inclui estimativas",
      decisionsUnit: "decis\xF5es",
      escalationsUnit: "escaladas"
    },
    history: {
      empty: "Ainda n\xE3o h\xE1 decis\xF5es do AUTO",
      time: "Hora",
      session: "Sess\xE3o",
      task: "Tarefa",
      action: "A\xE7\xE3o",
      effort: "Esfor\xE7o",
      stage: "Est\xE1gio",
      reason: "Motivo",
      applied: "Aplicada",
      appliedYes: "Aplicada",
      appliedNo: "Somente registrada"
    }
  },
  "live.today": "Hoje",
  "live.session": "Sess\xE3o",
  "live.saved": "Economizado (est.)",
  "live.savedCost": "Custo economizado",
  "live.priceUnset": "Pre\xE7o n\xE3o definido",
  "live.loadReference": "Carregar pre\xE7os de refer\xEAncia",
  "live.referenceNone": "Nenhum pre\xE7o de refer\xEAncia correspondente \u2014 defina manualmente em Configura\xE7\xF5es",
  "live.hide": "Ocultar faixa ao vivo",
  "live.hint": "Abrir o painel do gerenciador de tokens",
  "live.loading": "\u2026",
  "live.calls": "Chamadas",
  "live.sessionTokens": "Sess\xE3o",
  "live.context": "Contexto",
  "live.ofWindow": "da janela",
  "live.compressMarker": "Linha de compress\xE3o (apenas dica): este plugin nunca compacta o hist\xF3rico",
  "live.show": "Mostrar faixa de uso",
  "auto.labelTagTitle": "O AUTO est\xE1 escolhendo o esfor\xE7o de racioc\xEDnio",
  brand: {
    zhName: "\u667A\u63A7\u5F15\u64CE",
    enName: "ControlX",
    tagline: "Mecanismo de Otimiza\xE7\xE3o de Recursos de IA",
    slogan: "Fa\xE7a a IA trabalhar de forma mais inteligente, n\xE3o mais \xE1rdua."
  },
  "overview.scopeNote": "O escopo se aplica \xE0 linha derivada; os totais acumulados continuam vis\xEDveis",
  "overview.trend.expand": "Expandir",
  "overview.trend.collapse": "Recolher",
  "auto.inline.title": "AUTO: escolha o esfor\xE7o de racioc\xEDnio conforme a dificuldade da tarefa (OFF/LOW/HIGH/MAX manual continua no menu)",
  "live.savedShort": "Economizado",
  "live.balance": "Saldo",
  "live.metric.input": "Entrada",
  "live.metric.compressed": "Economizado",
  "live.metric.cacheHit": "Cache",
  "live.metric.billable": "Cobrado",
  "live.metric.context": "Contexto",
  "live.noData": "sem dados",
  "live.zero": "0",
  "live.hint.input": "Total de tokens de entrada de todas as requisi\xE7\xF5es reais desta sess\xE3o (incluindo subagentes), conforme o uso do provedor.",
  "live.hint.compressed": "Tokens removidos pela compress\xE3o de resultados de ferramentas efetivamente aplicada \xE0s requisi\xE7\xF5es do modelo (estimador oficial).",
  "live.hint.cacheHit": "Tokens de entrada com acerto no cache informados pelo provedor (cache_read_input_tokens); exibe sem dados quando ausentes.",
  "live.hint.billable": "Tokens de entrada a pre\xE7o cheio = entrada sem cache + escrita no cache; leituras do cache s\xE3o cobradas separadamente com tarifa menor.",
  "live.hint.context": "Tokens de contexto que a pr\xF3xima requisi\xE7\xE3o enviar\xE1, calculados localmente com o estimador oficial tokenMeter.",
  "benefit.unavailable": "Estimativa de benef\xEDcio indispon\xEDvel (servi\xE7o de estat\xEDsticas n\xE3o est\xE1 pronto)",
  budget: {
    title: "Or\xE7amento",
    help: "Defina um limite de tokens ou de custo. O ControlX verifica antes da pr\xF3xima requisi\xE7\xE3o ao modelo e pausa a etapa na barreira para que voc\xEA decida. O custo \xE9 estimado localmente pela tabela de pre\xE7os, n\xE3o \xE9 a fatura do provedor.",
    status: {
      off: "Desligado",
      unset: "Sem limite",
      ok: "OK",
      warn: "Aviso",
      gate: "Barreira de or\xE7amento",
      unavailable: "Indispon\xEDvel"
    },
    scope: {
      day: "hoje",
      session: "esta sess\xE3o",
      task: "esta tarefa"
    },
    unit: {
      tokens: "Token (M)",
      money: "Monet\xE1rio"
    },
    todayLimit: "Or\xE7amento de hoje",
    todayUsed: "Usado hoje",
    todayRemaining: "Restante hoje",
    nextEstimate: "Estimativa da pr\xF3xima requisi\xE7\xE3o",
    nextEstimateHelp: "A entrada usa o contexto atual ou o uso mais recente; a sa\xEDda usa o hist\xF3rico p50\u2013p80 do mesmo modelo e tipo de tarefa. Com menos de 3 amostras v\xE1lidas, exibe \u2014. Nenhum modelo externo \xE9 chamado.",
    progress: "Uso do or\xE7amento",
    progressHelp: "Hoje reinicia \xE0 meia-noite local; esta sess\xE3o inclui subagentes; a tarefa mant\xE9m sua atribui\xE7\xE3o ap\xF3s pausa e retomada do or\xE7amento. Qualquer escopo que atinja o limite \xE9 aplicado.",
    unlimited: "Ilimitado",
    unavailable: "Indispon\xEDvel",
    line80: "Aviso em 80%",
    line100: "Barreira em 100%",
    used: "Usado",
    remaining: "Restante",
    estimate: {
      input: "Entrada",
      output: "Sa\xEDda",
      range: "Pr\xF3xima requisi\xE7\xE3o",
      samples: "Amostras",
      source: "Origem",
      estimated: "Estimativa",
      unavailable: "Estimativa indispon\xEDvel",
      reason: {
        insufficient_samples: "Menos de 3 amostras v\xE1lidas",
        no_model: "Nenhuma requisi\xE7\xE3o ao modelo registrada ainda",
        no_input: "Ainda n\xE3o h\xE1 dados de contexto",
        price_unavailable: "A tabela de pre\xE7os est\xE1 incompleta",
        no_session: "Ainda n\xE3o h\xE1 sess\xE3o",
        samples_unavailable: "Hist\xF3rico indispon\xEDvel",
        disabled: "A estimativa est\xE1 desativada"
      }
    },
    source: {
      same_model_same_task: "Mesmo modelo \xB7 mesmo tipo de tarefa",
      same_model_fallback: "Mesmo modelo \xB7 outras tarefas"
    },
    estimatedNotice: "Estimativa local, n\xE3o \xE9 a fatura do provedor",
    priceIncomplete: "Or\xE7amento monet\xE1rio indispon\xEDvel: a tabela de pre\xE7os est\xE1 incompleta. Preencha os pre\xE7os ou mude para or\xE7amento em tokens.",
    lastError: "A verifica\xE7\xE3o do or\xE7amento falhou; a tarefa original continua. A prote\xE7\xE3o de or\xE7amento est\xE1 temporariamente indispon\xEDvel.",
    events: "Eventos de or\xE7amento",
    eventsHelp: "Armazenados apenas localmente, limitados \xE0s 1000 linhas mais recentes. Avisos, barreiras, decis\xF5es e altera\xE7\xF5es de configura\xE7\xE3o s\xE3o registrados.",
    eventsEmpty: "Ainda n\xE3o h\xE1 eventos de or\xE7amento",
    eventsHeader: {
      time: "Hora",
      event: "Evento",
      detail: "A\xE7\xE3o"
    },
    event: {
      warn: "Aviso em 80%",
      gate: "Barreira aguardando",
      pause: "Tarefa pausada",
      downgrade: "Continuar um n\xEDvel abaixo",
      continue_once: "Continuar uma vez",
      over_limit: "Limite excedido de fato",
      budget_changed: "Or\xE7amento alterado",
      check_error: "Erro na verifica\xE7\xE3o do or\xE7amento"
    },
    settings: "Configura\xE7\xF5es de or\xE7amento",
    settingsHelp: "A barreira vem desativada por padr\xE3o; quando desativada, o comportamento da vers\xE3o 1.4.0 \xE9 restaurado imediatamente. Or\xE7amentos em tokens n\xE3o precisam de pre\xE7os; or\xE7amentos monet\xE1rios precisam de pre\xE7os completos. Em branco significa ilimitado para aquele escopo.",
    enable: "Ativar or\xE7amento",
    unitLabel: "Unidade do or\xE7amento",
    unitHelp: "Tokens usam os totais de uso existentes, inseridos em M (1 = 1M); a exibi\xE7\xE3o escala automaticamente em K / M / B. O modo monet\xE1rio usa a tabela de pre\xE7os atual. Escolha uma unidade; elas nunca s\xE3o misturadas.",
    limit: {
      day: "Limite di\xE1rio",
      session: "Limite da sess\xE3o atual",
      task: "Limite da tarefa atual"
    },
    limitHelp: "Cada escopo pode ficar em branco. Ativar a barreira exige pelo menos um limite; em branco n\xE3o \xE9 zero.",
    warnEnabled: "Aviso em 80%",
    estimateEnabled: "Estimativa da pr\xF3xima requisi\xE7\xE3o",
    save: "Salvar",
    saving: "Salvando\u2026",
    reset: "Restaurar padr\xF5es",
    resetDone: "Padr\xF5es restaurados",
    savedOk: "Salvo",
    error: {
      noLimit: "Defina pelo menos um limite de or\xE7amento antes de ativar a barreira",
      invalidNumber: "Um limite de or\xE7amento deve ser um n\xFAmero maior ou igual a 0, ou ficar em branco",
      invalid: "Configura\xE7\xF5es de or\xE7amento inv\xE1lidas",
      save: "Falha ao salvar as configura\xE7\xF5es de or\xE7amento",
      load: "Falha ao carregar os dados de or\xE7amento"
    },
    gate: {
      title: "A pr\xF3xima etapa excederia o or\xE7amento de {scope}",
      used: "Usado",
      limit: "Limite",
      remaining: "Restante",
      estimate: "Estimativa desta etapa",
      reserved: "Requisi\xE7\xF5es concorrentes reservaram {amount}",
      pause: "Pausar tarefa",
      pauseHint: "Interrompe a pr\xF3xima requisi\xE7\xE3o ao modelo; sem retomada autom\xE1tica",
      downgrade: "Continuar um n\xEDvel abaixo",
      downgradeHint: "Somente tarefas AUTO; {from} \u2192 {to}, apenas na pr\xF3xima etapa",
      once: "Continuar uma vez",
      onceHint: "Permitir somente esta requisi\xE7\xE3o; verificar novamente antes da pr\xF3xima",
      later: "Fechar e decidir depois",
      resumeUnavailable: "Esta sess\xE3o n\xE3o pode ser retomada automaticamente: pause e reenvie manualmente.",
      actionFailed: "Falha na a\xE7\xE3o: {message}",
      resumedOnce: "Permitido uma vez; o or\xE7amento ser\xE1 verificado novamente antes da pr\xF3xima etapa",
      resumedDowngrade: "Reduzido um n\xEDvel para a pr\xF3xima etapa; o AUTO restaura seu esfor\xE7o depois",
      paused: "Pausada; nenhuma requisi\xE7\xE3o ao modelo ser\xE1 enviada na pr\xF3xima etapa",
      close: "Fechar"
    },
    usage: {
      title: "Detalhes de uso da sess\xE3o",
      total: "Tokens oficiais da sess\xE3o",
      input: "Entrada acumulada",
      cacheHit: "Acerto no cache",
      billable: "Entrada fatur\xE1vel",
      output: "Sa\xEDda",
      compressed: "Economia por compress\xE3o",
      context: "Contexto atual"
    },
    usageHelp: "Totais oficiais da proje\xE7\xE3o da sess\xE3o, a mesma origem da barra inferior: tokens oficiais da sess\xE3o = entrada acumulada (sem cache + leitura do cache + escrita no cache) + sa\xEDda.",
    topbar: {
      day: "Or\xE7amento de hoje",
      session: "Or\xE7amento da sess\xE3o",
      task: "Or\xE7amento da tarefa"
    }
  },
  "live.peak": "Pico",
  "live.offpeak": "Fora de pico",
  "live.periodHelp": "A DeepSeek considera hor\xE1rio de pico pelo fuso de Pequim: 09:00\u201312:00 e 14:00\u201318:00 nos dias \xFAteis (= UTC 01:00\u201304:00 / 06:00\u201310:00); todo o restante \xE9 fora de pico.",
  "live.toggle": "Expandir ou recolher detalhes de uso",
  "detour.title": "Guarda de desvios",
  "detour.enable": "Ativar guarda de desvios",
  "detour.status.off": "Desligado",
  "detour.status.ok": "Normal",
  "detour.status.warn": "Aviso",
  "detour.status.gate": "Bloqueado",
  "detour.steps": "Etapas neste turno",
  "detour.idle": "Sem progresso",
  "detour.repeat": "A\xE7\xE3o repetida",
  "detour.turn": "Turno",
  "detour.limitSteps": "Limite de etapas",
  "detour.limitIdle": "Limite sem progresso",
  "detour.limitRepeat": "Limite de repeti\xE7\xE3o",
  "detour.warn": "Avisar",
  "detour.gate": "Bloquear",
  "detour.savedOk": "Salvo",
  "detour.reason.step_budget": "Or\xE7amento de etapas excedido",
  "detour.reason.no_progress": "Sem progresso",
  "detour.reason.repeated_action": "A\xE7\xE3o repetida",
  "detour.gate.title": "Desvio detectado",
  "detour.gate.steps": "Etapas neste turno",
  "detour.gate.pause": "Pausar tarefa",
  "detour.gate.once": "Continuar uma vez",
  overviewPage: {
    usageHelp: "{label} = entrada sem cache {input} + leitura do cache {cache} + sa\xEDda {output} = {total} (mesma base do uso oficial da sess\xE3o)",
    unknownDirectory: "Diret\xF3rio desconhecido",
    tip: {
      tokens: "{date}: {value}",
      call: "{date}: {value} chamadas"
    },
    sessionWithLabel: "Esta sess\xE3o \xB7 {label}",
    currentSessionFallback: "a sess\xE3o exibida nesta p\xE1gina",
    help: {
      sessionUsage: "Uso de tokens desta sess\xE3o ({name})",
      taskUsage: "Uso de tokens desta tarefa",
      todayUsage: "Uso de tokens de hoje",
      allTimeUsage: "Uso de tokens de todo o hist\xF3rico",
      cacheHitRate: "Leitura do cache \xF7 (leitura do cache + entrada sem cache); corresponde \xE0 porcentagem na faixa de status oficial.",
      calls: "N\xFAmero de requisi\xE7\xF5es no escopo atual ({range}).",
      input: "\u201CEntrada sem cache\u201D oficial: tokens realmente enviados sem acertar o cache.",
      cacheRead: "\u201CLeitura do cache\u201D oficial: entrada que acertou o cache (barata, mas ainda conta no uso de tokens).",
      output: "\u201CSa\xEDda\u201D oficial: tokens gerados pelo modelo.",
      cost: "Estimado pela tabela de pre\xE7os em Configura\xE7\xF5es, n\xE3o \xE9 uma fatura em tempo real; exibe \u201CPre\xE7o n\xE3o configurado\u201D quando nenhum pre\xE7o est\xE1 definido."
    },
    label: {
      allTime: "Todo o hist\xF3rico",
      cacheHitRate: "Taxa de acerto do cache",
      calls: "Chamadas ao modelo",
      input: "Entrada sem cache",
      cacheRead: "Leitura do cache",
      output: "Sa\xEDda",
      cost: "Custo estimado",
      dailyTokens: "Uso di\xE1rio de tokens",
      dailyCalls: "Chamadas di\xE1rias"
    },
    callSuffix: "{value} chamadas",
    callsSuffix: "{value} chamadas",
    panel: {
      auto: "Racioc\xEDnio AUTO",
      benefit: "Estimativa de economia",
      trend: "Uso di\xE1rio",
      models: "Participa\xE7\xE3o por modelo",
      projects: "Ranking de projetos",
      tasks: "Ranking de tarefas"
    },
    days: {
      "7": "7 dias",
      "30": "30 dias"
    },
    aria: {
      panel: "Pain\xE9is de vis\xE3o geral",
      days: "Dias",
      range: "Escopo"
    },
    trend: {
      collapse: "Recolher",
      expand: "Expandir"
    }
  },
  benefitPage: {
    scenario: {
      conservative: "Conservador (medido)",
      neutral: "Neutro (eventos medidos \xD7 reutiliza\xE7\xE3o medida)",
      optimistic: "Teto otimista (inclui estimativas por bytes)"
    },
    basis: {
      conservative: "Registro medido",
      neutral: "Proje\xE7\xE3o a partir de registros medidos",
      optimistic: "Proje\xE7\xE3o (mais suposi\xE7\xF5es)"
    },
    real: {
      title: "Desempenho medido atual",
      help: "Todos os valores v\xEAm de usage_records e tool_results deste plugin: consumido = entrada sem cache + leitura do cache + sa\xEDda.\n\u201CEconomia medida por compress\xE3o\u201D conta apenas compress\xF5es de resultados de ferramentas com estimativas oficiais de tokens antes e depois que realmente entraram em vigor (mode=on).",
      sessionConsumed: "Consumido nesta sess\xE3o",
      sessionConsumedHelp: "Consumo real desta sess\xE3o (incluindo subagentes): {consumed} tokens em {calls} requisi\xE7\xF5es.",
      realSaved: "Economia medida por compress\xE3o",
      compressionEvents: "{count} compress\xF5es efetivas",
      realSavedHelp: "Tokens economizados por eventos de compress\xE3o medidos nesta sess\xE3o em que tanto antes quanto depois havia estimativas oficiais de tokens.",
      input: "Entrada sem cache",
      inputHelp: "Tokens de entrada sem cache do uso real da API.",
      cacheRead: "Leitura do cache",
      cacheReadHelp: "Tokens de leitura do cache do uso real da API; estes s\xE3o cobrados, n\xE3o s\xE3o economia.",
      output: "Sa\xEDda do modelo",
      outputHelp: "Tokens de sa\xEDda do uso real da API.",
      corpusLine: "Corpus completo: {calls} requisi\xE7\xF5es / {consumed} tok consumidos; economia medida {saved} tok ({events} eventos);\nmais {bytesEvents} compress\xF5es legadas somente por bytes ({bytes} B), n\xE3o inclu\xEDdas no valor medido."
    },
    table: {
      scenario: "Cen\xE1rio",
      basis: "Base",
      savedPerM: "Economia por 1M consumido",
      ratio: "Taxa de economia",
      cost: "Custo estimado economizado"
    },
    money: "CNY {value}",
    perMillion: {
      title: "Economia estimada por 1M de tokens",
      help: "Com base em 1.000.000 de tokens consumidos, projeta a economia em tokens e custo em tr\xEAs cen\xE1rios (custo avaliado pelo pre\xE7o de leitura do cache de CNY 0,5 por milh\xE3o de tokens; \xE9 uma estimativa, n\xE3o uma fatura).",
      same: "Os tr\xEAs cen\xE1rios s\xE3o id\xEAnticos para esta amostra: o banco de dados cont\xE9m apenas eventos com estimativas oficiais de tokens antes e depois; n\xE3o h\xE1 compress\xF5es legadas somente por bytes dispon\xEDveis.",
      factor: "Fator de convers\xE3o: {ratio} token/byte medido (de {events} eventos de compress\xE3o medidos com estimativas oficiais)."
    },
    projects: {
      title: "Custo e economia projetados (cen\xE1rio neutro)",
      help: "O uso da linha de base prioriza amostras reais de projetos locais; projetos SaaS grandes n\xE3o t\xEAm amostra real e usam uma proje\xE7\xE3o por faixa. A economia \xE9 avaliada pelo pre\xE7o de leitura do cache de CNY 0,5 por milh\xE3o de tokens.",
      colScale: "Escala do projeto",
      colBefore: "Sem ControlX",
      colAfter: "Com ControlX",
      colNeutral: "Economia (neutra)",
      colOptimistic: "Economia (teto otimista)",
      basisReal: "Amostra medida",
      basisExtrapolated: "Proje\xE7\xE3o",
      typical: "(t\xEDpico {value})",
      costSub: "(CNY {value})",
      sources: "Fontes: ",
      sourceSeparator: "; "
    }
  },
  apiError: {
    INVALID_PARAM: "Par\xE2metro inv\xE1lido",
    PAYLOAD_TOO_LARGE: "Corpo da requisi\xE7\xE3o muito grande",
    INVALID_JSON: "O corpo da requisi\xE7\xE3o n\xE3o \xE9 JSON v\xE1lido",
    INVALID_BODY: "Corpo da requisi\xE7\xE3o inv\xE1lido",
    MISSING_PARAM: "Par\xE2metro obrigat\xF3rio ausente",
    CACHE_UNAVAILABLE: "Servi\xE7o de cache de ferramentas indispon\xEDvel",
    CONTEXT_UNAVAILABLE: "Servi\xE7o de an\xE1lise de contexto indispon\xEDvel",
    TASK_SERVICE_UNAVAILABLE: "Servi\xE7o de tarefas indispon\xEDvel",
    PROJECT_SERVICE_UNAVAILABLE: "Servi\xE7o de projetos indispon\xEDvel",
    INVALID_URL: "URL da requisi\xE7\xE3o inv\xE1lida",
    AUTO_UNAVAILABLE: "Servi\xE7o AUTO indispon\xEDvel",
    NOT_FOUND: "N\xE3o encontrado",
    BUDGET_UNAVAILABLE: "Servi\xE7o de or\xE7amento indispon\xEDvel",
    DETOUR_UNAVAILABLE: "Servi\xE7o de guarda de desvios indispon\xEDvel",
    METHOD_NOT_ALLOWED: "M\xE9todo n\xE3o permitido",
    INVALID_RANGE: "Intervalo inv\xE1lido",
    BUDGET_NO_LIMIT: "Nenhum limite de or\xE7amento definido",
    BUDGET_SAVE_FAILED: "Falha ao salvar as configura\xE7\xF5es de or\xE7amento",
    DETOUR_SAVE_FAILED: "Falha ao salvar as configura\xE7\xF5es da guarda de desvios",
    DOWNGRADE_UNAVAILABLE: "Redu\xE7\xE3o de n\xEDvel indispon\xEDvel",
    GATE_NOT_FOUND: "Esta barreira n\xE3o est\xE1 mais ativa",
    INVALID_ACTION: "A\xE7\xE3o n\xE3o suportada",
    INVALID_BUDGET: "Configura\xE7\xF5es de or\xE7amento inv\xE1lidas",
    INVALID_DETOUR: "Configura\xE7\xF5es da guarda de desvios inv\xE1lidas",
    RESOLVE_FAILED: "Falha ao resolver a barreira",
    RESUME_FAILED: "Falha ao retomar",
    RESUME_UNAVAILABLE: "Retomada indispon\xEDvel",
    FORBIDDEN: "Acesso negado",
    INTERNAL: "Erro interno do plugin",
    HTTP_ERROR: "Falha na requisi\xE7\xE3o (HTTP {status})",
    NETWORK: "Rede indispon\xEDvel \u2014 verifique se o servi\xE7o local est\xE1 em execu\xE7\xE3o",
    BAD_RESPONSE: "Resposta inv\xE1lida do servi\xE7o"
  }
};

// src/shared/i18n-core.ts
var DICTIONARIES = {
  zh: zh_default,
  en: en_default,
  ja: ja_default,
  es: es_default,
  fr: fr_default,
  de: de_default,
  ru: ru_default,
  pt: pt_default
};
function lookup(dict, key) {
  if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
  let current = dict;
  for (const part of key.split(".")) {
    if (typeof current !== "object" || current === null) return void 0;
    current = current[part];
  }
  return current;
}
function fill(text, vars) {
  if (!vars) return text;
  return text.replace(/\{([A-Za-z0-9_]+)\}/g, (whole, name) => {
    const value = vars[name];
    return value === void 0 ? whole : String(value);
  });
}
function createTranslate(bound, readActiveTag) {
  return (key, vars) => {
    if (bound) {
      try {
        const value = bound(key);
        if (typeof value === "string" && value.length > 0 && value !== key) return fill(value, vars);
      } catch {
      }
    }
    let tag = null;
    try {
      tag = readActiveTag ? readActiveTag() : null;
    } catch {
      tag = null;
    }
    const primary = DICTIONARIES[uiLanguageForTag(tag)];
    const local = lookup(primary, key);
    if (typeof local === "string") return fill(local, vars);
    const english = lookup(DICTIONARIES.en, key);
    if (typeof english === "string") return fill(english, vars);
    return key;
  };
}
function localizedApiErrorMessage(code, serverMessage, status, t) {
  if (code === "network") return t("error.network");
  const key = "apiError." + code;
  const mapped = t(key);
  if (mapped !== key) return mapped;
  if (code === "bad_response") return t("apiError.BAD_RESPONSE");
  if (code.startsWith("http_")) return t("apiError.HTTP_ERROR", { status: Number(code.slice(5)) || status || "?" });
  return serverMessage || t("error.generic");
}

// src/client/i18n.ts
var localeRevision = 0;
var localeListeners = /* @__PURE__ */ new Set();
function notifyLocaleChanged() {
  localeRevision += 1;
  for (const listener of [...localeListeners]) {
    try {
      listener();
    } catch {
    }
  }
}
function subscribeLocaleChanges(listener) {
  localeListeners.add(listener);
  return () => {
    localeListeners.delete(listener);
  };
}
function useLocaleRevision() {
  const [, bump] = (0, import_react.useState)(0);
  (0, import_react.useEffect)(() => subscribeLocaleChanges(() => bump((value) => value + 1)), []);
  return localeRevision;
}

// src/client/components.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var TranslateContext = (0, import_react2.createContext)(createTranslate(void 0));
function useT() {
  return (0, import_react2.useContext)(TranslateContext);
}
var openHelpCloser = null;
function Help({ text, label }) {
  const [open, setOpen] = (0, import_react2.useState)(false);
  const rootRef = (0, import_react2.useRef)(null);
  const closeRef = (0, import_react2.useRef)(() => void 0);
  closeRef.current = () => {
    setOpen(false);
    if (openHelpCloser === closeRef.current) openHelpCloser = null;
  };
  (0, import_react2.useEffect)(() => {
    return () => {
      if (openHelpCloser === closeRef.current) openHelpCloser = null;
    };
  }, []);
  (0, import_react2.useEffect)(() => {
    if (!open) return void 0;
    const onDocumentPointer = (event) => {
      const root = rootRef.current;
      if (root && event.target instanceof Node && root.contains(event.target)) return;
      closeRef.current();
    };
    document.addEventListener("click", onDocumentPointer);
    return () => document.removeEventListener("click", onDocumentPointer);
  }, [open]);
  const toggle = () => {
    if (open) {
      closeRef.current();
      return;
    }
    if (openHelpCloser) openHelpCloser();
    openHelpCloser = closeRef.current;
    setOpen(true);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "tm-help" + (open ? " is-open" : ""), ref: rootRef, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        type: "button",
        className: "tm-help-btn",
        "aria-label": label,
        "aria-expanded": open,
        onClick: (event) => {
          event.preventDefault();
          event.stopPropagation();
          toggle();
        },
        onKeyDown: (event) => {
          if (event.key === "Escape") closeRef.current();
        },
        children: "?"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "tm-help-tip", role: "tooltip", children: String(text).split("\n").map((line, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "tm-help-line", children: line }, index)) })
  ] });
}
function HelpLabel({ text, children }) {
  const t = useT();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "tm-card-label", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Help, { text, label: t("common.help") })
  ] });
}
function Card({
  label,
  value,
  hint,
  help,
  tone
}) {
  const valueClass = "tm-card-value" + (tone && tone !== "default" ? " tm-" + tone : "");
  const tooltip = [help, hint].filter((part) => part !== void 0 && part !== null && String(part).length > 0).join("\n");
  const body = help || hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HelpLabel, { text: tooltip, children: label }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "tm-card-label", children: label });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "tm-card", children: [
    body,
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: valueClass, children: value })
  ] });
}
function Section({
  title,
  help,
  actions,
  sub,
  children
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "tm-section", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "tm-section-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "tm-section-title", children: help ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HelpLabel, { text: help, children: title }) : title }),
      sub ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "tm-section-sub", children: sub }) : null,
      actions ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "tm-row-end", children: actions }) : null
    ] }),
    children
  ] });
}
function Button({
  children,
  onClick,
  variant,
  size,
  disabled,
  title,
  type
}) {
  const classes = ["tm-btn"];
  if (variant === "primary") classes.push("tm-btn-primary");
  if (variant === "danger") classes.push("tm-btn-danger");
  if (size === "sm") classes.push("tm-btn-sm");
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "button",
    {
      type: type ?? "button",
      className: classes.join(" "),
      onClick,
      disabled,
      title,
      children
    }
  );
}
function Chips({
  value,
  options,
  onChange,
  ariaLabel
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "tm-chips", role: "group", "aria-label": ariaLabel, children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "button",
    {
      type: "button",
      className: "tm-chip",
      "aria-pressed": option.value === value,
      onClick: () => onChange(option.value),
      children: option.label
    },
    option.value
  )) });
}
function Select({
  value,
  options,
  onChange,
  ariaLabel,
  className
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "select",
    {
      className: "tm-select" + (className ? " " + className : ""),
      "aria-label": ariaLabel,
      value,
      onChange: (event) => onChange(event.target.value),
      children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: option.value, children: option.label }, option.value))
    }
  );
}
function Input({
  value,
  onChange,
  ariaLabel,
  type,
  className,
  placeholder,
  min,
  step,
  disabled
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "input",
    {
      className: "tm-input" + (className ? " " + className : ""),
      "aria-label": ariaLabel,
      type: type ?? "text",
      value,
      placeholder,
      min,
      step,
      disabled,
      onChange: (event) => onChange(event.target.value)
    }
  );
}
function Switch({
  checked,
  onChange,
  label,
  disabled
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "tm-switch", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "input",
      {
        type: "checkbox",
        checked,
        disabled,
        "aria-label": label,
        onChange: (event) => onChange(event.target.checked)
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "tm-switch-track", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "tm-switch-thumb" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })
  ] });
}
function Pill({
  children,
  tone
}) {
  const classes = ["tm-pill"];
  if (tone && tone !== "default") classes.push("tm-pill-" + tone);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: classes.join(" "), children });
}
function Loading() {
  const t = useT();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "tm-loading", role: "status", children: t("common.loading") });
}
function ErrorBox({
  message,
  onRetry
}) {
  const t = useT();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "tm-error", role: "alert", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: message }),
    onRetry ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "tm-row-end", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, { size: "sm", onClick: onRetry, children: t("common.retry") }) }) : null
  ] });
}
function Empty({ text, action }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "tm-empty", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: text }),
    action
  ] });
}
function Pager({
  page,
  pageCount,
  total,
  onPage
}) {
  const t = useT();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "tm-pager", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, { size: "sm", onClick: () => onPage(page - 1), disabled: page <= 1, children: t("common.prev") }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
      page,
      "/",
      pageCount,
      " \xB7 ",
      total,
      " ",
      t("common.rows")
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, { size: "sm", onClick: () => onPage(page + 1), disabled: page >= pageCount, children: t("common.next") })
  ] });
}
function Footer() {
  const t = useT();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { className: "tm-footer", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "tm-footer-brand", children: t("footer.poweredBy") }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "tm-footer-brand", children: t("footer.copyright") })
  ] });
}
var CHART_W = 640;
function niceMax(max) {
  if (!Number.isFinite(max) || max <= 0) return 1;
  const magnitude = Math.pow(10, Math.floor(Math.log10(max)));
  const normalized = max / magnitude;
  const step = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10;
  return step * magnitude;
}
function BarChart({
  points,
  height = 130,
  format
}) {
  const t = useT();
  if (points.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "tm-chart-empty", children: t("chart.empty") });
  const padding = { top: 10, right: 8, bottom: 20, left: 40 };
  const innerW = CHART_W - padding.left - padding.right;
  const innerH = height - padding.top - padding.bottom;
  const max = niceMax(Math.max(...points.map((point) => point.value), 1));
  const slot = innerW / points.length;
  const barW = Math.max(2, Math.min(26, slot * 0.55));
  const labelEvery = Math.max(1, Math.ceil(points.length / 7));
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { className: "tm-chart", viewBox: "0 0 " + CHART_W + " " + height, role: "img", "aria-label": t("chart.calls"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", { className: "tm-grid", x1: padding.left, y1: padding.top + innerH, x2: padding.left + innerW, y2: padding.top + innerH }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", { className: "tm-axis", x: padding.left - 5, y: padding.top + 4, textAnchor: "end", children: format(max) }),
    points.map((point, index) => {
      const barH = max > 0 ? point.value / max * innerH : 0;
      const x = padding.left + slot * index + (slot - barW) / 2;
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "rect",
          {
            className: "tm-bar",
            x,
            y: padding.top + innerH - barH,
            width: barW,
            height: Math.max(barH, 0.6),
            rx: 2,
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: point.tip ?? point.label + ": " + format(point.value) })
          }
        ),
        index % labelEvery === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", { className: "tm-axis", x: x + barW / 2, y: height - 6, textAnchor: "middle", children: point.label }) : null
      ] }, point.label + String(index));
    })
  ] });
}
var DONUT_RADIUS = 42;
var DONUT_STROKE = 13;
var DONUT_CIRC = 2 * Math.PI * DONUT_RADIUS;
function Donut({
  items,
  size = 132,
  format
}) {
  const t = useT();
  const total = items.reduce((sum, item) => sum + (Number.isFinite(item.value) ? item.value : 0), 0);
  if (items.length === 0 || total <= 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "tm-chart-empty", children: t("chart.empty") });
  let offset = 0;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "tm-donut", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "tm-donut-chart", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { className: "tm-chart", viewBox: "0 0 110 110", width: size, height: size, role: "img", "aria-label": t("chart.share"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { className: "tm-donut-track", cx: "55", cy: "55", r: DONUT_RADIUS, fill: "none", strokeWidth: DONUT_STROKE }),
      items.map((item, index) => {
        const ratio = item.value / total;
        const length = Math.max(0, ratio * DONUT_CIRC - 1.5);
        const dash = length.toFixed(2) + " " + (DONUT_CIRC - length).toFixed(2);
        const rotation = offset / total * 360 - 90;
        offset += item.value;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "circle",
          {
            className: "tm-donut-seg tm-fill-" + String(index % 5 + 1),
            cx: "55",
            cy: "55",
            r: DONUT_RADIUS,
            fill: "none",
            strokeWidth: DONUT_STROKE,
            strokeDasharray: dash,
            transform: "rotate(" + rotation.toFixed(2) + " 55 55)",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: item.label + ": " + format(item.value) + " (" + (ratio * 100).toFixed(1) + "%)" })
          },
          item.label + String(index)
        );
      })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "tm-legend", children: items.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "tm-legend-item", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "tm-legend-dot tm-dot-" + String(index % 5 + 1), "aria-hidden": "true" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "tm-legend-name", title: item.label, children: item.label }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "tm-legend-value", children: format(item.value) })
    ] }, item.label + String(index))) })
  ] });
}
function Modal({
  title,
  help,
  onClose,
  children,
  footer
}) {
  const t = useT();
  (0, import_react2.useEffect)(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "tm-modal-backdrop", role: "presentation", onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "div",
    {
      className: "tm-modal",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": title,
      onClick: (event) => event.stopPropagation(),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "tm-modal-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "tm-section-title", children: [
            title,
            help ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Help, { text: help, label: t("common.help") }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "tm-row-end", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, { size: "sm", onClick: onClose, children: t("common.cancel") }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "tm-modal-body", children }),
        footer ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "tm-modal-foot", children: footer }) : null
      ]
    }
  ) });
}
function Textarea({
  value,
  onChange,
  ariaLabel,
  rows,
  placeholder,
  className
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "textarea",
    {
      className: "tm-textarea" + (className ? " " + className : ""),
      "aria-label": ariaLabel,
      rows: rows ?? 3,
      value,
      placeholder,
      onChange: (event) => onChange(event.target.value)
    }
  );
}

// src/client/cache.tsx
var import_react5 = require("react");

// src/client/format.ts
var DASH = "\u2014";
function formatTokens(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) return DASH;
  const scaled = (next) => next >= 100 ? String(Math.round(next)) : String(Math.round(next * 10) / 10);
  if (value < 1e3) return String(value);
  if (value < 1e6) return scaled(value / 1e3) + "K";
  if (value < 1e9) return scaled(value / 1e6) + "M";
  return scaled(value / 1e9) + "B";
}
function formatMoney(amount, currency) {
  const unit = currency ? " " + currency : "";
  if (typeof amount !== "string" || amount.length === 0) return DASH;
  const value = Number(amount);
  if (!Number.isFinite(value)) return DASH;
  if (value === 0) return "0.00" + unit;
  if (Math.abs(value) < 0.01) return value.toFixed(4) + unit;
  return value.toFixed(2) + unit;
}
function formatExact(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) return DASH;
  return String(Math.round(value));
}
function formatCost(value, noPriceText) {
  if (typeof value !== "number" || !Number.isFinite(value)) return noPriceText;
  if (value === 0) return "0";
  if (Math.abs(value) < 1e-4) return value.toFixed(6);
  if (Math.abs(value) < 1) return value.toFixed(4);
  return value.toFixed(2);
}
function formatRate(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) return DASH;
  const percent = value <= 1 ? value * 100 : value;
  return percent.toFixed(1) + "%";
}
function formatPercentile(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) return DASH;
  return value.toFixed(0);
}
function formatDuration(ms) {
  if (typeof ms !== "number" || !Number.isFinite(ms) || ms < 0) return DASH;
  if (ms < 1e3) return Math.round(ms) + "ms";
  if (ms < 6e4) return (ms / 1e3).toFixed(1) + "s";
  const minutes = Math.floor(ms / 6e4);
  const seconds = Math.round(ms % 6e4 / 1e3);
  return String(minutes) + "m" + String(seconds).padStart(2, "0") + "s";
}
function pad2(value) {
  return String(value).padStart(2, "0");
}
function formatDateTime(ts) {
  if (typeof ts !== "number" || !Number.isFinite(ts) || ts <= 0) return DASH;
  const date = new Date(ts);
  return String(date.getFullYear()) + "-" + pad2(date.getMonth() + 1) + "-" + pad2(date.getDate()) + " " + pad2(date.getHours()) + ":" + pad2(date.getMinutes()) + ":" + pad2(date.getSeconds());
}
function startOfToday(now = Date.now()) {
  const date = new Date(now);
  date.setHours(0, 0, 0, 0);
  return date.getTime();
}
function daysAgo(days, now = Date.now()) {
  return now - days * 24 * 60 * 60 * 1e3;
}
function truncate(text, limit) {
  if (!text) return "";
  const value = text.replace(/\s+/g, " ").trim();
  return value.length <= limit ? value : value.slice(0, Math.max(0, limit - 1)) + "\u2026";
}
function modelLabel(provider, model, unknownLabel) {
  if (model && provider) return provider + " / " + model;
  return model ?? provider ?? unknownLabel;
}
function taskLabel(taskName, taskId, untitledLabel) {
  if (taskName && taskName.trim().length > 0) return taskName;
  if (taskId) return "#" + taskId;
  return untitledLabel;
}
function taskTypeLabel(taskType, t) {
  if (!taskType) return t("common.unknown");
  return t("type." + taskType);
}
function withCount(t, key, count) {
  return t(key).split("{n}").join(String(count));
}
function formatBytes(value) {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) return DASH;
  if (value < 1024) return String(Math.round(value)) + " B";
  const units = ["KB", "MB", "GB", "TB"];
  let size = value / 1024;
  let index = 0;
  while (size >= 1024 && index < units.length - 1) {
    size /= 1024;
    index += 1;
  }
  return size.toFixed(size >= 100 ? 0 : 1) + " " + units[index];
}
function formatRatio(ratio) {
  if (typeof ratio !== "number" || !Number.isFinite(ratio)) return DASH;
  return (ratio * 100).toFixed(1) + "%";
}
function downloadText(filename, contentType, content) {
  const blob = new Blob([content], { type: contentType || "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = "noopener";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2e3);
}
function formatShortDateTime(ts) {
  if (typeof ts !== "number" || !Number.isFinite(ts) || ts <= 0) return DASH;
  const date = new Date(ts);
  return pad2(date.getMonth() + 1) + "-" + pad2(date.getDate()) + " " + pad2(date.getHours()) + ":" + pad2(date.getMinutes());
}

// src/client/use-api.ts
var import_react3 = require("react");
function errorText(error, t) {
  if (error instanceof ApiError) {
    return localizedApiErrorMessage(error.code, error.message, error.status, t);
  }
  if (error instanceof Error && error.message) return error.message;
  return t("error.generic");
}
function useResource(load, deps, t) {
  const [status, setStatus] = (0, import_react3.useState)("loading");
  const [data, setData] = (0, import_react3.useState)(null);
  const [error, setError] = (0, import_react3.useState)(null);
  const [nonce, setNonce] = (0, import_react3.useState)(0);
  const loadRef = (0, import_react3.useRef)(load);
  loadRef.current = load;
  const tRef = (0, import_react3.useRef)(t);
  tRef.current = t;
  const key = deps.map((dep) => dep === null || dep === void 0 ? "" : String(dep)).join("|");
  (0, import_react3.useEffect)(() => {
    const controller = new AbortController();
    let alive = true;
    setStatus("loading");
    setError(null);
    loadRef.current(controller.signal).then(
      (value) => {
        if (!alive) return;
        setData(value);
        setStatus("ready");
      },
      (reason) => {
        if (!alive) return;
        if (reason?.name === "AbortError") return;
        setError(errorText(reason, tRef.current));
        setStatus("error");
      }
    );
    return () => {
      alive = false;
      controller.abort();
    };
  }, [key, nonce]);
  const reload = (0, import_react3.useCallback)(() => setNonce((value) => value + 1), []);
  return { status, data, error, reload };
}
function useMutation(t) {
  const [pending, setPending] = (0, import_react3.useState)(false);
  const [error, setError] = (0, import_react3.useState)(null);
  const tRef = (0, import_react3.useRef)(t);
  tRef.current = t;
  const run = (0, import_react3.useCallback)(async (task) => {
    setPending(true);
    setError(null);
    try {
      await task();
      return true;
    } catch (reason) {
      setError(errorText(reason, tRef.current));
      return false;
    } finally {
      setPending(false);
    }
  }, []);
  const reset = (0, import_react3.useCallback)(() => setError(null), []);
  return { pending, error, reset, run };
}

// src/client/viewer.tsx
var import_react4 = require("react");
var import_jsx_runtime2 = require("react/jsx-runtime");
var PAGE_BYTES = 8192;
function BlobViewer({
  api,
  entry,
  onClose
}) {
  const t = useT();
  const [offset, setOffset] = (0, import_react4.useState)(0);
  const readable = entry.recoverable && entry.blobId !== null;
  const resource = useResource(
    (signal) => readable && entry.blobId ? api.cacheRead(
      { blobId: entry.blobId, sessionId: entry.sessionId, offset, limit: PAGE_BYTES },
      signal
    ) : Promise.resolve(null),
    [entry.blobId, entry.sessionId, offset, readable],
    t
  );
  (0, import_react4.useEffect)(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);
  const data = resource.data;
  const content = data?.content ?? "";
  const startByte = data?.offset ?? offset;
  const byteLength = content.length > 0 ? new TextEncoder().encode(content).length : 0;
  const endByte = startByte + byteLength;
  const totalBytes = data?.totalBytes ?? entry.originalSize;
  const nextOffset = data?.nextOffset ?? null;
  const summary = entry.summary ?? (content ? truncate(content, 180) : t("cache.viewer.summaryEmpty"));
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "tm-drawer-backdrop", role: "presentation", onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "aside",
    {
      className: "tm-drawer",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": t("cache.viewer.title"),
      onClick: (event) => event.stopPropagation(),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("header", { className: "tm-drawer-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "tm-section-title", children: [
            t("cache.viewer.title"),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Help, { text: t("cache.help.viewer"), label: t("common.help") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "tm-row-end", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Button, { size: "sm", onClick: onClose, children: t("cache.viewer.close") }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "tm-drawer-body", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("dl", { className: "tm-kv", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: t("cache.viewer.blobId") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { className: "tm-mono", children: entry.blobId ?? "\u2014" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: t("cache.viewer.hash") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { className: "tm-mono", children: entry.hash ?? "\u2014" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: t("cache.viewer.size") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("dd", { children: [
              formatBytes(entry.originalSize),
              entry.compressedSize !== null ? " \u2192 " + formatBytes(entry.compressedSize) : ""
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: t("cache.viewer.type") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("dd", { children: [
              entry.compressionType ?? "\u2014",
              entry.contentType ? " \xB7 " + entry.contentType : ""
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: t("cache.viewer.tool") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: entry.toolName }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: t("cache.viewer.session") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { className: "tm-mono", children: entry.sessionId ?? "\u2014" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: t("cache.viewer.time") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: formatDateTime(entry.createdAt) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dt", { children: t("cache.viewer.summary") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("dd", { children: summary })
          ] }),
          !readable ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Empty, { text: t("cache.viewer.notRecoverable") }) : null,
          readable && resource.status === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Loading, {}) : null,
          readable && resource.status === "error" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ErrorBox, { message: resource.error ?? t("error.generic"), onRetry: resource.reload }) : null,
          readable && resource.status === "ready" ? content.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("pre", { className: "tm-viewer-pre", children: content }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Empty, { text: t("cache.viewer.emptyContent") }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("footer", { className: "tm-drawer-foot", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
            t("cache.viewer.range"),
            " ",
            String(startByte),
            " \u2013 ",
            String(endByte)
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
            t("cache.viewer.total"),
            " ",
            formatBytes(totalBytes)
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "tm-row-end", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              Button,
              {
                size: "sm",
                onClick: () => setOffset(Math.max(0, startByte - PAGE_BYTES)),
                disabled: !readable || startByte <= 0,
                children: t("cache.viewer.prev")
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              Button,
              {
                size: "sm",
                onClick: () => {
                  if (nextOffset !== null) setOffset(nextOffset);
                },
                disabled: !readable || nextOffset === null,
                children: t("cache.viewer.next")
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}

// src/client/cache.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
var PAGE_SIZE = 50;
var MODES = ["off", "observe", "on"];
function modeLabel(mode, t) {
  return MODES.indexOf(mode) >= 0 ? t("cache.mode." + mode) : mode;
}
function CachePage({ api, refreshTick }) {
  const t = useT();
  const [tool, setTool] = (0, import_react5.useState)("");
  const [recoverable, setRecoverable] = (0, import_react5.useState)("");
  const [page, setPage] = (0, import_react5.useState)(1);
  const [selected, setSelected] = (0, import_react5.useState)(null);
  const statsResource = useResource((signal) => api.cacheStats(signal), [refreshTick], t);
  const listResource = useResource(
    (signal) => api.cacheList(
      {
        limit: PAGE_SIZE,
        offset: (page - 1) * PAGE_SIZE,
        tool: tool.trim() || void 0,
        recoverable: recoverable === "" ? void 0 : recoverable === "true"
      },
      signal
    ),
    [tool, recoverable, page, refreshTick],
    t
  );
  const stats = statsResource.data;
  const rows = listResource.data?.rows ?? [];
  const total = listResource.data?.total ?? 0;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const ratio = stats && stats.totalOriginalBytes > 0 ? stats.savedBytes / stats.totalOriginalBytes : null;
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "tm-stack", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "tm-cards tm-cards-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Card, { label: t("cache.cards.entries"), value: String(stats?.blobs ?? 0), help: t("cache.help.entries") }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        Card,
        {
          label: t("cache.cards.original"),
          value: formatBytes(stats?.totalOriginalBytes ?? 0),
          help: t("cache.help.original")
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        Card,
        {
          label: t("cache.cards.compressed"),
          value: formatBytes(stats?.totalCompressedBytes ?? 0),
          help: t("cache.help.compressed")
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        Card,
        {
          label: t("cache.cards.saved"),
          value: formatBytes(stats?.savedBytes ?? 0),
          hint: formatRatio(ratio),
          tone: ratio !== null && ratio > 0 ? "ok" : "default",
          help: t("cache.help.saved")
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "tm-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "tm-label", children: t("cache.filter.tool") }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        Input,
        {
          ariaLabel: t("cache.filter.tool"),
          className: "tm-input-mid",
          placeholder: t("cache.filter.toolPlaceholder"),
          value: tool,
          onChange: (value) => {
            setTool(value);
            setPage(1);
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "tm-label", children: t("cache.filter.recoverable") }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        Chips,
        {
          value: recoverable,
          ariaLabel: t("cache.filter.recoverable"),
          options: [
            { value: "", label: t("cache.filter.all") },
            { value: "true", label: t("cache.filter.recoverableOnly") },
            { value: "false", label: t("cache.filter.notRecoverable") }
          ],
          onChange: (value) => {
            setRecoverable(value);
            setPage(1);
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "tm-label", children: [
        t("cache.dedupe"),
        " ",
        String(stats?.dedupeCount ?? 0)
      ] }),
      stats && stats.missingBlobs > 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(Pill, { tone: "warn", children: [
        t("cache.missingWarn"),
        " ",
        String(stats.missingBlobs)
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "tm-row-end", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Help, { text: t("cache.help.table"), label: t("common.help") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Pager, { page, pageCount, total, onPage: setPage })
      ] })
    ] }),
    statsResource.status === "error" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ErrorBox, { message: statsResource.error ?? t("error.generic"), onRetry: statsResource.reload }) : null,
    listResource.status === "loading" && listResource.data === null ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Loading, {}) : null,
    listResource.status === "error" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ErrorBox, { message: listResource.error ?? t("error.generic"), onRetry: listResource.reload }) : null,
    listResource.status === "ready" && total === 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Empty, { text: t("cache.empty") }) : null,
    total > 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "tm-tablewrap", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("table", { className: "tm-table", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("th", { children: t("cache.table.tool") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("th", { className: "tm-num", children: t("cache.table.original") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("th", { className: "tm-num", children: t("cache.table.compressed") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("th", { children: t("cache.table.compression") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("th", { children: t("cache.table.mode") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("th", { children: t("cache.table.session") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("th", { children: t("cache.table.time") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("th", { children: t("cache.table.recoverable") })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("tbody", { children: rows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
        "tr",
        {
          className: "tm-clickable",
          title: t("cache.openViewer"),
          onClick: () => setSelected(row),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { children: row.toolName }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "tm-num", children: formatBytes(row.originalSize) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "tm-num", children: row.compressedSize === null ? "\u2014" : formatBytes(row.compressedSize) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { children: row.compressionType ?? "\u2014" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { children: modeLabel(row.mode, t) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "tm-mono", title: row.sessionId ?? "", children: row.sessionId ?? "\u2014" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { children: formatDateTime(row.createdAt) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { children: row.recoverable ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Pill, { tone: "ok", children: t("cache.recoverable.yes") }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Pill, { children: t("cache.recoverable.no") }) })
          ]
        },
        String(row.id) + ":" + String(index)
      )) })
    ] }) }) : null,
    selected ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(BlobViewer, { api, entry: selected, onClose: () => setSelected(null) }) : null
  ] });
}

// src/client/context.tsx
var import_react6 = require("react");
var import_jsx_runtime4 = require("react/jsx-runtime");
var ROLE_ORDER = ["system", "developer", "user", "assistant", "tool"];
var KIND_ORDER = ["tool-result", "file-content"];
var MAX_CANDIDATES = 20;
function roleLabel(role, t) {
  return ROLE_ORDER.indexOf(role) >= 0 ? t("context.role." + role) : truncate(role, 24);
}
function kindLabel(kind, t) {
  return KIND_ORDER.indexOf(kind) >= 0 ? t("context.kind." + kind) : truncate(kind, 24);
}
function riskLabel(verdict, t) {
  if (!verdict) return t("context.risk.unknown");
  return verdict === "safe" || verdict === "risky" || verdict === "unknown" ? t("context.risk." + verdict) : truncate(verdict, 16);
}
function modeLabel2(mode, t) {
  return mode === "off" || mode === "dry-run" ? t("context.mode." + mode) : truncate(mode, 16);
}
function riskTone(verdict) {
  if (verdict === "safe") return "ok";
  if (verdict === "risky") return "high";
  return "default";
}
function isProtectedSource(source) {
  if (CONTEXT_PROTECTED_SOURCES.indexOf(source) >= 0) return true;
  return source.toLowerCase().indexOf("mnemon") >= 0;
}
function ContextPage({ api, refreshTick }) {
  const t = useT();
  const [sessionId, setSessionId] = (0, import_react6.useState)("");
  const [tick, setTick] = (0, import_react6.useState)(0);
  const [historyVersion, setHistoryVersion] = (0, import_react6.useState)(0);
  const [expanded, setExpanded] = (0, import_react6.useState)([]);
  const [recordNote, setRecordNote] = (0, import_react6.useState)(null);
  const mutation = useMutation(t);
  const sessionsResource = useResource((signal) => api.sessions(50, signal), [refreshTick], t);
  const analysisResource = useResource(
    (signal) => api.contextAnalyze({ sessionId: sessionId || void 0 }, signal),
    [sessionId, refreshTick, tick],
    t
  );
  const historyResource = useResource(
    (signal) => api.optimizationsList({ sessionId: sessionId || void 0, limit: 20 }, signal),
    [sessionId, refreshTick, historyVersion],
    t
  );
  const analysis = analysisResource.data;
  const history = historyResource.data;
  const sessionOptions = [
    { value: "", label: t("context.sessionDefault") }
  ].concat(
    (sessionsResource.data ?? []).filter((row) => !row.isSubagent).slice().sort((left, right) => right.lastSeenAt - left.lastSeenAt).map((row) => ({
      value: row.sessionId,
      label: truncate(row.sessionId, 18) + " \xB7 " + formatDateTime(row.lastSeenAt)
    }))
  );
  const toggleCandidate = (key) => {
    setExpanded(
      (current) => current.indexOf(key) >= 0 ? current.filter((item) => item !== key) : current.concat([key])
    );
  };
  const recordDryRun = () => {
    setRecordNote(null);
    void mutation.run(async () => {
      const result = await api.contextOptimize({ sessionId: sessionId || void 0 });
      setRecordNote(withCount(t, "context.recordedNote", result.recorded));
      setHistoryVersion((value) => value + 1);
      setTick((value) => value + 1);
    });
  };
  const candidates = analysis ? analysis.candidates.slice(0, MAX_CANDIDATES) : [];
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "tm-stack", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "tm-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "tm-label", children: t("context.sessionLabel") }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        Select,
        {
          value: sessionId,
          ariaLabel: t("context.sessionLabel"),
          className: "tm-select-fix",
          options: sessionOptions,
          onChange: (value) => setSessionId(value)
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Button, { onClick: () => setTick((value) => value + 1), children: t("context.refreshAnalysis") }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Help, { text: t("context.help.page"), label: t("common.help") }),
      analysis ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Pill, { tone: analysis.mode === "off" ? "default" : "info", children: modeLabel2(analysis.mode, t) }),
        analysis.readOnly ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Pill, { tone: "ok", children: t("context.readOnly") }) : null
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "tm-row-end tm-note", children: mutation.error ?? recordNote ?? "" })
    ] }),
    analysisResource.status === "loading" && analysis === null ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Loading, {}) : null,
    analysisResource.status === "error" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(ErrorBox, { message: analysisResource.error ?? t("error.generic"), onRetry: analysisResource.reload }) : null,
    analysis && !analysis.found ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Empty, { text: t("context.emptySession") }) : null,
    analysis && analysis.found ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "tm-cards tm-cards-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Card, { label: t("context.cards.nodes"), value: formatExact(analysis.surface.nodes), help: t("context.help.nodes") }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          Card,
          {
            label: t("context.cards.tokens"),
            value: formatTokens(analysis.surface.tokens),
            hint: formatExact(analysis.surface.tokens),
            help: t("context.help.tokens")
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          Card,
          {
            label: t("context.cards.candidates"),
            value: formatExact(analysis.totals.candidateCount),
            hint: analysis.totals.riskyCount > 0 ? t("context.cards.riskyHint") + " " + String(analysis.totals.riskyCount) : void 0,
            tone: analysis.totals.riskyCount > 0 ? "warn" : "default",
            help: t("context.help.candidates")
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          Card,
          {
            label: t("context.cards.savings"),
            value: formatTokens(analysis.totals.potentialSavingsTokens),
            hint: formatExact(analysis.totals.potentialSavingsTokens),
            help: t("context.help.savings")
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "tm-cols", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(Section, { title: t("context.section.composition"), help: t("context.help.composition"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "tm-label", children: t("context.roleBar") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(RoleBar, { metrics: analysis.surface.byRole }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "tm-label", children: t("context.sources") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(SourceList, { metrics: analysis.surface.bySource })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          Section,
          {
            title: t("context.section.candidates"),
            help: t("context.help.candidateTable"),
            actions: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "tm-row", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "tm-note", children: [
                t("context.totalRows"),
                " ",
                formatExact(analysis.totals.candidateCount)
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                Button,
                {
                  variant: "primary",
                  size: "sm",
                  onClick: recordDryRun,
                  disabled: mutation.pending || analysis.candidates.length === 0,
                  children: t("context.recordDryRun")
                }
              )
            ] }),
            children: candidates.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Empty, { text: t("context.emptyCandidates") }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "tm-tablewrap", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("table", { className: "tm-table", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("tr", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { children: t("context.table.kind") }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { children: t("context.table.subject") }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { className: "tm-num", children: t("context.table.occurrences") }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { className: "tm-num", children: t("context.table.removable") }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { children: t("context.table.risk") }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { children: t("context.table.advice") })
              ] }) }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("tbody", { children: candidates.map((candidate, index) => {
                const key = candidate.contentHash ?? String(index);
                const open = expanded.indexOf(key) >= 0;
                return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                  CandidateRow,
                  {
                    candidate,
                    open,
                    onToggle: () => toggleCandidate(key),
                    t
                  },
                  key
                );
              }) })
            ] }) })
          }
        )
      ] })
    ] }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(Section, { title: t("context.section.history"), help: t("context.help.history"), children: [
      historyResource.status === "loading" && history === null ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Loading, {}) : null,
      historyResource.status === "error" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(ErrorBox, { message: historyResource.error ?? t("error.generic"), onRetry: historyResource.reload }) : null,
      history && history.rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Empty, { text: t("context.emptyHistory") }) : null,
      history && history.rows.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "tm-tablewrap", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("table", { className: "tm-table", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { children: t("context.history.time") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { children: t("context.history.type") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { className: "tm-num", children: t("context.history.original") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { className: "tm-num", children: t("context.history.optimized") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { className: "tm-num", children: t("context.history.savings") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { children: t("context.history.cacheImpact") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { children: t("context.history.status") })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("tbody", { children: history.rows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { children: formatDateTime(row.createdAt) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { children: row.optimizationType }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { className: "tm-num", children: formatTokens(row.originalTokensEstimated) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { className: "tm-num", children: formatTokens(row.optimizedTokensEstimated) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { className: "tm-num", children: formatTokens(row.estimatedSavings) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { children: row.cacheImpact ?? "\u2014" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("td", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Pill, { children: row.status }),
            row.verified ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "tm-dim", children: [
              " \xB7 ",
              t("context.verified")
            ] }) : null
          ] })
        ] }, String(row.id) + ":" + String(index))) })
      ] }) }) : null
    ] })
  ] });
}
function CandidateRow({
  candidate,
  open,
  onToggle,
  t
}) {
  const risk = candidate.cacheRisk;
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("tr", { className: "tm-clickable", onClick: onToggle, children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { children: kindLabel(candidate.kind, t) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { title: candidate.subject, children: truncate(candidate.subject, 48) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { className: "tm-num", children: formatExact(candidate.occurrences.length) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { className: "tm-num", children: formatTokens(candidate.removableTokens) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("td", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { title: risk.reason, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Pill, { tone: riskTone(risk.verdict), children: riskLabel(risk.verdict, t) }) }),
        risk.reason ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "tm-dim", title: risk.reason, children: [
          " \xB7 ",
          truncate(risk.reason, 22)
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { children: candidate.recommend ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Pill, { tone: "ok", children: t("context.advice.recommend") }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "tm-dim", children: t("context.advice.avoid") }) })
    ] }),
    open ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { colSpan: 6, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "tm-occ", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "tm-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "tm-label", children: t("context.occ.title") }),
        risk.verdict ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "tm-note", children: [
          t("context.occ.riskLine"),
          " ",
          risk.reason || "\u2014"
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("table", { className: "tm-table tm-table-plain", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { className: "tm-num", children: t("context.occ.seq") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { className: "tm-num", children: t("context.occ.turn") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { className: "tm-num", children: t("context.occ.step") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { children: t("context.occ.role") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { children: t("context.occ.source") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { className: "tm-num", children: t("context.occ.tokens") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { className: "tm-num", children: t("context.occ.bytes") })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("tbody", { children: candidate.occurrences.map((occ, index) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { className: "tm-num", children: formatExact(occ.seq) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { className: "tm-num", children: occ.turn === null ? "\u2014" : formatExact(occ.turn) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { className: "tm-num", children: occ.step === null ? "\u2014" : formatExact(occ.step) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { children: roleLabel(occ.role, t) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { children: occ.source }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { className: "tm-num", children: formatTokens(occ.tokens) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { className: "tm-num", children: formatExact(occ.bytes) })
        ] }, String(occ.seq) + ":" + String(index))) })
      ] }),
      candidate.note ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "tm-note", children: candidate.note }) : null,
      risk.extraCost !== null || risk.savingCost !== null ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "tm-note", children: [
        t("context.occ.costLine"),
        " ",
        formatCost(risk.savingCost, t("common.noPrice")),
        " /",
        " ",
        formatCost(risk.extraCost, t("common.noPrice"))
      ] }) : null
    ] }) }) }) : null
  ] });
}
function RoleBar({ metrics }) {
  const t = useT();
  const total = metrics.reduce((sum, item) => sum + item.value, 0);
  if (total <= 0) return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Empty, { text: t("context.emptyComposition") });
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "tm-stack", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "tm-stackbar", children: metrics.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      "span",
      {
        className: "tm-stackbar-seg tm-dot-" + String(index % 5 + 1),
        style: { width: item.value / total * 100 + "%" },
        title: roleLabel(item.key, t) + ": " + formatExact(item.value)
      },
      item.key
    )) }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("ul", { className: "tm-legend", children: metrics.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("li", { className: "tm-legend-item", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "tm-legend-dot tm-dot-" + String(index % 5 + 1), "aria-hidden": "true" }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "tm-legend-name", children: roleLabel(item.key, t) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "tm-legend-value", children: [
        formatTokens(item.value),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "tm-dim", children: [
          " \xB7 ",
          (item.value / total * 100).toFixed(1),
          "%"
        ] })
      ] })
    ] }, item.key)) })
  ] });
}
function SourceList({ metrics }) {
  const t = useT();
  if (metrics.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Empty, { text: t("context.emptyComposition") });
  const total = metrics.reduce((sum, item) => sum + item.value, 0);
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("ul", { className: "tm-source-list", children: metrics.map((item) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("li", { className: "tm-source-item", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "tm-source-name", title: item.key, children: truncate(item.key, 28) }),
    isProtectedSource(item.key) ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Pill, { tone: "ok", children: t("context.protected") }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "tm-source-value", children: [
      formatTokens(item.value),
      total > 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "tm-dim", children: [
        " \xB7 ",
        (item.value / total * 100).toFixed(1),
        "%"
      ] }) : null
    ] })
  ] }, item.key)) });
}

// src/client/calls.tsx
var import_react7 = require("react");
var import_jsx_runtime5 = require("react/jsx-runtime");
var PAGE_SIZE2 = 50;
var RANGE_VALUES = ["all", "today", "7", "30"];
function CallsPage({ api, refreshTick }) {
  const t = useT();
  const [range, setRange] = (0, import_react7.useState)("all");
  const [model, setModel] = (0, import_react7.useState)("");
  const [taskId, setTaskId] = (0, import_react7.useState)("");
  const [onlyFlagged, setOnlyFlagged] = (0, import_react7.useState)(false);
  const [sort, setSort] = (0, import_react7.useState)("ts");
  const [order, setOrder] = (0, import_react7.useState)("desc");
  const [page, setPage] = (0, import_react7.useState)(1);
  const filterResource = useResource(
    async (signal) => {
      const [tasks, overview] = await Promise.all([
        api.tasks({ limit: 100 }, signal),
        api.overview({ range: "all", days: 30 }, signal)
      ]);
      const models = [];
      for (const row of overview.models) {
        const label = modelLabel(row.provider, row.model, "");
        if (label && models.indexOf(label) < 0) models.push(label);
      }
      return {
        tasks: tasks.rows.map((row) => ({ id: row.id, taskName: row.taskName })),
        models
      };
    },
    [refreshTick],
    t
  );
  const query = {
    limit: PAGE_SIZE2,
    offset: (page - 1) * PAGE_SIZE2,
    sort,
    order
  };
  if (range === "today") query.from = startOfToday();
  else if (range === "7") query.from = daysAgo(7);
  else if (range === "30") query.from = daysAgo(30);
  if (model) query.model = model;
  if (taskId) query.taskId = taskId;
  if (onlyFlagged) query.onlyFlagged = true;
  const resource = useResource(
    (signal) => api.calls(query, signal),
    [range, model, taskId, onlyFlagged, sort, order, page, refreshTick],
    t
  );
  const filters = filterResource.data;
  const rows = resource.data?.rows ?? [];
  const total = resource.data?.total ?? 0;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE2));
  const onSort = (key) => {
    if (sort === key) {
      setOrder(order === "desc" ? "asc" : "desc");
      return;
    }
    setSort(key);
    setOrder("desc");
    setPage(1);
  };
  const sortButton = (key, label) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { type: "button", className: "tm-sort", onClick: () => onSort(key), children: [
    label,
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "tm-sort-arrow", children: sort === key ? order === "desc" ? "\u25BC" : "\u25B2" : "\u2195" })
  ] });
  const exportQuery = { ...query };
  delete exportQuery.limit;
  delete exportQuery.offset;
  delete exportQuery.sort;
  delete exportQuery.order;
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "tm-stack", children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "tm-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "tm-label", children: t("calls.filter.range") }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        Chips,
        {
          value: range,
          ariaLabel: t("calls.filter.range"),
          options: RANGE_VALUES.map((value) => ({ value, label: t("calls.range." + value) })),
          onChange: (value) => {
            setRange(value);
            setPage(1);
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        Select,
        {
          value: model,
          className: "tm-select-fix",
          ariaLabel: t("calls.filter.model"),
          options: [{ value: "", label: t("common.all") }].concat((filters?.models ?? []).map((value) => ({ value, label: value }))),
          onChange: (value) => {
            setModel(value);
            setPage(1);
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        Select,
        {
          value: taskId,
          className: "tm-select-fix",
          ariaLabel: t("calls.filter.task"),
          options: [{ value: "", label: t("common.allTasks") }].concat(
            (filters?.tasks ?? []).map((row) => ({ value: row.id, label: taskLabel(row.taskName, row.id, t("common.untitled")) }))
          ),
          onChange: (value) => {
            setTaskId(value);
            setPage(1);
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Switch, { checked: onlyFlagged, label: t("calls.filter.flaggedOnly"), onChange: (value) => {
        setOnlyFlagged(value);
        setPage(1);
      } }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "tm-row-end", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Pager, { page, pageCount, total, onPage: setPage }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("a", { className: "tm-btn", href: api.exportCallsUrl(exportQuery), download: exportFileName(), children: t("common.exportCsv") })
      ] })
    ] }),
    resource.status === "loading" && resource.data === null ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Loading, {}) : null,
    resource.status === "error" ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ErrorBox, { message: resource.error ?? t("error.generic"), onRetry: resource.reload }) : null,
    resource.status === "ready" && total === 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Empty, { text: t("calls.empty") }) : null,
    total > 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "tm-tablewrap", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("table", { className: "tm-table", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { children: sortButton("ts", t("calls.table.time")) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { children: t("calls.table.model") }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { children: t("calls.table.task") }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { className: "tm-num", children: sortButton("inputTokens", t("calls.table.missInput")) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { className: "tm-num", children: t("calls.table.cacheRead") }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { className: "tm-num", children: t("calls.table.cacheWrite") }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { className: "tm-num", children: sortButton("outputTokens", t("calls.table.output")) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { className: "tm-num", children: sortButton("totalTokens", t("calls.table.total")) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { className: "tm-num", children: sortButton("cost", t("calls.table.cost")) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { className: "tm-num", children: t("calls.table.duration") }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { children: t("calls.table.flag") })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("tbody", { children: rows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { title: String(row.ts), children: formatDateTime(row.ts) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { title: modelLabel(row.provider, row.model, t("common.unknown")), children: modelLabel(row.provider, row.model, t("common.unknown")) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { title: taskLabel(row.taskName, row.taskId, t("common.untitled")), children: taskLabel(row.taskName, row.taskId, t("common.untitled")) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { className: "tm-num", title: formatExact(row.inputTokens), children: formatTokens(row.inputTokens) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { className: "tm-num", title: formatExact(row.cacheReadTokens), children: formatTokens(row.cacheReadTokens) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { className: "tm-num", title: formatExact(row.cacheWriteTokens), children: formatTokens(row.cacheWriteTokens) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { className: "tm-num", title: formatExact(row.outputTokens), children: formatTokens(row.outputTokens) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { className: "tm-num", title: formatExact(row.totalTokens), children: formatTokens(row.totalTokens) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { className: "tm-num", children: formatCost(row.cost, t("common.noPrice")) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { className: "tm-num", children: formatDuration(row.durationMs) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { children: row.flagged ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Pill, { tone: "warn", children: t("calls.flagged") }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "tm-dim", children: t("calls.normal") }) })
      ] }, row.id !== void 0 ? String(row.id) : row.sessionId + ":" + String(row.turn) + ":" + String(row.step) + ":" + String(index))) })
    ] }) }) : null
  ] });
}

// src/client/budget.tsx
var import_react8 = require("react");
var import_jsx_runtime6 = require("react/jsx-runtime");
var SCOPES = ["day", "session", "task"];
var DASH2 = "\u2014";
var TOKEN_M = 1e6;
function toDraft(settings) {
  const limit = (value) => value === null ? "" : settings.unit === "tokens" ? String(value / TOKEN_M) : String(value);
  return {
    enabled: settings.enabled,
    unit: settings.unit,
    limits: { day: limit(settings.limits.day), session: limit(settings.limits.session), task: limit(settings.limits.task) },
    warnEnabled: settings.warnEnabled,
    estimateEnabled: settings.estimateEnabled
  };
}
function parseLimit(raw, unit) {
  const text = raw.trim();
  if (!text) return { ok: true, value: null };
  const value = Number(text);
  if (!Number.isFinite(value) || value < 0) return { ok: false };
  return { ok: true, value: unit === "tokens" ? Math.round(value * TOKEN_M) : value };
}
function budgetErrorMessage(error, t) {
  const code = error?.code;
  if (code === "BUDGET_NO_LIMIT") return t("budget.error.noLimit");
  if (code === "INVALID_BUDGET") return t("budget.error.invalid");
  if (code === "BUDGET_SAVE_FAILED") return t("budget.error.save");
  return errorText(error, t);
}
function amountText(value, unit, currency) {
  if (typeof value !== "number" || !Number.isFinite(value)) return DASH2;
  if (unit === "tokens") return formatTokens(value);
  return formatMoney(String(value), currency);
}
function limitText(limit, unit, currency, t) {
  return limit === null ? t("budget.unlimited") : amountText(limit, unit, currency);
}
function stateLabel(state, t) {
  const key = `budget.status.${state}`;
  const value = t(key);
  return value === key ? state : value;
}
function stateTone(state) {
  if (state === "ok") return "ok";
  if (state === "warn") return "warn";
  if (state === "gate" || state === "unavailable") return "high";
  return "default";
}
function translatedOr(t, key, fallback) {
  const value = t(key);
  return value === key ? fallback : value;
}
function rangeText(estimate, unit, currency, t) {
  if (!estimate?.available || estimate.low === null || estimate.high === null) return t("budget.estimate.unavailable");
  return `${amountText(estimate.low, unit, currency)} \u2013 ${amountText(estimate.high, unit, currency)}`;
}
function scopeText(scope, t) {
  if (!scope) return DASH2;
  if (scope === "settings") return t("budget.settings");
  if (scope === "error") return t("budget.event.check_error");
  return translatedOr(t, `budget.scope.${scope}`, scope);
}
function eventDetail(event, currency, t) {
  if (event.observed !== null && event.limitValue !== null) {
    return `${amountText(event.observed, event.unit, currency)} / ${amountText(event.limitValue, event.unit, currency)}`;
  }
  if (event.chosenAction) {
    if (event.decision === "budget_changed") return DASH2;
    const label = translatedOr(t, `budget.event.${event.chosenAction}`, event.chosenAction);
    return label;
  }
  return DASH2;
}
function BudgetPage({
  api,
  refreshTick,
  sessionId
}) {
  const t = useT();
  const [saving, setSaving] = (0, import_react8.useState)(false);
  const [saveError, setSaveError] = (0, import_react8.useState)(null);
  const [notice, setNotice] = (0, import_react8.useState)("");
  const [draft, setDraft] = (0, import_react8.useState)(() => ({
    enabled: false,
    unit: "tokens",
    limits: { day: "", session: "", task: "" },
    warnEnabled: true,
    estimateEnabled: true
  }));
  const loadedSignature = (0, import_react8.useRef)("");
  const resource = useResource(
    (signal) => api.budgetOverview({ sessionId: sessionId ?? null }, signal),
    [sessionId, refreshTick],
    t
  );
  const statsResource = useResource(
    (signal) => api.live(signal, sessionId ?? null),
    [sessionId, refreshTick],
    t
  );
  const reload = resource.reload;
  const statsReload = statsResource.reload;
  (0, import_react8.useEffect)(() => {
    const timer = window.setInterval(() => {
      reload();
      statsReload();
    }, 5e3);
    return () => window.clearInterval(timer);
  }, [reload, statsReload]);
  const data = resource.data;
  const settingsSignature = data ? JSON.stringify(data.settings) : "";
  (0, import_react8.useEffect)(() => {
    if (!data || settingsSignature === loadedSignature.current) return;
    loadedSignature.current = settingsSignature;
    setDraft(toDraft(data.settings));
  }, [data, settingsSignature]);
  if (!data) {
    if (resource.error) return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(ErrorBox, { message: resource.error, onRetry: reload });
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Loading, {});
  }
  const settings = data.settings;
  const evaluation = data.evaluation;
  const unit = settings.unit;
  const currency = data.currency || "CNY";
  const todayLimit = settings.limits.day;
  const todaySpent = unit === "tokens" ? data.spend.tokens.day : data.spend.money.day;
  const todayRemaining = todayLimit !== null && todaySpent !== null && todaySpent !== void 0 ? Math.max(0, todayLimit - todaySpent) : null;
  const updateLimit = (scope, value) => {
    setDraft((current) => ({ ...current, limits: { ...current.limits, [scope]: value } }));
  };
  const persist = async (next, successKey) => {
    setSaving(true);
    setSaveError(null);
    setNotice("");
    try {
      const saved = await api.budgetUpdateBudget(next);
      loadedSignature.current = JSON.stringify(saved);
      setDraft(toDraft(saved));
      setNotice(t(successKey));
      reload();
    } catch (error) {
      setSaveError(budgetErrorMessage(error, t));
    } finally {
      setSaving(false);
    }
  };
  const save = async () => {
    const day = parseLimit(draft.limits.day, draft.unit);
    const session = parseLimit(draft.limits.session, draft.unit);
    const task = parseLimit(draft.limits.task, draft.unit);
    if (!day.ok || !session.ok || !task.ok) {
      setSaveError(t("budget.error.invalidNumber"));
      return;
    }
    const limits = { day: day.value, session: session.value, task: task.value };
    if (draft.enabled && limits.day === null && limits.session === null && limits.task === null) {
      setSaveError(t("budget.error.noLimit"));
      return;
    }
    await persist(
      {
        enabled: draft.enabled,
        unit: draft.unit,
        limits,
        warnEnabled: draft.warnEnabled,
        estimateEnabled: draft.estimateEnabled
      },
      "budget.savedOk"
    );
  };
  const restoreDefaults = async () => {
    await persist(
      {
        enabled: false,
        unit: "tokens",
        limits: { day: null, session: null, task: null },
        warnEnabled: true,
        estimateEnabled: true
      },
      "budget.resetDone"
    );
  };
  const warnings = data.warnings.map((warning) => {
    if (warning === "price_incomplete") return t("budget.priceIncomplete");
    if (warning === "last_check_error") return t("budget.lastError");
    return warning;
  });
  const estimate = data.estimate;
  const stats = statsResource.data?.stats ?? null;
  const usageItems = [
    { key: "officialTotal", label: t("budget.usage.total"), value: formatTokens(stats?.officialTotal), main: true },
    { key: "inputTotal", label: t("budget.usage.input"), value: formatTokens(stats?.inputTotal) },
    { key: "cacheHit", label: t("budget.usage.cacheHit"), value: formatTokens(stats ? stats.cacheRead : null) },
    { key: "billable", label: t("budget.usage.billable"), value: formatTokens(stats?.billableInput) },
    { key: "output", label: t("budget.usage.output"), value: formatTokens(stats?.outputTokens) },
    { key: "compressed", label: t("budget.usage.compressed"), value: formatTokens(stats ? stats.compressedTokens : null), good: true },
    { key: "context", label: t("budget.usage.context"), value: formatTokens(stats?.contextTokens) }
  ];
  const unitSuffix = draft.unit === "tokens" ? "M" : currency;
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "tm-stack tm-budget-page", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "tm-budget-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "tm-budget-title", children: [
        t("budget.title"),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Help, { text: t("budget.help"), label: t("common.help") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tm-row-end", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Button, { size: "sm", onClick: reload, children: t("common.refresh") }) })
    ] }),
    resource.error ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(ErrorBox, { message: resource.error, onRetry: reload }) : null,
    warnings.map((warning) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "tm-budget-banner", role: "status", children: warning }, warning)),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(Section, { title: t("budget.settings"), help: t("budget.settingsHelp"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "tm-budget-switchrow", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Switch, { checked: draft.enabled, onChange: (enabled) => setDraft((current) => ({ ...current, enabled })), label: t("budget.enable") }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Switch, { checked: draft.warnEnabled, onChange: (warnEnabled) => setDraft((current) => ({ ...current, warnEnabled })), label: t("budget.warnEnabled") }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Switch, { checked: draft.estimateEnabled, onChange: (estimateEnabled) => setDraft((current) => ({ ...current, estimateEnabled })), label: t("budget.estimateEnabled") }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "tm-budget-unitswitch", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "tm-budget-unitlabel", children: [
            t("budget.unitLabel"),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Help, { text: t("budget.unitHelp"), label: t("common.help") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            Chips,
            {
              value: draft.unit,
              options: [{ value: "tokens", label: t("budget.unit.tokens") }, { value: "money", label: t("budget.unit.money") }],
              onChange: (value) => setDraft((current) => ({ ...current, unit: value })),
              ariaLabel: t("budget.unitLabel")
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "tm-budget-formrow", children: [
        SCOPES.map((scope) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "tm-budget-limitfield", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tm-budget-field-label", children: t(`budget.limit.${scope}`) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "tm-budget-inputwrap", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              Input,
              {
                ariaLabel: t(`budget.limit.${scope}`),
                type: "number",
                min: 0,
                placeholder: t("budget.unlimited"),
                value: draft.limits[scope],
                onChange: (value) => updateLimit(scope, value)
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tm-budget-unitsuffix", children: unitSuffix })
          ] })
        ] }, scope)),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "tm-budget-formactions", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Button, { variant: "primary", onClick: () => {
            void save();
          }, disabled: saving, children: saving ? t("budget.saving") : t("budget.save") }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Button, { onClick: () => {
            void restoreDefaults();
          }, disabled: saving, children: t("budget.reset") }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tm-budget-notice", role: "status", children: notice })
        ] })
      ] }),
      saveError ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(ErrorBox, { message: saveError }) : null
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "tm-cards", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Card, { label: t("budget.todayLimit"), value: limitText(todayLimit, unit, currency, t) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Card, { label: t("budget.todayUsed"), value: amountText(todaySpent, unit, currency) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Card, { label: t("budget.todayRemaining"), value: todayRemaining === null ? DASH2 : amountText(todayRemaining, unit, currency) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        Card,
        {
          label: t("budget.nextEstimate"),
          value: estimate?.available ? rangeText(estimate, unit, currency, t) : DASH2,
          help: t("budget.nextEstimateHelp")
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      Section,
      {
        title: t("budget.progress"),
        help: t("budget.progressHelp"),
        actions: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "tm-budget-chartlegend", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("i", { className: "tm-budget-warnline" }),
            t("budget.line80")
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("i", { className: "tm-budget-gapline" }),
            t("budget.line100")
          ] })
        ] }),
        children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "tm-budget-chart", children: [
          SCOPES.map((scope) => {
            const row = evaluation.scopes[scope];
            const shown = settings.enabled ? row.state : "off";
            const spent = unit === "tokens" ? data.spend.tokens[scope] : data.spend.money[scope];
            const limit = settings.limits[scope];
            const percent = settings.enabled && row.ratio !== null ? Math.min(100, Math.max(0, Math.round(row.ratio * 100))) : 0;
            const shownPercent = settings.enabled && row.ratio !== null ? `${Math.round(row.ratio * 100)}%` : stateLabel(shown, t);
            const tone = shown === "warn" ? "is-warn" : shown === "gate" || shown === "unavailable" ? "is-gate" : "";
            return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "tm-budget-chartrow", children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tm-budget-chartname", children: t(`budget.scope.${scope}`) }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                "div",
                {
                  className: "tm-budget-charttrack",
                  role: "progressbar",
                  "aria-label": `${t(`budget.scope.${scope}`)} ${t("budget.progress")}`,
                  "aria-valuemin": 0,
                  "aria-valuemax": 100,
                  "aria-valuenow": percent,
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("i", { className: "tm-budget-chartfill " + tone, style: { width: `${percent}%` } }),
                    [25, 50, 75].map((mark) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tm-budget-gridline", style: { left: `${mark}%` } }, mark)),
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tm-budget-warnmark" }),
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tm-budget-gapmark" })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "tm-budget-chartvalue", children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { children: [
                  amountText(spent, unit, currency),
                  " / ",
                  limitText(limit, unit, currency, t)
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Pill, { tone: stateTone(shown), children: shownPercent })
              ] })
            ] }, scope);
          }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "tm-budget-axisrow", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", {}),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "tm-budget-axis", children: [0, 20, 40, 60, 80, 100].map((mark) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { children: [
              mark,
              "%"
            ] }, mark)) }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", {})
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Section, { title: t("budget.usage.title"), help: t("budget.usageHelp"), children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "tm-budget-usagegrid", children: usageItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "tm-budget-usageitem" + (item.main ? " is-main" : ""), children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tm-budget-usagelabel", children: item.label }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tm-budget-usagevalue" + (item.good ? " is-good" : ""), children: item.value })
    ] }, item.key)) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Section, { title: t("budget.events"), help: t("budget.eventsHelp"), children: data.events.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Empty, { text: t("budget.eventsEmpty") }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "tm-tablewrap", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("table", { className: "tm-table", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { children: t("budget.eventsHeader.time") }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { children: t("budget.eventsHeader.event") }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { children: t("budget.eventsHeader.detail") })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("tbody", { children: data.events.slice(0, 10).map((event) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { children: formatDateTime(event.ts) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("td", { children: [
          translatedOr(t, `budget.event.${event.decision}`, event.decision),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tm-budget-muted", children: scopeText(event.scope, t) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { children: eventDetail(event, currency, t) })
      ] }, event.id)) })
    ] }) }) })
  ] });
}
function BudgetGateWatcher({ api, refreshTick, t: injectedT }) {
  useLocaleRevision();
  const contextT = useT();
  const t = injectedT ?? contextT;
  const [busy, setBusy] = (0, import_react8.useState)(null);
  const [actionError, setActionError] = (0, import_react8.useState)(null);
  const [hiddenId, setHiddenId] = (0, import_react8.useState)(null);
  const pauseRef = (0, import_react8.useRef)(null);
  const resource = useResource(
    (signal) => api.budgetOverview({}, signal),
    [refreshTick ?? 0],
    t
  );
  const reload = resource.reload;
  (0, import_react8.useEffect)(() => {
    const timer = window.setInterval(reload, 3e3);
    return () => window.clearInterval(timer);
  }, [reload]);
  const gate = resource.data?.pendingGate ?? null;
  (0, import_react8.useEffect)(() => {
    setActionError(null);
    if (gate) pauseRef.current?.focus();
  }, [gate?.id]);
  if (!gate || gate.id === hiddenId) return null;
  const unit = gate.unit;
  const currency = resource.data?.currency ?? "CNY";
  const scope = gate.scope ?? "task";
  const title = t("budget.gate.title").replace("{scope}", t(`budget.scope.${scope}`));
  const busyNow = busy !== null;
  const canResume = gate.resumable && !busyNow;
  const gateEstimate = gate.estimatedLow === null || gate.estimatedHigh === null ? DASH2 : `${amountText(gate.estimatedLow, unit, currency)} \u2013 ${amountText(gate.estimatedHigh, unit, currency)}`;
  const act = async (action) => {
    setBusy(action);
    setActionError(null);
    try {
      await api.budgetResolveGate({ gateId: gate.id, action });
      setHiddenId(gate.id);
      reload();
    } catch (error) {
      setActionError(budgetErrorMessage(error, t));
    } finally {
      setBusy(null);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "tm-modal-backdrop", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "tm-modal tm-budget-gate", role: "dialog", "aria-modal": "true", "aria-labelledby": "tm-budget-gate-title", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "tm-modal-head", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "tm-budget-gate-kicker", children: [
      t(`budget.scope.${scope}`),
      " \xB7 ",
      t(`budget.unit.${unit}`)
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "tm-modal-body", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h2", { id: "tm-budget-gate-title", className: "tm-budget-gate-title", children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "tm-budget-gate-values", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { children: [
          t("budget.gate.used"),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: amountText(gate.spent, unit, currency) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { children: [
          t("budget.gate.limit"),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: amountText(gate.limit, unit, currency) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { children: [
          t("budget.gate.estimate"),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: gateEstimate })
        ] })
      ] }),
      gate.reserved > 0 ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "tm-budget-gate-reserved", children: t("budget.gate.reserved").replace("{amount}", amountText(gate.reserved, unit, currency)) }) : null,
      !gate.resumable ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "tm-budget-banner", role: "status", children: t("budget.gate.resumeUnavailable") }) : null,
      actionError ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(ErrorBox, { message: actionError }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "tm-budget-gate-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { ref: pauseRef, type: "button", className: "tm-btn tm-btn-primary", disabled: busyNow, onClick: () => {
          void act("pause");
        }, title: t("budget.gate.pauseHint"), children: t("budget.gate.pause") }),
        gate.canDowngrade ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "tm-btn", disabled: !canResume, onClick: () => {
          void act("downgrade");
        }, title: t("budget.gate.downgradeHint").replace("{from}", gate.fromEffort ?? "\u2014").replace("{to}", gate.toEffort ?? "\u2014"), children: t("budget.gate.downgrade") }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "tm-btn", disabled: !canResume, onClick: () => {
          void act("once");
        }, title: t("budget.gate.onceHint"), children: t("budget.gate.once") })
      ] })
    ] })
  ] }) });
}

// src/client/detour.tsx
var import_react9 = require("react");
var import_jsx_runtime7 = require("react/jsx-runtime");
function toDraft2(settings) {
  return { ...settings };
}
function reasonText(reason, t) {
  const key = `detour.reason.${reason.kind}`;
  const label = t(key);
  return label === key ? reason.detail : `${label}\uFF1A${reason.detail}`;
}
function statusTone(state) {
  if (state === "ok") return "ok";
  if (state === "warn") return "warn";
  if (state === "gate") return "high";
  return "default";
}
function DetourSettingsPanel({
  api,
  refreshTick,
  sessionId
}) {
  const t = useT();
  const [saving, setSaving] = (0, import_react9.useState)(false);
  const [saveError, setSaveError] = (0, import_react9.useState)(null);
  const [notice, setNotice] = (0, import_react9.useState)("");
  const [draft, setDraft] = (0, import_react9.useState)(null);
  const loadedSignature = (0, import_react9.useRef)("");
  const resource = useResource(
    (signal) => api.detourOverview({ sessionId: sessionId ?? null }, signal),
    [sessionId, refreshTick],
    t
  );
  const reload = resource.reload;
  (0, import_react9.useEffect)(() => {
    const timer = window.setInterval(reload, 5e3);
    return () => window.clearInterval(timer);
  }, [reload]);
  const data = resource.data;
  const signature = data ? JSON.stringify(data.settings) : "";
  (0, import_react9.useEffect)(() => {
    if (!data || signature === loadedSignature.current) return;
    loadedSignature.current = signature;
    setDraft(toDraft2(data.settings));
  }, [data, signature]);
  if (!data || !draft) {
    if (resource.error) return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(ErrorBox, { message: resource.error, onRetry: reload });
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Loading, {});
  }
  const persist = async (next) => {
    setSaving(true);
    setSaveError(null);
    setNotice("");
    try {
      const saved = await api.detourUpdateSettings(next);
      loadedSignature.current = JSON.stringify(saved);
      setDraft(toDraft2(saved));
      setNotice(t("detour.savedOk"));
      reload();
    } catch (error) {
      setSaveError(errorText(error, t));
    } finally {
      setSaving(false);
    }
  };
  const toNumber3 = (value) => {
    const n = Number(value);
    return Number.isFinite(n) ? Math.trunc(n) : 0;
  };
  const save = async () => {
    await persist({
      enabled: draft.enabled,
      stepWarn: toNumber3(draft.stepWarn),
      stepGate: toNumber3(draft.stepGate),
      idleWarn: toNumber3(draft.idleWarn),
      idleGate: toNumber3(draft.idleGate),
      repeatWarn: toNumber3(draft.repeatWarn),
      repeatGate: toNumber3(draft.repeatGate)
    });
  };
  const status = data.status;
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "tm-section tm-detour-panel", children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "tm-section-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tm-section-title", children: t("detour.title") }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Pill, { tone: statusTone(status), children: t(`detour.status.${status}`) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tm-row-end", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Button, { size: "sm", onClick: reload, children: t("common.refresh") }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "tm-budget-switchrow", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Switch, { checked: draft.enabled, onChange: (enabled) => setDraft((current) => current ? { ...current, enabled } : current), label: t("detour.enable") }) }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "tm-budget-statsrow", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { children: [
        t("detour.steps"),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: data.stepsInTurn })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { children: [
        t("detour.idle"),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: data.idleStreak })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { children: [
        t("detour.repeat"),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: data.repeatCount }),
        data.repeatTool ? `\uFF08${data.repeatTool}\uFF09` : ""
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { children: [
        t("detour.turn"),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: data.turn ?? "\u2014" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "tm-budget-settings-grid", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "tm-budget-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tm-budget-field-label", children: t("detour.limitSteps") }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "tm-detour-pair", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Input, { ariaLabel: t("detour.warn"), type: "number", min: 1, value: String(draft.stepWarn), onChange: (v) => setDraft((c) => c ? { ...c, stepWarn: v } : c) }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: "/" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Input, { ariaLabel: t("detour.gate"), type: "number", min: 1, value: String(draft.stepGate), onChange: (v) => setDraft((c) => c ? { ...c, stepGate: v } : c) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "tm-budget-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tm-budget-field-label", children: t("detour.limitIdle") }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "tm-detour-pair", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Input, { ariaLabel: t("detour.warn"), type: "number", min: 1, value: String(draft.idleWarn), onChange: (v) => setDraft((c) => c ? { ...c, idleWarn: v } : c) }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: "/" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Input, { ariaLabel: t("detour.gate"), type: "number", min: 1, value: String(draft.idleGate), onChange: (v) => setDraft((c) => c ? { ...c, idleGate: v } : c) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "tm-budget-field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tm-budget-field-label", children: t("detour.limitRepeat") }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "tm-detour-pair", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Input, { ariaLabel: t("detour.warn"), type: "number", min: 1, value: String(draft.repeatWarn), onChange: (v) => setDraft((c) => c ? { ...c, repeatWarn: v } : c) }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: "/" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Input, { ariaLabel: t("detour.gate"), type: "number", min: 1, value: String(draft.repeatGate), onChange: (v) => setDraft((c) => c ? { ...c, repeatGate: v } : c) })
        ] })
      ] })
    ] }),
    saveError ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(ErrorBox, { message: saveError }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "tm-budget-formactions", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Button, { variant: "primary", onClick: () => {
        void save();
      }, disabled: saving, children: saving ? t("budget.saving") : t("budget.save") }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tm-budget-notice", role: "status", children: notice })
    ] })
  ] });
}
function DetourGateWatcher({ api, refreshTick, t: injectedT }) {
  useLocaleRevision();
  const contextT = useT();
  const t = injectedT ?? contextT;
  const [busy, setBusy] = (0, import_react9.useState)(null);
  const [actionError, setActionError] = (0, import_react9.useState)(null);
  const [hiddenId, setHiddenId] = (0, import_react9.useState)(null);
  const pauseRef = (0, import_react9.useRef)(null);
  const resource = useResource((signal) => api.detourOverview({}, signal), [refreshTick ?? 0], t);
  const reload = resource.reload;
  (0, import_react9.useEffect)(() => {
    const timer = window.setInterval(reload, 3e3);
    return () => window.clearInterval(timer);
  }, [reload]);
  const gate = resource.data?.pendingGate ?? null;
  (0, import_react9.useEffect)(() => {
    setActionError(null);
    if (gate) pauseRef.current?.focus();
  }, [gate?.id]);
  if (!gate || gate.id === hiddenId) return null;
  const busyNow = busy !== null;
  const act = async (action) => {
    setBusy(action);
    setActionError(null);
    try {
      await api.detourResolveGate({ gateId: gate.id, action });
      setHiddenId(gate.id);
      reload();
    } catch (error) {
      setActionError(errorText(error, t));
    } finally {
      setBusy(null);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "tm-modal-backdrop", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "tm-modal tm-budget-gate tm-detour-gate", role: "dialog", "aria-modal": "true", "aria-labelledby": "tm-detour-gate-title", children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "tm-modal-head", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tm-budget-gate-kicker", children: t("detour.title") }) }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "tm-modal-body", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { id: "tm-detour-gate-title", className: "tm-budget-gate-title", children: t("detour.gate.title") }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "tm-budget-gate-values", children: [
        gate.reasons.map((reason, index) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: reasonText(reason, t) }, index)),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { children: [
          t("detour.gate.steps"),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: gate.stepsInTurn })
        ] })
      ] }),
      actionError ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(ErrorBox, { message: actionError }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "tm-budget-gate-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { ref: pauseRef, type: "button", className: "tm-btn tm-btn-primary", disabled: busyNow, onClick: () => {
          void act("pause");
        }, children: t("detour.gate.pause") }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "tm-btn", disabled: busyNow, onClick: () => {
          void act("once");
        }, children: t("detour.gate.once") })
      ] })
    ] })
  ] }) });
}

// src/client/auto-label.tsx
var import_react10 = require("react");
var import_jsx_runtime8 = require("react/jsx-runtime");
var INJECT_FLAG = "data-tm-auto-option";
var AUTO_LABEL = "Auto";
function effortMenu() {
  const menus = Array.from(document.querySelectorAll('[role="menu"]'));
  for (const menu of menus) {
    const radios = Array.from(menu.querySelectorAll('button[role="menuitemradio"]'));
    if (radios.length === 0) continue;
    const labels = radios.map((radio) => (radio.textContent ?? "").trim().toLowerCase());
    const looksLikeEffort = labels.some(
      (label) => ["off", "low", "high", "max", "\u5173\u95ED", "\u4F4E", "\u9AD8", "\u6700\u9AD8", "\u5173\u95ED\u63A8\u7406", "\u4F4E\u63A8\u7406", "\u9AD8\u63A8\u7406", "\u6700\u9AD8\u63A8\u7406"].includes(label)
    );
    if (looksLikeEffort) return menu;
  }
  return null;
}
var selectedClass = null;
function learnSelectedClass(radios) {
  for (const radio of radios) {
    if (radio.getAttribute("aria-checked") !== "true") continue;
    const token = Array.from(radio.classList).find((name) => /selected/i.test(name));
    if (token) {
      selectedClass = token;
      return token;
    }
  }
  return selectedClass;
}
function syncMenu(autoOn, onPick) {
  const menu = effortMenu();
  if (!menu) return;
  const radios = Array.from(menu.querySelectorAll('button[role="menuitemradio"]'));
  const selectedToken = learnSelectedClass(radios);
  let node = menu.querySelector(`[${INJECT_FLAG}]`);
  if (!node) {
    const template = radios[0] ?? menu.querySelector("button");
    if (!template) return;
    node = template.cloneNode(true);
    node.setAttribute(INJECT_FLAG, "1");
    node.setAttribute("aria-checked", "false");
    const label = node.querySelector('span[class*="modelName"]') ?? node.querySelector("span");
    if (label) label.textContent = AUTO_LABEL;
    if (selectedToken) node.classList.remove(selectedToken);
    const check2 = node.querySelector('span[class*="check"]');
    if (check2) check2.replaceChildren();
    node.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      onPick();
    });
    radios[0]?.parentElement?.insertBefore(node, radios[0]);
  }
  const wantChecked = autoOn ? "true" : "false";
  if (node.getAttribute("aria-checked") !== wantChecked) node.setAttribute("aria-checked", wantChecked);
  if (selectedToken && node.classList.contains(selectedToken) !== autoOn) node.classList.toggle(selectedToken, autoOn);
  const check = node.querySelector('span[class*="check"]');
  if (check) {
    const checkedSvg = radios.filter((radio) => radio !== node).map((radio) => radio.querySelector("svg")).find((svg) => svg !== null);
    if (autoOn && checkedSvg && check.childElementCount === 0) check.replaceChildren(checkedSvg.cloneNode(true));
    if (!autoOn && check.childElementCount > 0) check.replaceChildren();
  }
  if (!autoOn) return;
  for (const radio of radios) {
    if (radio === node) continue;
    if (radio.getAttribute("aria-checked") === "true") radio.setAttribute("aria-checked", "false");
    if (selectedToken && radio.classList.contains(selectedToken)) radio.classList.remove(selectedToken);
    const otherCheck = radio.querySelector('span[class*="check"]');
    if (otherCheck && otherCheck.childElementCount > 0) otherCheck.replaceChildren();
  }
}
var EFFORT_LABELS = {
  off: "Off",
  low: "Low",
  high: "High",
  max: "Max"
};
function syncTriggerLabel(autoOn, effort) {
  const el = document.querySelector('span[class*="triggerEffort"]');
  if (!el) return;
  if (autoOn) {
    if (el.dataset.tmOriginal === void 0) el.dataset.tmOriginal = el.textContent ?? "";
    const suffix = effort ? EFFORT_LABELS[effort] ?? effort.toUpperCase() : "";
    const text = suffix ? AUTO_LABEL + " \xB7 " + suffix : AUTO_LABEL;
    if (el.textContent !== text) el.textContent = text;
    return;
  }
  const original = el.dataset.tmOriginal;
  if (original !== void 0 && el.textContent !== original) {
    el.textContent = original;
    delete el.dataset.tmOriginal;
  }
}
function ModelLabelAuto(props) {
  useLocaleRevision();
  const api = props.api;
  const placement = props.placement ?? "option";
  const inTrigger = placement === "trigger";
  (0, import_react10.useEffect)(() => {
    let autoOn = false;
    let appliedEffort = null;
    let disposed = false;
    let frame = 0;
    const tick = async () => {
      try {
        const status = await api.autoStatus(props.sessionId ?? null);
        if (disposed) return;
        autoOn = status.enabled === true;
        appliedEffort = status.task?.effort ?? status.current?.effort ?? null;
      } catch {
        autoOn = false;
        appliedEffort = null;
      }
      syncTriggerLabel(autoOn, appliedEffort);
      syncMenu(autoOn, () => {
        void api.autoEnable(true).catch(() => void 0);
        closeMenu();
      });
    };
    const schedule = () => {
      if (disposed || frame !== 0) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        void tick();
      });
    };
    const observer = new MutationObserver(schedule);
    observer.observe(document.body, { childList: true, subtree: true });
    void tick();
    return () => {
      disposed = true;
      observer.disconnect();
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, [api, props.sessionId]);
  (0, import_react10.useEffect)(() => {
    activeApi = api;
    if (manualListenerInstalled) return;
    manualListenerInstalled = true;
    const onClick = (event) => {
      const target = event.target;
      if (!target) return;
      const radio = target.closest('button[role="menuitemradio"]');
      if (!radio || radio.hasAttribute(INJECT_FLAG)) return;
      const menu = radio.closest('[role="menu"]');
      if (!menu || menu !== effortMenu()) return;
      activeApi?.autoEnable(false).catch(() => void 0);
    };
    document.addEventListener("click", onClick, true);
    manualHandler = onClick;
  }, [api]);
  if (!inTrigger) {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_jsx_runtime8.Fragment, { children: props.model?.name ?? "" });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_jsx_runtime8.Fragment, { children: props.model?.name ?? "" });
}
var manualListenerInstalled = false;
var manualHandler = null;
var activeApi = null;
function closeMenu() {
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  const active = document.activeElement;
  active?.blur();
}

// src/client/overview.tsx
var import_react12 = require("react");

// src/client/auto.tsx
var import_react_dom = require("react-dom");
var import_react11 = require("react");
var import_jsx_runtime9 = require("react/jsx-runtime");
function effortLabel(t, effort) {
  if (!effort) return "";
  const key = "auto.effort." + effort;
  const value = t(key);
  return value === key ? effort.toUpperCase() : value;
}
function readAutoSettings(settings) {
  const raw = settings && typeof settings.auto === "object" && settings.auto !== null ? settings.auto : {};
  const bool = (key, fallback) => typeof raw[key] === "boolean" ? raw[key] : fallback;
  const num = (key, fallback) => {
    const value = raw[key];
    return typeof value === "number" && Number.isFinite(value) ? value : fallback;
  };
  const initialRaw = typeof raw.initial === "object" && raw.initial !== null ? raw.initial : {};
  const initial = {};
  for (const type of AUTO_TASK_TYPES) {
    const value = initialRaw[type];
    initial[type] = value === "off" || value === "low" ? value : AUTO_DEFAULTS.initial[type];
  }
  const maxInitialRaw = raw.maxInitial;
  const maxInitial = maxInitialRaw === "off" || maxInitialRaw === "low" ? maxInitialRaw : AUTO_DEFAULTS.maxInitial;
  return {
    enabled: bool("enabled", AUTO_DEFAULTS.enabled),
    includeSubagents: bool("includeSubagents", AUTO_DEFAULTS.includeSubagents),
    initial,
    maxInitial,
    reasoningFailuresToEscalate: Math.max(1, Math.round(num("reasoningFailuresToEscalate", AUTO_DEFAULTS.reasoningFailuresToEscalate))),
    filesForComplex: Math.max(1, Math.round(num("filesForComplex", AUTO_DEFAULTS.filesForComplex))),
    maxStepsWithoutProgress: Math.max(1, Math.round(num("maxStepsWithoutProgress", AUTO_DEFAULTS.maxStepsWithoutProgress))),
    maxEscalationsPerTask: Math.max(0, Math.round(num("maxEscalationsPerTask", AUTO_DEFAULTS.maxEscalationsPerTask))),
    resetOnNewTurn: bool("resetOnNewTurn", AUTO_DEFAULTS.resetOnNewTurn),
    monitorOnly: bool("monitorOnly", AUTO_DEFAULTS.monitorOnly)
  };
}
function toNumber(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}
function AutoSettingsSection({
  settings,
  save
}) {
  const t = useT();
  const auto = readAutoSettings(settings);
  const patch = (delta) => save({ auto: delta });
  const initialOptions = [
    { value: "off", label: t("auto.effort.off") },
    { value: "low", label: t("auto.effort.low") }
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
    Section,
    {
      title: t("settings.section.auto"),
      help: t("settings.help.auto"),
      actions: auto.monitorOnly ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Pill, { tone: "warn", children: t("settings.auto.monitorBadge") }) : auto.enabled ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Pill, { tone: "ok", children: t("settings.auto.on") }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Pill, { children: t("settings.auto.off") }),
      children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "tm-auto-settings", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "tm-auto-settings-switches", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            Switch,
            {
              checked: auto.enabled,
              label: t("settings.auto.enabled"),
              onChange: (value) => patch({ enabled: value })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            Switch,
            {
              checked: auto.includeSubagents,
              label: t("settings.auto.includeSubagents"),
              onChange: (value) => patch({ includeSubagents: value })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            Switch,
            {
              checked: auto.monitorOnly,
              label: t("settings.auto.monitorOnly"),
              onChange: (value) => patch({ monitorOnly: value })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            Switch,
            {
              checked: auto.resetOnNewTurn,
              label: t("settings.auto.resetOnNewTurn"),
              onChange: (value) => patch({ resetOnNewTurn: value })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "tm-auto-settings-thresholds", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "tm-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tm-field-label", children: t("settings.auto.reasoningFailuresToEscalate") }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              Input,
              {
                type: "number",
                step: 1,
                ariaLabel: t("settings.auto.reasoningFailuresToEscalate"),
                value: String(auto.reasoningFailuresToEscalate),
                onChange: (value) => patch({ reasoningFailuresToEscalate: Math.max(1, Math.round(toNumber(value))) })
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "tm-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tm-field-label", children: t("settings.auto.filesForComplex") }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              Input,
              {
                type: "number",
                step: 1,
                ariaLabel: t("settings.auto.filesForComplex"),
                value: String(auto.filesForComplex),
                onChange: (value) => patch({ filesForComplex: Math.max(1, Math.round(toNumber(value))) })
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "tm-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tm-field-label", children: t("settings.auto.maxStepsWithoutProgress") }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              Input,
              {
                type: "number",
                step: 1,
                ariaLabel: t("settings.auto.maxStepsWithoutProgress"),
                value: String(auto.maxStepsWithoutProgress),
                onChange: (value) => patch({ maxStepsWithoutProgress: Math.max(1, Math.round(toNumber(value))) })
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "tm-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tm-field-label", children: t("settings.auto.maxEscalationsPerTask") }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              Input,
              {
                type: "number",
                step: 1,
                ariaLabel: t("settings.auto.maxEscalationsPerTask"),
                value: String(auto.maxEscalationsPerTask),
                onChange: (value) => patch({ maxEscalationsPerTask: Math.max(0, Math.round(toNumber(value))) })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "tm-auto-settings-initial", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(HelpLabel, { text: t("settings.auto.initialHelp"), children: t("settings.auto.initial") }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "tm-auto-initial-grid", children: [
            AUTO_TASK_TYPES.map((type) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "tm-field", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tm-field-label", children: t("type." + type) }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                Select,
                {
                  value: auto.initial[type],
                  ariaLabel: t("type." + type),
                  options: initialOptions,
                  onChange: (value) => patch({ initial: { [type]: value } })
                }
              )
            ] }, type)),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "tm-field", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tm-field-label", children: t("settings.auto.maxInitial") }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                Select,
                {
                  value: auto.maxInitial,
                  ariaLabel: t("settings.auto.maxInitial"),
                  options: initialOptions,
                  onChange: (value) => patch({ maxInitial: value })
                }
              )
            ] })
          ] })
        ] })
      ] })
    }
  );
}
function optionalBucketNumber(bucket, key) {
  const value = bucket[key];
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}
function optionalBucketString(bucket, key) {
  const value = bucket[key];
  return typeof value === "string" ? value : null;
}
function tokensOrDash(value) {
  return value === null ? "\u2014" : formatTokens(value);
}
function reasoningCell(t, bucket) {
  const source = optionalBucketString(bucket, "reasoningSource");
  const estimated = optionalBucketNumber(bucket, "reasoningEstimatedTokens");
  if (typeof bucket.reasoningTokens === "number" && Number.isFinite(bucket.reasoningTokens)) {
    return {
      text: formatTokens(bucket.reasoningTokens),
      estimated: source === "estimated",
      title: source === "estimated" ? t("auto.compare.estimatedTitle") : void 0
    };
  }
  if (estimated !== null && estimated > 0) {
    return { text: formatTokens(estimated), estimated: true, title: t("auto.compare.estimatedTitle") };
  }
  return { text: "\u2014" };
}
function compareRows(t, summary) {
  const noPrice = t("common.noPrice");
  const plain = (text) => ({ text });
  const costText = (value) => value === null ? { text: noPrice } : { text: formatCost(value, noPrice) };
  const usage = [
    { label: t("auto.compare.inputTokens"), auto: plain(formatTokens(summary.auto.inputTokens)), manual: plain(formatTokens(summary.manual.inputTokens)) },
    {
      label: t("auto.compare.cacheReadTokens"),
      auto: plain(tokensOrDash(optionalBucketNumber(summary.auto, "cacheReadTokens"))),
      manual: plain(tokensOrDash(optionalBucketNumber(summary.manual, "cacheReadTokens")))
    },
    { label: t("auto.compare.outputTokens"), auto: plain(formatTokens(summary.auto.outputTokens)), manual: plain(formatTokens(summary.manual.outputTokens)) },
    {
      label: t("auto.compare.reasoningTokens"),
      auto: reasoningCell(t, summary.auto),
      manual: reasoningCell(t, summary.manual)
    },
    { label: t("auto.compare.totalTokens"), auto: plain(formatTokens(summary.auto.totalTokens)), manual: plain(formatTokens(summary.manual.totalTokens)) }
  ];
  const efficiency = [
    { label: t("auto.compare.calls"), auto: plain(formatExact(summary.auto.calls)), manual: plain(formatExact(summary.manual.calls)) },
    { label: t("auto.compare.tasks"), auto: plain(formatExact(summary.auto.tasks)), manual: plain(formatExact(summary.manual.tasks)) },
    { label: t("auto.compare.cost"), auto: costText(summary.auto.cost), manual: costText(summary.manual.cost) },
    {
      label: t("auto.compare.successRate"),
      auto: plain(summary.auto.successRate === null ? "\u2014" : formatRatio(summary.auto.successRate)),
      manual: plain(summary.manual.successRate === null ? "\u2014" : formatRatio(summary.manual.successRate))
    },
    {
      label: t("auto.compare.avgTokensPerTask"),
      auto: plain(summary.auto.avgTokensPerTask === null ? "\u2014" : formatTokens(summary.auto.avgTokensPerTask)),
      manual: plain(summary.manual.avgTokensPerTask === null ? "\u2014" : formatTokens(summary.manual.avgTokensPerTask))
    }
  ];
  return { usage, efficiency };
}
function EstimateBadge() {
  const t = useT();
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tm-auto-est", title: t("auto.compare.estimatedTitle"), children: t("auto.estimated") });
}
function AutoCompareTable({ summary }) {
  const t = useT();
  const { usage, efficiency } = compareRows(t, summary);
  const renderRow = (row) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("tr", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { className: "tm-auto-cmp-label", children: row.label }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("td", { className: "tm-num tm-auto-cmp-auto", title: row.auto.title, children: [
      row.auto.text,
      row.auto.estimated ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(EstimateBadge, {}) : null
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("td", { className: "tm-num", title: row.manual.title, children: [
      row.manual.text,
      row.manual.estimated ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(EstimateBadge, {}) : null
    ] })
  ] }, row.label);
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "tm-tablewrap tm-auto-cmp-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("table", { className: "tm-table tm-auto-cmp", children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("tr", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", { children: t("auto.compare.metric") }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", { className: "tm-num tm-auto-cmp-auto", children: t("auto.mode.auto") }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", { className: "tm-num", children: t("auto.mode.manual") })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("tbody", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("tr", { className: "tm-auto-cmp-group", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { colSpan: 3, children: t("auto.compare.groupUsage") }) }),
      usage.map(renderRow),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("tr", { className: "tm-auto-cmp-group", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { colSpan: 3, children: t("auto.compare.groupEfficiency") }) }),
      efficiency.map(renderRow)
    ] })
  ] }) });
}
function EffortDistribution({ byEffort }) {
  const t = useT();
  const rows = byEffort.filter((row) => row.calls > 0 || row.totalTokens > 0);
  if (rows.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Empty, { text: t("auto.compare.noEffort") });
  const totalCalls = rows.reduce((sum, row) => sum + row.calls, 0);
  const denom = totalCalls > 0 ? totalCalls : rows.reduce((sum, row) => sum + row.totalTokens, 0);
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "tm-auto-effort", children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "tm-auto-segbar", role: "img", "aria-label": t("auto.compare.effortDistribution"), children: rows.map((row) => {
      const share = denom > 0 ? (totalCalls > 0 ? row.calls : row.totalTokens) / denom * 100 : 0;
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        "span",
        {
          className: "tm-auto-seg tm-auto-seg-" + row.effort,
          style: { width: Math.max(share, 2) + "%" },
          title: effortLabel(t, row.effort) + " \xB7 " + formatExact(row.calls) + " " + t("common.callsShort") + " \xB7 " + formatTokens(row.totalTokens)
        },
        row.effort
      );
    }) }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "tm-auto-legend", children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "tm-auto-legend-item", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("i", { className: "tm-auto-swatch tm-auto-seg-" + row.effort, "aria-hidden": "true" }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tm-auto-legend-name", children: effortLabel(t, row.effort) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: formatExact(row.calls) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("em", { children: formatTokens(row.totalTokens) })
    ] }, row.effort)) })
  ] });
}
function savedPerTask(summary) {
  const auto = summary.auto.avgTokensPerTask;
  const manual = summary.manual.avgTokensPerTask;
  if (auto === null || manual === null || manual <= 0) return null;
  return manual - auto;
}
function AutoSummaryBody({ summary, variant }) {
  const t = useT();
  const hostNotes = summary.notes.filter(
    (note) => !/reasoning[_\s-]?(?:tokens?|estimated|source)|推理\s*token/i.test(note)
  );
  const saved = savedPerTask(summary);
  const manualAvg = summary.manual.avgTokensPerTask;
  const savedPercent = saved !== null && manualAvg !== null && manualAvg > 0 ? Math.round(Math.abs(saved) / manualAvg * 100) : null;
  const savedLabel = saved !== null && saved < 0 ? t("auto.kpi.extraVsManual") : t("auto.kpi.savedVsManual");
  const savedHint = saved === null ? t("auto.kpi.noBaseline") : savedLabel + " " + formatTokens(Math.abs(saved)) + (savedPercent === null ? "" : " \xB7 " + String(savedPercent) + "%");
  const tokenHint = formatTokens(summary.auto.totalTokens) + " / " + formatTokens(summary.manual.totalTokens);
  const cards = variant === "overview" ? [
    {
      label: t("auto.compare.totalTokens"),
      value: formatTokens(summary.auto.totalTokens),
      hint: tokenHint + " \xB7 " + t("auto.kpi.autoManual"),
      help: t("overview.auto.help")
    },
    {
      label: t("auto.compare.calls"),
      value: formatExact(summary.auto.calls),
      hint: formatExact(summary.manual.calls) + " " + t("auto.mode.manual"),
      help: t("auto.compare.callsHelp")
    },
    {
      label: t("auto.compare.successRate"),
      value: summary.auto.successRate === null ? "\u2014" : formatRatio(summary.auto.successRate),
      hint: t("auto.compare.successHint"),
      help: t("auto.compare.successHint")
    },
    {
      label: t("auto.compare.avgTokensPerTask"),
      value: summary.auto.avgTokensPerTask === null ? "\u2014" : formatTokens(summary.auto.avgTokensPerTask),
      hint: savedHint,
      help: t("auto.kpi.savedHelp"),
      tone: saved !== null && saved < 0 ? "warn" : "default"
    }
  ] : [
    {
      label: t("auto.compare.totalTokens"),
      value: formatTokens(summary.auto.totalTokens),
      hint: tokenHint + " \xB7 " + t("auto.kpi.autoManual"),
      help: t("auto.compare.totalHelp")
    },
    {
      label: savedLabel,
      value: saved === null ? "\u2014" : formatTokens(Math.abs(saved)),
      hint: saved === null ? t("auto.kpi.noBaseline") : t("auto.compare.avgTokensPerTask") + " " + formatTokens(summary.auto.avgTokensPerTask) + " / " + formatTokens(summary.manual.avgTokensPerTask),
      tone: saved === null ? "default" : saved >= 0 ? "ok" : "warn",
      help: t("auto.kpi.savedHelp")
    },
    {
      label: t("auto.compare.calls"),
      value: formatExact(summary.auto.calls),
      hint: formatExact(summary.manual.calls) + " " + t("auto.mode.manual"),
      help: t("auto.compare.callsHelp")
    },
    {
      label: t("auto.compare.successRate"),
      value: summary.auto.successRate === null ? "\u2014" : formatRatio(summary.auto.successRate),
      hint: t("auto.compare.successHint"),
      help: t("auto.compare.successHint")
    }
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "tm-auto-panel", "data-variant": variant, children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "tm-cards tm-cards-4 tm-auto-kpis", children: cards.map((card) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      Card,
      {
        label: card.label,
        value: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tm-auto-kpi-value", children: card.value }),
        hint: card.hint,
        help: card.help,
        tone: card.tone === "ok" ? "ok" : card.tone === "warn" ? "warn" : "default"
      },
      card.label
    )) }),
    variant === "report" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "tm-auto-compare-block", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "tm-auto-block-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tm-auto-block-title", children: t("auto.compare.tableTitle") }),
        summary.estimates ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tm-auto-block-actions", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Pill, { tone: "warn", children: t("auto.compare.estimates") }) }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(AutoCompareTable, { summary })
    ] }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "tm-auto-effort-block", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "tm-auto-block-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tm-auto-block-title", children: t("auto.compare.effortDistribution") }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "tm-auto-block-actions tm-note", children: [
          formatExact(summary.auto.calls + summary.manual.calls),
          " ",
          t("common.callsShort")
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(EffortDistribution, { byEffort: summary.byEffort })
    ] }),
    variant === "report" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "tm-auto-footnote", children: [
      t("auto.compare.reasoningNote"),
      hostNotes.length > 0 ? " \xB7 " + hostNotes.join(" \xB7 ") : ""
    ] }) : null
  ] });
}
function AutoSummarySection({
  api,
  refreshTick,
  title,
  help,
  variant
}) {
  const t = useT();
  const resource = useResource((signal) => api.autoSummary(signal), [refreshTick], t);
  const summary = resource.data;
  const sub = summary ? formatExact(summary.decisions) + " " + t("auto.compare.decisionsUnit") + " \xB7 " + formatExact(summary.escalations) + " " + t("auto.compare.escalationsUnit") : void 0;
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Section, { title, help, sub, children: [
    resource.status === "loading" && summary === null ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Loading, {}) : null,
    resource.status === "error" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      Empty,
      {
        text: resource.error ?? t("auto.unavailable"),
        action: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Button, { size: "sm", onClick: resource.reload, children: t("common.retry") })
      }
    ) : null,
    summary ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(AutoSummaryBody, { summary, variant }) : null
  ] });
}
function shortSessionSuffix(sessionId) {
  return sessionId.length <= 6 ? sessionId : "\u2026" + sessionId.slice(-6);
}
function AutoDecisionHistory({ api, refreshTick }) {
  const t = useT();
  const resource = useResource(
    (signal) => api.autoDecisions({ limit: 20 }, signal),
    [refreshTick],
    t
  );
  const rows = resource.data ?? [];
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
    Section,
    {
      title: t("report.auto.historyTitle"),
      help: t("report.auto.historyHelp"),
      actions: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tm-auto-block-actions tm-note", children: formatExact(rows.length) }),
      children: [
        resource.status === "loading" && resource.data === null ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Loading, {}) : null,
        resource.status === "error" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          Empty,
          {
            text: resource.error ?? t("auto.unavailable"),
            action: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Button, { size: "sm", onClick: resource.reload, children: t("common.retry") })
          }
        ) : null,
        resource.status === "ready" && rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Empty, { text: t("auto.history.empty") }) : null,
        rows.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("ol", { className: "tm-auto-timeline", children: rows.map((row) => {
          const actionKey = "auto.action." + row.action;
          const actionText = t(actionKey);
          const fromCode = (row.fromEffort ?? "\u2014").toUpperCase();
          const toCode = row.toEffort.toUpperCase();
          return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("li", { className: "tm-auto-timeline-item", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("time", { className: "tm-auto-timeline-time", title: formatDateTime(row.ts), children: formatShortDateTime(row.ts) }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tm-auto-action tm-auto-action-" + row.action, children: actionText === actionKey ? row.action : actionText }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "tm-auto-effort-chip", title: formatExact(row.stage) + " \xB7 " + t("auto.history.stage"), children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: fromCode }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("i", { "aria-hidden": "true", children: "\u2192" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: toCode })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tm-auto-timeline-session", title: row.sessionId, children: shortSessionSuffix(row.sessionId) }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tm-auto-timeline-reason", title: row.reasons.join("\uFF1B"), children: row.reasons[0] ?? "\u2014" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              "span",
              {
                className: "tm-auto-applied" + (row.applied ? " is-on" : ""),
                title: row.applied ? t("auto.history.appliedYes") : t("auto.history.appliedNo"),
                "aria-label": row.applied ? t("auto.history.appliedYes") : t("auto.history.appliedNo"),
                children: row.applied ? "\u2713" : "\xB7"
              }
            )
          ] }, String(row.id));
        }) }) : null
      ]
    }
  );
}
function AutoOverviewSection({ api, refreshTick }) {
  const t = useT();
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
    AutoSummarySection,
    {
      api,
      refreshTick,
      title: t("overview.auto.title"),
      help: t("overview.auto.help"),
      variant: "overview"
    }
  );
}
function AutoReportSections({ api, refreshTick }) {
  const t = useT();
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      AutoSummarySection,
      {
        api,
        refreshTick,
        title: t("report.auto.title"),
        help: t("report.auto.help"),
        variant: "report"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(AutoDecisionHistory, { api, refreshTick })
  ] });
}

// src/client/benefit.tsx
var import_jsx_runtime10 = require("react/jsx-runtime");
function BenefitPanel({ api, sessionId }) {
  const t = useT();
  const resource = useResource(
    async (signal) => api.benefit(sessionId ?? null, signal),
    [sessionId],
    t
  );
  if (resource.status === "loading" && resource.data === null) return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Loading, {});
  if (resource.status === "error") return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ErrorBox, { message: resource.error ?? t("error.generic"), onRetry: resource.reload });
  const data = resource.data;
  if (!data) return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "tm-empty", children: t("benefit.unavailable") });
  const real = data.session;
  const corpus = data.corpus;
  const pct = (ratio) => (ratio * 100).toFixed(ratio < 1e-3 ? 4 : 2) + "%";
  const scenarioLabel = (scenario) => t(`benefitPage.scenario.${scenario}`);
  const scenarioBasis = (scenario) => t(`benefitPage.basis.${scenario}`);
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "tm-benefit", children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(Section, { title: t("benefitPage.real.title"), help: t("benefitPage.real.help"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "tm-metrics tm-metrics-5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Card, { label: t("benefitPage.real.sessionConsumed"), value: formatTokens(real.consumed) + " tok", help: t("benefitPage.real.sessionConsumedHelp", { consumed: formatExact(real.consumed), calls: formatExact(real.calls) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Card, { label: t("benefitPage.real.realSaved"), value: formatTokens(real.realSavedTokens), hint: t("benefitPage.real.compressionEvents", { count: real.compressionEvents }), help: t("benefitPage.real.realSavedHelp") }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Card, { label: t("benefitPage.real.input"), value: formatTokens(real.input), help: t("benefitPage.real.inputHelp") }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Card, { label: t("benefitPage.real.cacheRead"), value: formatTokens(real.cacheRead), help: t("benefitPage.real.cacheReadHelp") }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Card, { label: t("benefitPage.real.output"), value: formatTokens(real.output), help: t("benefitPage.real.outputHelp") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "tm-hint-line", children: t("benefitPage.real.corpusLine", {
        calls: formatExact(corpus.calls),
        consumed: formatTokens(corpus.consumed),
        saved: formatTokens(corpus.realSavedTokens),
        events: corpus.realSavedEvents,
        bytesEvents: corpus.bytesOnlyEvents,
        bytes: formatTokens(corpus.bytesOnlySavedBytes)
      }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(Section, { title: t("benefitPage.perMillion.title"), help: t("benefitPage.perMillion.help"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("table", { className: "tm-benefit-table", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: t("benefitPage.table.scenario") }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: t("benefitPage.table.basis") }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: t("benefitPage.table.savedPerM") }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: t("benefitPage.table.ratio") }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: t("benefitPage.table.cost") })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("tbody", { children: data.perMillion.map((row) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { children: scenarioLabel(row.scenario) }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { children: scenarioBasis(row.scenario) }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("td", { children: [
            formatTokens(row.savedTokens),
            " tok"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { children: pct(row.ratio) }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { children: t("benefitPage.money", { value: row.savedCostCny.toFixed(4) }) })
        ] }, row.scenario)) })
      ] }),
      data.scenarios.conservative.savedTokens === data.scenarios.optimistic.savedTokens ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "tm-hint-line", children: t("benefitPage.perMillion.same") }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "tm-hint-line", children: t("benefitPage.perMillion.factor", {
        ratio: corpus.tokensPerByte !== null ? corpus.tokensPerByte.toFixed(3) : "\u2014",
        events: corpus.realSavedEvents
      }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(Section, { title: t("benefitPage.projects.title"), help: t("benefitPage.projects.help"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("table", { className: "tm-benefit-table", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: t("benefitPage.projects.colScale") }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: t("benefitPage.table.basis") }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: t("benefitPage.projects.colBefore") }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: t("benefitPage.projects.colAfter") }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: t("benefitPage.projects.colNeutral") }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: t("benefitPage.projects.colOptimistic") })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("tbody", { children: data.projects.map((row) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { title: row.basisNote, children: row.label }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { children: t(row.basis === "real" ? "benefitPage.projects.basisReal" : "benefitPage.projects.basisExtrapolated") }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("td", { children: [
            formatTokens(row.baselineMin),
            "\u2013",
            formatTokens(row.baselineMax),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "tm-benefit-sub", children: t("benefitPage.projects.typical", { value: formatTokens(row.baselineTypical) }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("td", { children: [
            formatTokens(row.optimizedTypical),
            " tok"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("td", { children: [
            formatTokens(row.savedTypical),
            " tok",
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "tm-benefit-sub", children: t("benefitPage.projects.costSub", { value: row.savedCostCny.toFixed(2) }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("td", { className: "tm-benefit-good", children: [
            formatTokens(row.savedOptimistic),
            " tok",
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "tm-benefit-sub", children: t("benefitPage.projects.costSub", { value: row.savedOptimisticCostCny.toFixed(2) }) })
          ] })
        ] }, row.key)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "tm-hint-line", children: [
        t("benefitPage.projects.sources"),
        data.sources.map((source, index) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { children: [
          index > 0 ? t("benefitPage.projects.sourceSeparator") : "",
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { href: source.url, target: "_blank", rel: "noreferrer", children: source.title })
        ] }, source.url))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("ul", { className: "tm-benefit-assumptions", children: data.assumptions.map((line) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("li", { children: line }, line)) })
    ] })
  ] });
}

// src/client/overview.tsx
var import_jsx_runtime11 = require("react/jsx-runtime");
var RANGES = ["session", "task", "today", "all"];
var PANELS = ["auto", "benefit", "trend", "models", "projects", "tasks"];
function officialTotal(totals) {
  return totals.inputTokens + totals.cacheReadTokens + (totals.cacheWriteTokens ?? 0) + totals.outputTokens;
}
function usageHelp(label, totals, t) {
  return t("overviewPage.usageHelp", {
    label,
    input: formatExact(totals.inputTokens),
    cache: formatExact(totals.cacheReadTokens),
    output: formatExact(totals.outputTokens),
    total: formatExact(officialTotal(totals))
  });
}
function workspaceLabel(projectId, t) {
  if (!projectId || projectId === "unknown") return t("overviewPage.unknownDirectory");
  const segments = projectId.split(/[\\/]+/).filter(Boolean);
  return segments.length > 0 ? segments[segments.length - 1] : projectId;
}
function OverviewPage({
  api,
  refreshTick,
  onOpenReport,
  sessionLabel,
  sessionId
}) {
  const t = useT();
  const [days, setDays] = (0, import_react12.useState)("7");
  const [range, setRange] = (0, import_react12.useState)("session");
  const [panel, setPanel] = (0, import_react12.useState)("auto");
  const [trendOpen, setTrendOpen] = (0, import_react12.useState)(true);
  const resource = useResource(
    async (signal) => Promise.all([
      api.overview({ range: "today" }, signal),
      api.overview({ range: "session", sessionId }, signal),
      api.overview({ range: "task" }, signal),
      api.overview({ range: "all", days: Number(days) }, signal)
    ]).then(([today, session2, task, all]) => ({ today, session: session2, task, all })),
    [days, refreshTick, sessionId],
    t
  );
  if (resource.status === "loading" && resource.data === null) return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Loading, {});
  if (resource.status === "error") return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ErrorBox, { message: resource.error ?? t("error.generic"), onRetry: resource.reload });
  if (resource.data === null) return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Empty, { text: t("overview.empty") });
  const data = resource.data;
  const scoped = data[range];
  const rangeLabel = (value) => t(`overview.range.${value}`);
  const session = data.session.totals;
  const daily = data.all.daily;
  const dailyUsage = (point) => point.inputTokens + point.cacheReadTokens + (point.cacheWriteTokens ?? 0) + point.outputTokens;
  const trend = daily.map((point) => ({
    label: point.date.length >= 10 ? point.date.slice(5) : point.date,
    value: dailyUsage(point),
    tip: t("overviewPage.tip.tokens", { date: point.date, value: formatExact(dailyUsage(point)) })
  }));
  const calls = daily.map((point) => ({
    label: point.date.length >= 10 ? point.date.slice(5) : point.date,
    value: point.calls,
    tip: t("overviewPage.tip.calls", { date: point.date, value: formatExact(point.calls) })
  }));
  const models = data.all.models.filter((row) => row.totalTokens > 0).slice(0, 8).map((row) => ({ label: modelLabel(row.provider, row.model, t("common.unknown")), value: row.totalTokens }));
  const cacheHit = session.cacheReadTokens + session.inputTokens > 0 ? session.cacheReadTokens / (session.cacheReadTokens + session.inputTokens) : null;
  const hasPrice = scoped.priceConfigured;
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "tm-stack", children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "tm-metrics tm-metrics-10", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        Card,
        {
          label: sessionLabel ? t("overviewPage.sessionWithLabel", { label: sessionLabel }) : t("overview.range.session"),
          value: formatTokens(officialTotal(session)),
          help: usageHelp(t("overviewPage.help.sessionUsage", { name: sessionLabel ?? t("overviewPage.currentSessionFallback") }), session, t)
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Card, { label: t("overview.range.task"), value: formatTokens(officialTotal(data.task.totals)), help: usageHelp(t("overviewPage.help.taskUsage"), data.task.totals, t) }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Card, { label: t("overview.range.today"), value: formatTokens(officialTotal(data.today.totals)), help: usageHelp(t("overviewPage.help.todayUsage"), data.today.totals, t) }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Card, { label: t("overviewPage.label.allTime"), value: formatTokens(officialTotal(data.all.totals)), help: usageHelp(t("overviewPage.help.allTimeUsage"), data.all.totals, t) }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Card, { label: t("overviewPage.label.cacheHitRate"), value: formatRate(cacheHit), help: t("overviewPage.help.cacheHitRate") }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Card, { label: t("overviewPage.label.calls"), value: formatExact(scoped.calls), help: t("overviewPage.help.calls", { range: rangeLabel(range) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Card, { label: t("overviewPage.label.input"), value: formatTokens(session.inputTokens), help: t("overviewPage.help.input") }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Card, { label: t("overviewPage.label.cacheRead"), value: formatTokens(session.cacheReadTokens), help: t("overviewPage.help.cacheRead") }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Card, { label: t("overviewPage.label.output"), value: formatTokens(session.outputTokens), help: t("overviewPage.help.output") }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        Card,
        {
          label: t("overviewPage.label.cost"),
          value: hasPrice ? formatCost(scoped.cost, t("common.noPrice")) : t("common.noPrice"),
          tone: hasPrice ? "default" : "warn",
          help: t("overviewPage.help.cost")
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("section", { className: "tm-panel", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "tm-panel-tabs", role: "tablist", "aria-label": t("overviewPage.aria.panel"), children: [
        PANELS.map((id) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": panel === id,
            className: "tm-panel-tab" + (panel === id ? " is-active" : ""),
            onClick: () => setPanel(id),
            children: t(`overviewPage.panel.${id}`)
          },
          id
        )),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { className: "tm-row-end", children: [
          panel === "trend" ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            Chips,
            {
              value: days,
              ariaLabel: t("overviewPage.aria.days"),
              options: [{ value: "7", label: t("overviewPage.days.7") }, { value: "30", label: t("overviewPage.days.30") }],
              onChange: setDays
            }
          ) : null,
          panel === "projects" || panel === "tasks" ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            Chips,
            {
              value: range,
              ariaLabel: t("overviewPage.aria.range"),
              options: RANGES.map((value) => ({ value, label: rangeLabel(value) })),
              onChange: (value) => setRange(value)
            }
          ) : null,
          panel === "trend" ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", className: "tm-btn tm-btn-sm", onClick: () => setTrendOpen((value) => !value), children: trendOpen ? t("overviewPage.trend.collapse") : t("overviewPage.trend.expand") }) : null
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "tm-panel-body", children: [
        panel === "benefit" ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(BenefitPanel, { api, sessionId }) : null,
        panel === "auto" ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(AutoOverviewSection, { api, refreshTick }) : null,
        panel === "trend" ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "tm-trend-full", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "tm-trend-block", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "tm-trend-label", children: t("overviewPage.label.dailyTokens") }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(BarChart, { points: trend, format: formatTokens, height: trendOpen ? 220 : 150 })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "tm-trend-block", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "tm-trend-label", children: t("overviewPage.label.dailyCalls") }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(BarChart, { points: calls, format: formatExact, height: trendOpen ? 220 : 150 })
          ] })
        ] }) : null,
        panel === "models" ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "tm-panel-split", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Donut, { items: models, format: formatTokens }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            RankList,
            {
              rows: models.map((item) => ({ label: item.label, value: item.value, calls: 0 })),
              emptyText: t("overview.emptyRank")
            }
          )
        ] }) : null,
        panel === "projects" ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          RankList,
          {
            rows: data.all.projects.slice(0, 10).map((row) => ({ label: workspaceLabel(row.projectId, t), value: row.totalTokens, calls: row.calls })),
            emptyText: t("overview.emptyRank"),
            showCalls: true
          }
        ) : null,
        panel === "tasks" ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          RankList,
          {
            rows: scoped.topTasks.slice(0, 10).map((row) => ({
              label: taskLabel(row.taskName, row.taskId, t("common.unknown")),
              value: row.totalTokens,
              calls: row.calls,
              taskId: row.taskId
            })),
            emptyText: t("overview.emptyRank"),
            onOpen: onOpenReport,
            showCalls: true
          }
        ) : null
      ] })
    ] })
  ] });
}
function RankList({
  rows,
  emptyText,
  onOpen,
  showCalls
}) {
  const t = useT();
  if (rows.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Empty, { text: emptyText });
  const max = Math.max(...rows.map((row) => row.value), 1);
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "tm-rank tm-rank-wide", children: [
    rows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
      "div",
      {
        className: "tm-rank-row" + (onOpen && row.taskId ? " tm-clickable" : ""),
        onClick: onOpen && row.taskId ? () => onOpen(row.taskId) : void 0,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "tm-rank-name", title: row.label, children: row.label }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "tm-rank-bar", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "tm-rank-fill", "aria-hidden": "true", style: { width: Math.round(row.value / max * 100) + "%" } }) }),
          showCalls ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "tm-rank-value", children: t("overviewPage.callsSuffix", { value: formatExact(row.calls) }) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "tm-rank-value", children: formatTokens(row.value) })
        ]
      },
      row.taskId ?? row.label + String(index)
    )),
    showCalls ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "tm-rank-note", children: t("common.callsShort") }) : null
  ] });
}

// src/client/report.tsx
var import_jsx_runtime12 = require("react/jsx-runtime");
function severityTone(severity) {
  if (severity === "high") return "high";
  if (severity === "warn") return "warn";
  return "info";
}
function ReportPage({
  api,
  refreshTick,
  taskId,
  onSelectTask
}) {
  const t = useT();
  const tasksResource = useResource(
    (signal) => api.tasks({ limit: 50 }, signal),
    [refreshTick],
    t
  );
  const reportResource = useResource(
    (signal) => taskId ? api.taskReport(taskId, signal) : Promise.resolve(null),
    [taskId, refreshTick],
    t
  );
  const taskOptions = [{ value: "", label: t("report.pickTask") }].concat(
    (tasksResource.data?.rows ?? []).map((row) => ({
      value: row.id,
      label: taskLabel(row.taskName, row.id, t("common.untitled"))
    }))
  );
  const report = reportResource.data;
  const unknown = t("common.unknown");
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "tm-stack", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "tm-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "tm-label", children: t("report.taskLabel") }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
        Select,
        {
          value: taskId ?? "",
          ariaLabel: t("report.taskLabel"),
          options: taskOptions,
          onChange: (value) => onSelectTask(value)
        }
      ),
      report ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "tm-row-end tm-note", children: [
        report.task.projectId,
        " \xB7 ",
        formatDateTime(report.task.startedAt)
      ] }) : null
    ] }),
    reportResource.status === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Loading, {}) : null,
    reportResource.status === "error" ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ErrorBox, { message: reportResource.error ?? t("error.generic"), onRetry: reportResource.reload }) : null,
    !taskId ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "tm-report-scope-hint", children: t("report.auto.globalHint") }) : null,
    taskId && reportResource.status === "ready" && report === null ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Empty, { text: t("report.notFound") }) : null,
    report ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "tm-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "tm-section-title", children: taskLabel(report.task.taskName, report.task.id, t("common.untitled")) }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Pill, { tone: "info", children: taskTypeLabel(report.task.taskType, t) }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Pill, { children: t("status." + report.task.status) }),
        report.task.interference > 0 ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Pill, { tone: "warn", children: t("report.interference") }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "tm-cards tm-cards-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Card, { label: t("report.metrics.calls"), value: formatExact(report.metrics.calls) }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Card, { label: t("report.metrics.tokens"), value: formatTokens(report.metrics.buckets.totalTokens), hint: formatExact(report.metrics.buckets.totalTokens) }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Card, { label: t("report.metrics.cost"), value: formatCost(report.metrics.cost, t("common.noPrice")), tone: report.metrics.cost === null ? "warn" : "default" }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Card, { label: t("report.metrics.duration"), value: formatDuration(report.metrics.durationMs) }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Card, { label: t("report.metrics.steps"), value: formatExact(report.metrics.steps) }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Card, { label: t("report.metrics.toolCalls"), value: formatExact(report.metrics.toolCalls) }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Card, { label: t("report.percentile.calls"), value: formatPercentile(report.comparison.callsPercentile), help: t("report.help.percentile") }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Card, { label: t("report.percentile.tokens"), value: formatPercentile(report.comparison.tokensPercentile), help: t("report.help.percentile") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "tm-cols", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Section, { title: t("report.baselineTitle"), help: t("report.help.baseline"), children: report.baseline ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(BaselineTable, { baseline: report.baseline }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Empty, { text: t("report.baselineInsufficient") }) }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Section, { title: t("report.findings"), help: t("report.help.findings"), children: report.findings.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Empty, { text: t("report.noFindings") }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("ul", { className: "tm-findings", children: report.findings.map((finding, index) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("li", { className: "tm-finding", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "tm-finding-head", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Pill, { tone: severityTone(finding.severity), children: t("severity." + finding.severity) }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "tm-finding-kind", children: t("finding." + finding.kind) }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "tm-dim", children: formatDateTime(finding.createdAt) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "tm-finding-subject", children: finding.subject }),
          finding.detail ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "tm-finding-detail", children: finding.detail }) : null,
          finding.evidence ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "tm-finding-evidence tm-mono", children: finding.evidence }) : null
        ] }, finding.id !== void 0 ? String(finding.id) : finding.kind + ":" + String(index))) }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Section, { title: t("report.topCallsTitle"), help: t("report.help.topCalls"), children: report.topCalls.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Empty, { text: t("report.noCalls") }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "tm-tablewrap", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("table", { className: "tm-table", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", { children: t("calls.table.time") }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", { children: t("report.topCalls.turn") }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", { children: t("calls.table.model") }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", { className: "tm-num", children: t("calls.table.missInput") }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", { className: "tm-num", children: t("calls.table.cacheRead") }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", { className: "tm-num", children: t("calls.table.cacheWrite") }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", { className: "tm-num", children: t("calls.table.output") }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", { className: "tm-num", children: t("calls.table.total") }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", { className: "tm-num", children: t("calls.table.cost") }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", { children: t("report.topCalls.reason") })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("tbody", { children: report.topCalls.map((call) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { children: formatDateTime(call.ts) }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("td", { children: [
            String(call.turn),
            " / ",
            String(call.step)
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { children: modelLabel(null, call.model, unknown) }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { className: "tm-num", title: formatExact(call.buckets.inputTokens), children: formatTokens(call.buckets.inputTokens) }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { className: "tm-num", title: formatExact(call.buckets.cacheReadTokens), children: formatTokens(call.buckets.cacheReadTokens) }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { className: "tm-num", title: formatExact(call.buckets.cacheWriteTokens), children: formatTokens(call.buckets.cacheWriteTokens) }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { className: "tm-num", title: formatExact(call.buckets.outputTokens), children: formatTokens(call.buckets.outputTokens) }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { className: "tm-num", title: formatExact(call.buckets.totalTokens), children: formatTokens(call.buckets.totalTokens) }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { className: "tm-num", children: formatCost(call.cost, t("common.noPrice")) }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { title: call.reason, children: call.reason })
        ] }, String(call.id))) })
      ] }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Section, { title: t("report.suggestions"), help: t("report.help.suggestions"), children: report.suggestions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Empty, { text: t("report.noSuggestions") }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("ul", { className: "tm-suggestions", children: report.suggestions.map((suggestion, index) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("li", { children: suggestion }, String(index))) }) })
    ] }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(AutoReportSections, { api, refreshTick })
  ] });
}
function BaselineTable({ baseline }) {
  const t = useT();
  const noPrice = t("common.noPrice");
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("table", { className: "tm-table tm-table-plain", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("tr", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", { children: t("report.baseline.metric") }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", { className: "tm-num", children: t("report.baseline.median") }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", { className: "tm-num", children: t("report.baseline.p80") })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("tbody", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { children: t("report.metrics.calls") }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { className: "tm-num", children: baseline.medianCalls === null ? t("report.baselineInsufficientShort") : formatExact(baseline.medianCalls) }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { className: "tm-num", children: baseline.p80Calls === null ? t("report.baselineInsufficientShort") : formatExact(baseline.p80Calls) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { children: t("report.metrics.tokens") }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { className: "tm-num", children: baseline.medianTokens === null ? t("report.baselineInsufficientShort") : formatTokens(baseline.medianTokens) }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { className: "tm-num", children: baseline.p80Tokens === null ? t("report.baselineInsufficientShort") : formatTokens(baseline.p80Tokens) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { children: t("report.metrics.cost") }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { className: "tm-num", children: baseline.medianCost === null ? t("report.baselineInsufficientShort") : formatCost(baseline.medianCost, noPrice) }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { className: "tm-num", children: baseline.p80Cost === null ? t("report.baselineInsufficientShort") : formatCost(baseline.p80Cost, noPrice) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { children: t("report.baseline.samples") }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { className: "tm-num", colSpan: 2, children: formatExact(baseline.sampleCount) })
      ] })
    ] })
  ] });
}

// src/client/settings.tsx
var import_react13 = require("react");
var import_jsx_runtime13 = require("react/jsx-runtime");
var ANALYTICS_KEYS = Object.keys(DEFAULTS.analytics);
var THRESHOLD_KEYS = Object.keys(DEFAULTS.thresholds);
var EMPTY_PRICE_FORM = {
  provider: "",
  modelName: "",
  inputPrice: "",
  cacheReadPrice: "",
  cacheWritePrice: "",
  outputPrice: "",
  currency: "CNY",
  unitTokens: "1000000"
};
function readCompression(settings) {
  const raw = settings && typeof settings.compression === "object" && settings.compression !== null ? settings.compression : {};
  const defaults = CACHE_DEFAULTS;
  const pickNumber2 = (key, fallback) => {
    const value = raw[key];
    return typeof value === "number" && Number.isFinite(value) ? value : fallback;
  };
  const typesRaw = typeof raw.types === "object" && raw.types !== null ? raw.types : {};
  const types = {};
  for (const key of Object.keys(defaults.types)) {
    const value = typesRaw[key];
    types[key] = typeof value === "boolean" ? value : defaults.types[key] !== false;
  }
  return {
    mode: typeof raw.mode === "string" ? raw.mode : defaults.mode,
    minBytes: pickNumber2("minBytes", defaults.minBytes),
    selectiveBytes: pickNumber2("selectiveBytes", defaults.selectiveBytes),
    smartBytes: pickNumber2("smartBytes", defaults.smartBytes),
    maxBlobBytes: pickNumber2("maxBlobBytes", defaults.maxBlobBytes),
    maxCacheMB: pickNumber2("maxCacheMB", defaults.maxCacheMB),
    ttlDays: pickNumber2("ttlDays", defaults.ttlDays),
    headLines: pickNumber2("headLines", defaults.headLines),
    tailLines: pickNumber2("tailLines", defaults.tailLines),
    types
  };
}
function readContext(settings) {
  const raw = settings && typeof settings.context === "object" && settings.context !== null ? settings.context : {};
  const pick = (key, fallback) => {
    const value = raw[key];
    return typeof value === "number" && Number.isFinite(value) ? value : fallback;
  };
  const defaults = CONTEXT_DEFAULTS;
  return {
    mode: typeof raw.mode === "string" ? raw.mode : defaults.mode,
    minOccurrences: pick("minOccurrences", defaults.minOccurrences),
    minSurfaceNodes: pick("minSurfaceNodes", defaults.minSurfaceNodes),
    maxCandidates: pick("maxCandidates", defaults.maxCandidates),
    riskFactor: pick("riskFactor", defaults.riskFactor),
    assumedCacheReadRatio: pick("assumedCacheReadRatio", defaults.assumedCacheReadRatio)
  };
}
function toNumber2(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}
function SettingsPage({ api, refreshTick }) {
  const t = useT();
  const [settings, setSettings] = (0, import_react13.useState)(null);
  const [note, setNote] = (0, import_react13.useState)(null);
  const [priceVersion, setPriceVersion] = (0, import_react13.useState)(0);
  const [form, setForm] = (0, import_react13.useState)(EMPTY_PRICE_FORM);
  const [importNote, setImportNote] = (0, import_react13.useState)(null);
  const [cacheVersion, setCacheVersion] = (0, import_react13.useState)(0);
  const [verifyNote, setVerifyNote] = (0, import_react13.useState)(null);
  const [clearNote, setClearNote] = (0, import_react13.useState)(null);
  const mutation = useMutation(t);
  const settingsResource = useResource((signal) => api.settings(signal), [refreshTick], t);
  const pricesResource = useResource((signal) => api.prices(signal), [refreshTick, priceVersion], t);
  const cacheStatsResource = useResource((signal) => api.cacheStats(signal), [refreshTick, cacheVersion], t);
  (0, import_react13.useEffect)(() => {
    if (settingsResource.data) setSettings(settingsResource.data);
  }, [settingsResource.data]);
  (0, import_react13.useEffect)(() => {
    if (settingsResource.status === "error") setSettings(null);
  }, [settingsResource.status]);
  const save = (delta) => {
    void mutation.run(async () => {
      const next = await api.updateSettings(delta);
      setSettings(next);
      setNote(t("common.saved"));
    });
  };
  const analytics = settings?.analytics ?? DEFAULTS.analytics;
  const thresholds = settings?.thresholds ?? DEFAULTS.thresholds;
  const prices = pricesResource.data ?? [];
  const submitPrice = () => {
    if (!form.provider.trim() || !form.modelName.trim()) {
      setNote(t("settings.price.invalid"));
      return;
    }
    const payload = {
      provider: form.provider.trim(),
      modelName: form.modelName.trim(),
      inputPrice: toNumber2(form.inputPrice),
      cacheReadPrice: toNumber2(form.cacheReadPrice),
      cacheWritePrice: toNumber2(form.cacheWritePrice),
      outputPrice: toNumber2(form.outputPrice),
      currency: form.currency.trim() || "CNY",
      unitTokens: toNumber2(form.unitTokens) || 1e6
    };
    if (form.id !== void 0) payload.id = form.id;
    void mutation.run(async () => {
      await api.savePrice(payload);
      setPriceVersion((value) => value + 1);
      setForm(EMPTY_PRICE_FORM);
      setNote(t("common.saved"));
    });
  };
  const removePrice = (row) => {
    if (row.id === void 0) return;
    void mutation.run(async () => {
      await api.deletePrice(row.id);
      setPriceVersion((value) => value + 1);
      setNote(t("common.saved"));
    });
  };
  const runImport = () => {
    setImportNote(null);
    void mutation.run(async () => {
      const result = await api.runImport({ mode: "projcache", limit: 500 });
      const sessions = typeof result.sessions === "number" ? result.sessions : 0;
      const calls = typeof result.calls === "number" ? result.calls : 0;
      setImportNote(t("settings.import.result") + " \xB7 " + String(sessions) + " " + t("common.sessions") + " / " + String(calls) + " " + t("common.callsShort"));
      setPriceVersion((value) => value + 1);
    });
  };
  const resetSettings = () => {
    const confirmed = typeof window !== "undefined" && typeof window.confirm === "function" ? window.confirm(t("settings.resetConfirm")) : true;
    if (!confirmed) return;
    void mutation.run(async () => {
      const next = await api.resetSettings();
      setSettings(next);
      setNote(t("common.saved"));
    });
  };
  const compression = readCompression(settings);
  const context = readContext(settings);
  const cacheStats = cacheStatsResource.data;
  const saveCompression = (patch) => save({ compression: patch });
  const saveContext = (patch) => save({ context: patch });
  const runVerify = () => {
    setVerifyNote(null);
    void mutation.run(async () => {
      const result = await api.cacheVerify();
      setVerifyNote(
        t("settings.compression.verifyMissing") + " " + String(result.missingFiles) + " \xB7 " + t("settings.compression.verifyOrphan") + " " + String(result.orphanFiles) + " \xB7 " + t("settings.compression.verifyMismatch") + " " + String(result.hashMismatch)
      );
      setCacheVersion((value) => value + 1);
    });
  };
  const runClear = () => {
    const confirmed = typeof window !== "undefined" && typeof window.confirm === "function" ? window.confirm(t("settings.compression.clearConfirm")) : true;
    if (!confirmed) return;
    setClearNote(null);
    void mutation.run(async () => {
      const result = await api.cacheClear();
      setClearNote(
        t("settings.compression.cleared") + " \xB7 " + String(result.removed) + " \xB7 " + formatBytes(result.freedBytes)
      );
      setCacheVersion((value) => value + 1);
    });
  };
  const saveStatus = mutation.pending ? t("common.saving") : note;
  if (settingsResource.status === "loading" && settings === null) return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Loading, {});
  if (settingsResource.status === "error") {
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(ErrorBox, { message: settingsResource.error ?? t("error.generic"), onRetry: settingsResource.reload });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-stack", children: [
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-label", children: t("settings.savedState") }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: mutation.error ? "tm-err" : "tm-dim", children: mutation.error ?? saveStatus ?? t("settings.notChanged") }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "tm-row-end", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("a", { className: "tm-btn", href: api.exportCallsUrl({}), download: exportFileName(), children: t("settings.export") }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Button, { variant: "danger", onClick: resetSettings, disabled: mutation.pending, children: t("settings.reset") })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-cols", children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Section, { title: t("settings.section.capture"), help: t("settings.help.capture"), children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          Switch,
          {
            checked: Boolean(settings?.enabled ?? DEFAULTS.enabled),
            label: t("settings.enabled"),
            onChange: (value) => save({ enabled: value })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          Switch,
          {
            checked: Boolean(settings?.observeOnly ?? DEFAULTS.observeOnly),
            label: t("settings.observeOnly"),
            onChange: (value) => save({ observeOnly: value })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          Switch,
          {
            checked: Boolean(settings?.alertOnly ?? DEFAULTS.alertOnly),
            label: t("settings.alertOnly"),
            onChange: (value) => save({ alertOnly: value })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-field-label", children: t("settings.evidenceTextLimit") }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
            Input,
            {
              type: "number",
              ariaLabel: t("settings.evidenceTextLimit"),
              className: "tm-input-mid",
              value: String(settings?.evidenceTextLimit ?? DEFAULTS.evidenceTextLimit),
              onChange: (value) => save({ evidenceTextLimit: Math.max(0, Math.round(toNumber2(value))) })
            }
          )
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Section, { title: t("settings.section.analytics"), help: t("settings.help.analytics"), children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "tm-toggles", children: ANALYTICS_KEYS.map((key) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
        Switch,
        {
          checked: analytics[key] !== false,
          label: t("settings.analytics." + key),
          onChange: (value) => save({ analytics: { [key]: value } })
        },
        key
      )) }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Section, { title: t("settings.section.thresholds"), help: t("settings.help.thresholds"), children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "tm-form-grid-6", children: THRESHOLD_KEYS.map((key) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-field", children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-field-label", children: t("settings.thresholds." + key) }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
        Input,
        {
          type: "number",
          step: 0.1,
          ariaLabel: t("settings.thresholds." + key),
          value: String(thresholds[key] ?? ""),
          onChange: (value) => save({ thresholds: { [key]: toNumber2(value) } })
        }
      )
    ] }, key)) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(AutoSettingsSection, { settings, save }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
      Section,
      {
        title: t("settings.section.prices"),
        help: t("settings.help.prices"),
        actions: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-note", children: prices.length + " " + t("common.rows") }),
        children: [
          pricesResource.status === "loading" && pricesResource.data === null ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Loading, {}) : null,
          pricesResource.status === "error" ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(ErrorBox, { message: pricesResource.error ?? t("error.generic"), onRetry: pricesResource.reload }) : null,
          pricesResource.status === "ready" && prices.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Empty, { text: t("settings.pricesEmpty") }) : null,
          prices.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "tm-tablewrap", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("table", { className: "tm-table", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("tr", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("th", { children: t("settings.price.provider") }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("th", { children: t("settings.price.model") }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("th", { className: "tm-num", children: t("settings.price.input") }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("th", { className: "tm-num", children: t("settings.price.cacheRead") }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("th", { className: "tm-num", children: t("settings.price.cacheWrite") }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("th", { className: "tm-num", children: t("settings.price.output") }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("th", { children: t("settings.price.currency") }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("th", { className: "tm-num", children: t("settings.price.unitTokens") }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("th", { children: t("settings.price.effectiveAt") }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("th", { children: t("settings.price.actions") })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("tbody", { children: prices.map((row) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("tr", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("td", { children: row.provider }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("td", { children: row.modelName }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("td", { className: "tm-num", children: String(row.inputPrice) }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("td", { className: "tm-num", children: String(row.cacheReadPrice) }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("td", { className: "tm-num", children: String(row.cacheWritePrice) }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("td", { className: "tm-num", children: String(row.outputPrice) }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("td", { children: row.currency }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("td", { className: "tm-num", children: String(row.unitTokens) }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("td", { children: formatDateTime(row.effectiveAt) }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "tm-row", children: [
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                  Button,
                  {
                    size: "sm",
                    onClick: () => setForm({
                      id: row.id,
                      provider: row.provider,
                      modelName: row.modelName,
                      inputPrice: String(row.inputPrice),
                      cacheReadPrice: String(row.cacheReadPrice),
                      cacheWritePrice: String(row.cacheWritePrice),
                      outputPrice: String(row.outputPrice),
                      currency: row.currency,
                      unitTokens: String(row.unitTokens)
                    }),
                    children: t("common.edit")
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Button, { size: "sm", variant: "danger", onClick: () => removePrice(row), children: t("common.delete") })
              ] }) })
            ] }, row.id !== void 0 ? String(row.id) : row.provider + "/" + row.modelName)) })
          ] }) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-price-form", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-field", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-field-label", children: t("settings.price.provider") }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Input, { ariaLabel: t("settings.price.provider"), value: form.provider, onChange: (value) => setForm({ ...form, provider: value }), placeholder: "deepseek" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-field", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-field-label", children: t("settings.price.model") }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Input, { ariaLabel: t("settings.price.model"), value: form.modelName, onChange: (value) => setForm({ ...form, modelName: value }) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-field", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-field-label", children: t("settings.price.input") }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Input, { type: "number", step: 1e-4, ariaLabel: t("settings.price.input"), value: form.inputPrice, onChange: (value) => setForm({ ...form, inputPrice: value }) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-field", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-field-label", children: t("settings.price.cacheRead") }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Input, { type: "number", step: 1e-4, ariaLabel: t("settings.price.cacheRead"), value: form.cacheReadPrice, onChange: (value) => setForm({ ...form, cacheReadPrice: value }) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-field", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-field-label", children: t("settings.price.cacheWrite") }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Input, { type: "number", step: 1e-4, ariaLabel: t("settings.price.cacheWrite"), value: form.cacheWritePrice, onChange: (value) => setForm({ ...form, cacheWritePrice: value }) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-field", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-field-label", children: t("settings.price.output") }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Input, { type: "number", step: 1e-4, ariaLabel: t("settings.price.output"), value: form.outputPrice, onChange: (value) => setForm({ ...form, outputPrice: value }) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-field", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-field-label", children: t("settings.price.currency") }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                Select,
                {
                  value: form.currency,
                  ariaLabel: t("settings.price.currency"),
                  options: [{ value: "CNY", label: "CNY" }, { value: "USD", label: "USD" }],
                  onChange: (value) => setForm({ ...form, currency: value })
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-field", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-field-label", children: t("settings.price.unitTokens") }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Input, { type: "number", step: 1e3, ariaLabel: t("settings.price.unitTokens"), value: form.unitTokens, onChange: (value) => setForm({ ...form, unitTokens: value }) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-row", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Button, { variant: "primary", onClick: submitPrice, disabled: mutation.pending, children: form.id !== void 0 ? t("common.save") : t("settings.price.add") }),
              form.id !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Button, { onClick: () => setForm(EMPTY_PRICE_FORM), children: t("common.cancel") }) : null
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Section, { title: t("settings.section.compression"), help: t("settings.help.compression"), children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-label", children: t("settings.compression.mode") }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          Chips,
          {
            value: compression.mode,
            ariaLabel: t("settings.compression.mode"),
            options: CACHE_MODES.map((mode) => ({ value: mode, label: t("cache.mode." + mode) })),
            onChange: (value) => saveCompression({ mode: value })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-row-end " + (cacheStatsResource.status === "error" ? "tm-err" : "tm-note"), children: cacheStatsResource.status === "error" ? cacheStatsResource.error ?? t("error.generic") : cacheStats ? t("settings.compression.blobs") + " " + String(cacheStats.blobs) + " \xB7 " + t("settings.compression.usage") + " " + formatBytes(cacheStats.usageBytes) + " \xB7 " + t("settings.compression.missing") + " " + String(cacheStats.missingBlobs) : t("settings.compression.statsIdle") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-form-grid-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-field-label", children: t("settings.compression.minBytes") }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
            Input,
            {
              type: "number",
              step: 256,
              ariaLabel: t("settings.compression.minBytes"),
              value: String(compression.minBytes),
              onChange: (value) => saveCompression({ minBytes: Math.max(0, Math.round(toNumber2(value))) })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-field-label", children: t("settings.compression.selectiveBytes") }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
            Input,
            {
              type: "number",
              step: 1024,
              ariaLabel: t("settings.compression.selectiveBytes"),
              value: String(compression.selectiveBytes),
              onChange: (value) => saveCompression({ selectiveBytes: Math.max(0, Math.round(toNumber2(value))) })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-field-label", children: t("settings.compression.smartBytes") }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
            Input,
            {
              type: "number",
              step: 1024,
              ariaLabel: t("settings.compression.smartBytes"),
              value: String(compression.smartBytes),
              onChange: (value) => saveCompression({ smartBytes: Math.max(0, Math.round(toNumber2(value))) })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-field-label", children: t("settings.compression.maxCacheMB") }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
            Input,
            {
              type: "number",
              step: 16,
              ariaLabel: t("settings.compression.maxCacheMB"),
              value: String(compression.maxCacheMB),
              onChange: (value) => saveCompression({ maxCacheMB: Math.max(0, Math.round(toNumber2(value))) })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-field-label", children: t("settings.compression.ttlDays") }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
            Input,
            {
              type: "number",
              step: 1,
              ariaLabel: t("settings.compression.ttlDays"),
              value: String(compression.ttlDays),
              onChange: (value) => saveCompression({ ttlDays: Math.max(0, Math.round(toNumber2(value))) })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "tm-toggles", children: Object.keys(CACHE_DEFAULTS.types).map((contentType) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
        Switch,
        {
          checked: compression.types[contentType] !== false,
          label: t("settings.compression.type." + contentType),
          onChange: (value) => saveCompression({ types: { [contentType]: value } })
        },
        contentType
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Button, { onClick: runVerify, disabled: mutation.pending, children: t("settings.compression.verify") }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Button, { variant: "danger", onClick: runClear, disabled: mutation.pending, children: t("settings.compression.clear") }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-row-end " + (cacheStatsResource.status === "error" ? "tm-err" : "tm-note"), children: clearNote ?? verifyNote ?? t("settings.compression.storageIdle") })
      ] })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Section, { title: t("settings.section.context"), help: t("settings.help.context"), children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-label", children: t("settings.context.mode") }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          Chips,
          {
            value: context.mode,
            ariaLabel: t("settings.context.mode"),
            options: CONTEXT_MODES.map((mode) => ({ value: mode, label: t("context.mode." + mode) })),
            onChange: (value) => saveContext({ mode: value })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-row-end tm-note", children: t("settings.context.modeNote") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-form-grid-6", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-field-label", children: t("settings.context.minOccurrences") }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
            Input,
            {
              type: "number",
              step: 1,
              ariaLabel: t("settings.context.minOccurrences"),
              value: String(context.minOccurrences),
              onChange: (value) => saveContext({ minOccurrences: Math.max(1, Math.round(toNumber2(value))) })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-field-label", children: t("settings.context.minSurfaceNodes") }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
            Input,
            {
              type: "number",
              step: 1,
              ariaLabel: t("settings.context.minSurfaceNodes"),
              value: String(context.minSurfaceNodes),
              onChange: (value) => saveContext({ minSurfaceNodes: Math.max(0, Math.round(toNumber2(value))) })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-field-label", children: t("settings.context.maxCandidates") }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
            Input,
            {
              type: "number",
              step: 5,
              ariaLabel: t("settings.context.maxCandidates"),
              value: String(context.maxCandidates),
              onChange: (value) => saveContext({ maxCandidates: Math.max(1, Math.round(toNumber2(value))) })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-field-label", children: t("settings.context.riskFactor") }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
            Input,
            {
              type: "number",
              step: 0.1,
              ariaLabel: t("settings.context.riskFactor"),
              value: String(context.riskFactor),
              onChange: (value) => saveContext({ riskFactor: toNumber2(value) })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-field-label", children: t("settings.context.assumedCacheReadRatio") }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
            Input,
            {
              type: "number",
              step: 0.01,
              ariaLabel: t("settings.context.assumedCacheReadRatio"),
              value: String(context.assumedCacheReadRatio),
              onChange: (value) => saveContext({ assumedCacheReadRatio: toNumber2(value) })
            }
          )
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Section, { title: t("settings.section.data"), help: t("settings.help.data"), children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "tm-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Button, { onClick: runImport, disabled: mutation.pending, children: t("settings.import.button") }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("a", { className: "tm-btn", href: api.exportCallsUrl({}), download: exportFileName(), children: t("settings.export") }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tm-row-end tm-note", children: importNote ?? t("settings.import.idle") })
    ] }) })
  ] });
}

// src/client/tasks.tsx
var import_react16 = require("react");

// src/client/projects.tsx
var import_react14 = require("react");
var import_jsx_runtime14 = require("react/jsx-runtime");
function emptySections() {
  const out = {};
  for (const section of PROJECT_SUMMARY_SECTIONS) out[section] = "";
  return out;
}
function summaryHasContent(values) {
  return PROJECT_SUMMARY_SECTIONS.some((section) => (values[section] ?? "").trim().length > 0);
}
function ProjectsView({ api, refreshTick }) {
  const t = useT();
  const [selected, setSelected] = (0, import_react14.useState)(null);
  const [version, setVersion] = (0, import_react14.useState)(0);
  const listResource = useResource(
    (signal) => api.projectsList(signal),
    [refreshTick, version],
    t
  );
  const projects = listResource.data ?? [];
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "tm-stack", children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "tm-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "tm-label", children: t("projects.title") }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Help, { text: t("projects.help.list"), label: t("common.help") }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "tm-row-end tm-pager", children: [
        projects.length,
        " ",
        t("common.rows"),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Button, { size: "sm", onClick: listResource.reload, children: t("common.refresh") })
      ] })
    ] }),
    listResource.status === "loading" && listResource.data === null ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Loading, {}) : null,
    listResource.status === "error" ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(ErrorBox, { message: listResource.error ?? t("error.generic"), onRetry: listResource.reload }) : null,
    listResource.status === "ready" && projects.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Empty, { text: t("projects.empty") }) : null,
    projects.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "tm-tablewrap", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("table", { className: "tm-table", children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("th", { children: t("projects.table.project") }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("th", { className: "tm-num", children: t("projects.table.sessions") }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("th", { className: "tm-num", children: t("projects.table.tasks") }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("th", { className: "tm-num", children: t("projects.table.calls") }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("th", { className: "tm-num", children: t("projects.table.tokens") }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("th", { className: "tm-num", children: t("projects.table.cost") }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("th", { children: t("projects.table.lastActivity") }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("th", { children: t("projects.table.summary") })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("tbody", { children: projects.map((project) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
        "tr",
        {
          className: "tm-clickable" + (project.projectId === selected ? " tm-selected" : ""),
          title: t("projects.open"),
          onClick: () => setSelected(project.projectId),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("td", { title: project.projectId, children: project.projectId }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("td", { className: "tm-num", children: formatExact(project.sessions) }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("td", { className: "tm-num", children: formatExact(project.tasks) }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("td", { className: "tm-num", children: formatExact(project.calls) }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("td", { className: "tm-num", children: formatTokens(project.totalTokens) }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("td", { className: "tm-num", children: formatCost(project.cost, t("common.noPrice")) }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("td", { children: project.lastActivity === null ? "\u2014" : formatDateTime(project.lastActivity) }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("td", { children: project.hasSummary ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Pill, { tone: "ok", children: t("projects.summary.saved") }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Pill, { children: t("projects.summary.none") }) })
          ]
        },
        project.projectId
      )) })
    ] }) }) : null,
    selected ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
      ProjectSummaryDrawer,
      {
        api,
        projectId: selected,
        onClose: () => setSelected(null),
        onSaved: () => setVersion((value) => value + 1)
      }
    ) : null
  ] });
}
function ProjectSummaryDrawer({
  api,
  projectId,
  onClose,
  onSaved
}) {
  const t = useT();
  const mutation = useMutation(t);
  const [version, setVersion] = (0, import_react14.useState)(0);
  const [draft, setDraft] = (0, import_react14.useState)(emptySections);
  const [baseline, setBaseline] = (0, import_react14.useState)(emptySections);
  const [note, setNote] = (0, import_react14.useState)(null);
  const [showSuggestions, setShowSuggestions] = (0, import_react14.useState)(false);
  const resource = useResource(
    (signal) => api.projectSummary(projectId, signal),
    [projectId, version],
    t
  );
  const bundle = resource.data;
  const record = bundle?.record ?? null;
  (0, import_react14.useEffect)(() => {
    if (!bundle) return;
    const saved = emptySections();
    if (bundle.record) {
      for (const section of PROJECT_SUMMARY_SECTIONS) {
        const value = bundle.record.summary[section];
        saved[section] = typeof value === "string" ? value : "";
      }
    } else {
      for (const section of PROJECT_SUMMARY_SECTIONS) {
        const value = bundle.draft[section];
        saved[section] = typeof value === "string" ? value : "";
      }
    }
    setDraft(saved);
    setBaseline(saved);
  }, [bundle]);
  (0, import_react14.useEffect)(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);
  const dirty = PROJECT_SUMMARY_SECTIONS.some((section) => (draft[section] ?? "") !== (baseline[section] ?? ""));
  const draftSuggestions = bundle ? PROJECT_SUMMARY_SECTIONS.filter((section) => {
    const suggestion = bundle.draft[section];
    if (typeof suggestion !== "string" || suggestion.trim().length === 0) return false;
    return suggestion !== (baseline[section] ?? "");
  }) : [];
  const save = () => {
    void mutation.run(async () => {
      const saved = await api.updateProjectSummary(projectId, draft);
      setNote(t("projects.editor.savedNote") + " v" + String(saved.version));
      setVersion((value) => value + 1);
      onSaved();
    });
  };
  const applySuggestions = () => {
    if (!bundle) return;
    const next = { ...draft };
    for (const section of PROJECT_SUMMARY_SECTIONS) {
      const suggestion = bundle.draft[section];
      if (typeof suggestion === "string" && suggestion.length > 0 && suggestion !== (baseline[section] ?? "")) {
        next[section] = suggestion;
      }
    }
    setDraft(next);
  };
  const runExport = (format) => {
    void mutation.run(async () => {
      const payload = await api.exportProject(projectId, format);
      downloadText(payload.filename, payload.contentType, payload.content);
      setNote(payload.filename);
    });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "tm-drawer-backdrop", role: "presentation", onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
    "aside",
    {
      className: "tm-drawer tm-drawer-wide",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": t("projects.editor.title"),
      onClick: (event) => event.stopPropagation(),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("header", { className: "tm-drawer-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "tm-section-title", children: [
            t("projects.editor.title"),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Help, { text: t("projects.editor.help"), label: t("common.help") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "tm-row-end", children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Button, { size: "sm", onClick: () => runExport("json"), disabled: mutation.pending, children: "JSON" }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Button, { size: "sm", onClick: () => runExport("markdown"), disabled: mutation.pending, children: "Markdown" }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Button, { size: "sm", onClick: onClose, children: t("projects.editor.close") })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "tm-drawer-body", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "tm-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "tm-mono", title: projectId, children: truncate(projectId, 60) }),
            record ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(Pill, { tone: "ok", children: [
              t("projects.summary.saved"),
              " v",
              String(record.version)
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Pill, { children: t("projects.summary.draft") }),
            record ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "tm-note", children: formatDateTime(record.updatedAt) }) : null,
            draftSuggestions.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Button, { size: "sm", onClick: () => setShowSuggestions((value) => !value), children: t("projects.editor.draftSuggestions") + " " + String(draftSuggestions.length) }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "tm-row-end tm-note", children: mutation.error ?? note ?? (dirty ? t("taskdetail.unsaved") : "") })
          ] }),
          resource.status === "loading" && bundle === null ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Loading, {}) : null,
          resource.status === "error" ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(ErrorBox, { message: resource.error ?? t("error.generic"), onRetry: resource.reload }) : null,
          bundle ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
            !record && summaryHasContent(bundle.draft) ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "tm-note", children: t("projects.editor.draftHint") }) : null,
            showSuggestions && draftSuggestions.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
              Section,
              {
                title: t("projects.editor.draftSuggestions"),
                help: t("projects.editor.helpDraft"),
                actions: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Button, { size: "sm", onClick: applySuggestions, children: t("projects.editor.applyDraft") }),
                children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("ul", { className: "tm-suggestions", children: draftSuggestions.map((section) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("li", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "tm-finding-kind", children: t("projects.section." + section) }),
                  ":",
                  " ",
                  truncate(bundle.draft[section] ?? "", 220)
                ] }, section)) })
              }
            ) : null,
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "tm-summary-grid", children: PROJECT_SUMMARY_SECTIONS.map((section) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("label", { className: "tm-field tm-summary-field", children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "tm-field-label", children: [
                t("projects.section." + section),
                !record && (draft[section] ?? "").trim().length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "tm-dim", children: [
                  " \xB7 ",
                  t("projects.summary.draft")
                ] }) : null
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
                Textarea,
                {
                  ariaLabel: t("projects.section." + section),
                  rows: 4,
                  value: draft[section] ?? "",
                  onChange: (value) => setDraft({ ...draft, [section]: value })
                }
              )
            ] }, section)) })
          ] }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("footer", { className: "tm-drawer-foot", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "tm-row-end", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Button, { size: "sm", variant: "primary", onClick: save, disabled: mutation.pending || !dirty, children: t("projects.editor.save") }) }) })
      ]
    }
  ) });
}

// src/client/task-detail.tsx
var import_react15 = require("react");
var import_jsx_runtime15 = require("react/jsx-runtime");
function severityTone2(severity) {
  if (severity === "high") return "high";
  if (severity === "warn") return "warn";
  return "info";
}
function emptySummary() {
  const out = {};
  for (const field of TASK_SUMMARY_FIELDS) out[field] = "";
  return out;
}
function TaskDetailDrawer({
  api,
  taskId,
  onClose,
  onChanged,
  onOpenReport
}) {
  const t = useT();
  const mutation = useMutation(t);
  const [version, setVersion] = (0, import_react15.useState)(0);
  const [name, setName] = (0, import_react15.useState)("");
  const [summary, setSummary] = (0, import_react15.useState)(emptySummary);
  const [note, setNote] = (0, import_react15.useState)(null);
  const resource = useResource(
    (signal) => api.taskDetail(taskId, signal),
    [taskId, version],
    t
  );
  const detail = resource.data;
  const noPrice = t("common.noPrice");
  (0, import_react15.useEffect)(() => {
    if (!detail) return;
    setName(detail.task.taskName);
    const next = emptySummary();
    for (const field of TASK_SUMMARY_FIELDS) {
      const value = detail.summary[field];
      next[field] = typeof value === "string" ? value : value === void 0 || value === null ? "" : String(value);
    }
    setSummary(next);
  }, [detail]);
  (0, import_react15.useEffect)(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);
  const refreshAll = () => {
    setVersion((value) => value + 1);
    onChanged();
  };
  const saveName = () => {
    const value = name.trim();
    if (!value) {
      setNote(t("tasks.nameEmpty"));
      return;
    }
    void mutation.run(async () => {
      await api.updateTask(taskId, { taskName: value });
      setNote(t("common.saved"));
      refreshAll();
    });
  };
  const patchTask = (patch) => {
    void mutation.run(async () => {
      await api.updateTask(taskId, patch);
      refreshAll();
    });
  };
  const saveSummary = () => {
    void mutation.run(async () => {
      await api.updateTaskSummary(taskId, summary);
      setNote(t("taskdetail.saved"));
      refreshAll();
    });
  };
  const runExport = (format) => {
    void mutation.run(async () => {
      const payload = await api.exportTask(taskId, format);
      downloadText(payload.filename, payload.contentType, payload.content);
      setNote(payload.filename);
    });
  };
  const dirty = detail !== null && TASK_SUMMARY_FIELDS.some((field) => {
    const saved = detail.summary[field];
    const savedText = typeof saved === "string" ? saved : saved === void 0 || saved === null ? "" : String(saved);
    return (summary[field] ?? "") !== savedText;
  });
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "tm-drawer-backdrop", role: "presentation", onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
    "aside",
    {
      className: "tm-drawer tm-drawer-wide",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": t("taskdetail.title"),
      onClick: (event) => event.stopPropagation(),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("header", { className: "tm-drawer-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "tm-section-title", children: [
            t("taskdetail.title"),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Help, { text: t("taskdetail.help"), label: t("common.help") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "tm-row-end", children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Button, { size: "sm", onClick: () => onOpenReport(taskId), children: t("taskdetail.openReport") }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Button, { size: "sm", onClick: onClose, children: t("taskdetail.close") })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "tm-drawer-body", children: [
          resource.status === "loading" && detail === null ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Loading, {}) : null,
          resource.status === "error" ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(ErrorBox, { message: resource.error ?? t("error.generic"), onRetry: resource.reload }) : null,
          resource.status === "ready" && detail === null ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Empty, { text: t("taskdetail.notFound") }) : null,
          detail ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "tm-row", children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
                Input,
                {
                  ariaLabel: t("taskdetail.name"),
                  className: "tm-input-mid",
                  value: name,
                  onChange: setName
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Button, { size: "sm", onClick: saveName, disabled: mutation.pending, children: t("common.save") }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
                Select,
                {
                  value: detail.task.taskType,
                  ariaLabel: t("tasks.table.type"),
                  options: TASK_TYPES.map((value) => ({ value, label: taskTypeLabel(value, t) })),
                  onChange: (value) => patchTask({ taskType: value, taskTypeSource: "manual" })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
                Select,
                {
                  value: detail.task.status,
                  ariaLabel: t("tasks.table.status"),
                  options: TASK_STATUSES.map((value) => ({ value, label: t("status." + value) })),
                  onChange: (value) => patchTask({ status: value })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "tm-row-end tm-note", children: mutation.error ?? note ?? "" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "tm-cards tm-cards-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Card, { label: t("taskdetail.metrics.calls"), value: formatExact(detail.metrics.calls) }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Card, { label: t("taskdetail.metrics.total"), value: formatTokens(detail.metrics.totalTokens), hint: formatExact(detail.metrics.totalTokens) }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
                Card,
                {
                  label: t("taskdetail.metrics.cost"),
                  value: formatCost(detail.metrics.cost, noPrice),
                  tone: detail.metrics.cost === null ? "warn" : "default"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Card, { label: t("taskdetail.metrics.duration"), value: formatDuration(detail.metrics.durationMs) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "tm-cards tm-cards-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Card, { label: t("taskdetail.buckets.missInput"), value: formatTokens(detail.metrics.inputTokens) }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Card, { label: t("taskdetail.buckets.cacheRead"), value: formatTokens(detail.metrics.cacheReadTokens) }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Card, { label: t("taskdetail.buckets.cacheWrite"), value: formatTokens(detail.metrics.cacheWriteTokens) }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Card, { label: t("taskdetail.buckets.output"), value: formatTokens(detail.metrics.outputTokens) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
              Section,
              {
                title: t("taskdetail.summary"),
                help: t("taskdetail.summaryHelp"),
                actions: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "tm-row", children: [
                  detail.summaryEdited ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Pill, { tone: "info", children: t("taskdetail.edited") }) : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Pill, { children: t("taskdetail.autoDraft") }),
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "tm-note", children: dirty ? t("taskdetail.unsaved") : t("taskdetail.savedState") }),
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Button, { size: "sm", variant: "primary", onClick: saveSummary, disabled: mutation.pending || !dirty, children: t("taskdetail.saveSummary") })
                ] }),
                children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "tm-summary-grid", children: TASK_SUMMARY_FIELDS.map((field) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("label", { className: "tm-field tm-summary-field", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "tm-field-label", children: t("summary.task." + field) }),
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
                    Textarea,
                    {
                      ariaLabel: t("summary.task." + field),
                      rows: field === "tokenStats" || field === "nextSteps" ? 2 : 3,
                      value: summary[field] ?? "",
                      onChange: (value) => setSummary({ ...summary, [field]: value })
                    }
                  )
                ] }, field)) })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Section, { title: t("taskdetail.writesTitle"), help: t("taskdetail.helpWrites"), sub: detail.metrics.toolCalls + " " + t("taskdetail.toolCalls"), children: detail.writes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Empty, { text: t("taskdetail.emptyWrites") }) : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "tm-tablewrap", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("table", { className: "tm-table", children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("tr", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", { children: t("taskdetail.writes.tool") }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", { children: t("taskdetail.writes.target") }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", { children: t("taskdetail.writes.command") }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", { className: "tm-num", children: t("taskdetail.writes.count") })
              ] }) }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("tbody", { children: detail.writes.map((write, index) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("tr", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("td", { children: write.toolName }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("td", { className: "tm-mono", title: write.targetPath ?? "", children: write.targetPath ?? "\u2014" }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("td", { className: "tm-mono", title: write.command ?? "", children: write.command ?? "\u2014" }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("td", { className: "tm-num", children: formatExact(write.count) })
              ] }, write.toolName + ":" + String(index))) })
            ] }) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Section, { title: t("taskdetail.findings"), help: t("taskdetail.helpFindings"), children: detail.findings.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Empty, { text: t("taskdetail.emptyFindings") }) : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("ul", { className: "tm-findings", children: detail.findings.map((finding, index) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("li", { className: "tm-finding", children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "tm-finding-head", children: [
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Pill, { tone: severityTone2(finding.severity), children: t("severity." + finding.severity) }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "tm-finding-kind", children: t("finding." + finding.kind) }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "tm-dim", children: formatDateTime(finding.createdAt) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "tm-finding-subject", children: finding.subject }),
              finding.detail ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "tm-finding-detail", children: finding.detail }) : null
            ] }, finding.kind + ":" + String(index))) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Section, { title: t("taskdetail.calls"), help: t("taskdetail.helpCalls"), children: detail.calls.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Empty, { text: t("taskdetail.emptyCalls") }) : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "tm-tablewrap", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("table", { className: "tm-table", children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("tr", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", { children: t("calls.table.time") }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", { children: t("calls.table.model") }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", { className: "tm-num", children: t("calls.table.missInput") }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", { className: "tm-num", children: t("calls.table.cacheRead") }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", { className: "tm-num", children: t("calls.table.cacheWrite") }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", { className: "tm-num", children: t("calls.table.output") }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", { className: "tm-num", children: t("calls.table.total") }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", { className: "tm-num", children: t("calls.table.cost") }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", { className: "tm-num", children: t("calls.table.duration") })
              ] }) }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("tbody", { children: detail.calls.slice(0, 50).map((call, index) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("tr", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("td", { children: formatDateTime(call.ts) }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("td", { children: modelLabel(call.provider, call.model, t("common.unknown")) }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("td", { className: "tm-num", children: formatTokens(call.inputTokens) }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("td", { className: "tm-num", children: formatTokens(call.cacheReadTokens) }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("td", { className: "tm-num", children: formatTokens(call.cacheWriteTokens) }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("td", { className: "tm-num", children: formatTokens(call.outputTokens) }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("td", { className: "tm-num", children: formatTokens(call.totalTokens) }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("td", { className: "tm-num", children: formatCost(call.cost, noPrice) }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("td", { className: "tm-num", children: formatDuration(call.durationMs) })
              ] }, String(call.id) + ":" + String(index))) })
            ] }) }) })
          ] }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("footer", { className: "tm-drawer-foot", children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { children: t("taskdetail.export") }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "tm-row-end", children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Button, { size: "sm", onClick: () => runExport("json"), disabled: mutation.pending, children: "JSON" }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Button, { size: "sm", onClick: () => runExport("markdown"), disabled: mutation.pending, children: "Markdown" }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Button, { size: "sm", onClick: () => runExport("csv"), disabled: mutation.pending, children: "CSV" })
          ] })
        ] })
      ]
    }
  ) });
}

// src/client/tasks.tsx
var import_jsx_runtime16 = require("react/jsx-runtime");
var PAGE_SIZE3 = 50;
function TasksPage({
  api,
  refreshTick,
  onOpenReport,
  selectedTaskId
}) {
  const t = useT();
  const [view, setView] = (0, import_react16.useState)("tasks");
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "tm-stack", children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "tm-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
        Chips,
        {
          value: view,
          ariaLabel: t("tasks.subviewLabel"),
          options: [
            { value: "tasks", label: t("tasks.subview.tasks") },
            { value: "projects", label: t("tasks.subview.projects") }
          ],
          onChange: (value) => setView(value === "projects" ? "projects" : "tasks")
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Help, { text: t("tasks.help.subview"), label: t("common.help") })
    ] }),
    view === "projects" ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(ProjectsView, { api, refreshTick }) : /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(TasksView, { api, refreshTick, onOpenReport, selectedTaskId })
  ] });
}
function TasksView({
  api,
  refreshTick,
  onOpenReport,
  selectedTaskId
}) {
  const t = useT();
  const mutation = useMutation(t);
  const [taskType, setTaskType] = (0, import_react16.useState)("");
  const [status, setStatus] = (0, import_react16.useState)("");
  const [page, setPage] = (0, import_react16.useState)(1);
  const [refresh, setRefresh] = (0, import_react16.useState)(0);
  const [selectedIds, setSelectedIds] = (0, import_react16.useState)([]);
  const [detailId, setDetailId] = (0, import_react16.useState)(selectedTaskId);
  const [createOpen, setCreateOpen] = (0, import_react16.useState)(false);
  const [mergeOpen, setMergeOpen] = (0, import_react16.useState)(false);
  const [createName, setCreateName] = (0, import_react16.useState)("");
  const [createType, setCreateType] = (0, import_react16.useState)("normal-dev");
  const [createSession, setCreateSession] = (0, import_react16.useState)("");
  const [mergeName, setMergeName] = (0, import_react16.useState)("");
  const [note, setNote] = (0, import_react16.useState)(null);
  const resource = useResource(
    (signal) => api.tasks(
      {
        taskType: taskType || void 0,
        status: status || void 0,
        limit: PAGE_SIZE3,
        offset: (page - 1) * PAGE_SIZE3
      },
      signal
    ),
    [taskType, status, page, refreshTick, refresh],
    t
  );
  const sessionsResource = useResource((signal) => api.sessions(50, signal), [refreshTick], t);
  const rows = resource.data?.rows ?? [];
  const total = resource.data?.total ?? 0;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE3));
  const unknown = t("common.unknown");
  const untitled = t("common.untitled");
  const selectedRows = rows.filter((row) => selectedIds.indexOf(row.id) >= 0);
  const selectedSessions = selectedRows.map((row) => row.sessionId).filter((value, index, all) => all.indexOf(value) === index);
  const canMerge = selectedRows.length >= 2 && selectedSessions.length === 1;
  const toggleSelect = (id) => {
    setSelectedIds((current) => current.indexOf(id) >= 0 ? current.filter((item) => item !== id) : current.concat([id]));
  };
  const patchTask = (id, patch) => {
    void mutation.run(async () => {
      await api.updateTask(id, patch);
      setRefresh((value) => value + 1);
    });
  };
  const openCreate = () => {
    setCreateName("");
    setCreateType("normal-dev");
    const live = (sessionsResource.data ?? []).filter((row) => !row.isSubagent);
    setCreateSession(live.length > 0 ? live[0].sessionId : "");
    setNote(null);
    setCreateOpen(true);
  };
  const submitCreate = () => {
    const name = createName.trim();
    if (!name) {
      setNote(t("tasks.nameEmpty"));
      return;
    }
    void mutation.run(async () => {
      await api.createTask({
        name,
        taskType: createType,
        sessionId: createSession || void 0
      });
      setCreateOpen(false);
      setNote(t("tasks.created"));
      setRefresh((value) => value + 1);
    });
  };
  const submitMerge = () => {
    const name = mergeName.trim();
    void mutation.run(async () => {
      await api.mergeTasks({ ids: selectedIds, name: name || void 0 });
      setMergeOpen(false);
      setSelectedIds([]);
      setNote(t("tasks.merged"));
      setRefresh((value) => value + 1);
    });
  };
  const exportSelected = () => {
    if (selectedIds.length !== 1) {
      setNote(t("tasks.selectOneForExport"));
      return;
    }
    void mutation.run(async () => {
      const payload = await api.exportTask(selectedIds[0], "markdown");
      downloadText(payload.filename, payload.contentType, payload.content);
      setNote(payload.filename);
    });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "tm-stack", children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "tm-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "tm-label", children: t("tasks.filter.type") }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
        Select,
        {
          value: taskType,
          className: "tm-select-fix",
          ariaLabel: t("tasks.filter.type"),
          options: [{ value: "", label: t("common.all") }].concat(TASK_TYPES.map((value) => ({ value, label: taskTypeLabel(value, t) }))),
          onChange: (value) => {
            setTaskType(value);
            setPage(1);
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
        Select,
        {
          value: status,
          className: "tm-select-fix",
          ariaLabel: t("tasks.filter.status"),
          options: [{ value: "", label: t("common.all") }].concat(TASK_STATUSES.map((value) => ({ value, label: t("status." + value) }))),
          onChange: (value) => {
            setStatus(value);
            setPage(1);
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Help, { text: t("tasks.helpList"), label: t("common.help") }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Button, { size: "sm", variant: "primary", onClick: openCreate, children: t("tasks.newTask") }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
        Button,
        {
          size: "sm",
          onClick: () => {
            setMergeName("");
            setMergeOpen(true);
          },
          disabled: !canMerge,
          title: t("tasks.mergeHint"),
          children: t("tasks.merge")
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Button, { size: "sm", onClick: exportSelected, disabled: mutation.pending, children: t("tasks.exportReport") }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("span", { className: "tm-row-end", children: [
        mutation.error ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "tm-err", children: mutation.error }) : null,
        note ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "tm-note", children: note }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Pager, { page, pageCount, total, onPage: setPage })
      ] })
    ] }),
    resource.status === "loading" && resource.data === null ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Loading, {}) : null,
    resource.status === "error" ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(ErrorBox, { message: resource.error ?? t("error.generic"), onRetry: resource.reload }) : null,
    resource.status === "ready" && total === 0 ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Empty, { text: t("tasks.empty") }) : null,
    total > 0 ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "tm-tablewrap", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("table", { className: "tm-table", children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("th", { children: t("tasks.table.select") }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("th", { children: t("tasks.table.name") }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("th", { children: t("tasks.table.project") }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("th", { children: t("tasks.table.type") }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("th", { children: t("tasks.table.status") }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("th", { className: "tm-num", children: t("tasks.table.calls") }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("th", { className: "tm-num", children: t("tasks.table.missInput") }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("th", { className: "tm-num", children: t("tasks.table.cacheRead") }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("th", { className: "tm-num", children: t("tasks.table.cacheWrite") }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("th", { className: "tm-num", children: t("tasks.table.output") }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("th", { className: "tm-num", children: t("tasks.table.total") }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("th", { className: "tm-num", children: t("tasks.table.cost") }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("th", { className: "tm-num", children: t("tasks.table.findings") }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("th", { children: t("tasks.table.started") })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("tbody", { children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
        "tr",
        {
          className: "tm-clickable" + (row.id === selectedTaskId || row.id === detailId ? " tm-selected" : ""),
          onClick: () => setDetailId(row.id),
          title: t("tasks.openDetail"),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("td", { onClick: (event) => event.stopPropagation(), children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
              "input",
              {
                type: "checkbox",
                className: "tm-check",
                "aria-label": t("tasks.table.select"),
                checked: selectedIds.indexOf(row.id) >= 0,
                onChange: () => toggleSelect(row.id)
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("td", { className: "tm-cell-name", title: taskLabel(row.taskName, row.id, untitled), children: taskLabel(row.taskName, row.id, untitled) }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("td", { className: "tm-cell-project", title: row.projectId, children: row.projectId }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("td", { onClick: (event) => event.stopPropagation(), children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
              Select,
              {
                value: row.taskType,
                ariaLabel: t("tasks.table.type"),
                options: TASK_TYPES.map((value) => ({ value, label: taskTypeLabel(value, t) })),
                onChange: (value) => patchTask(row.id, { taskType: value, taskTypeSource: "manual" })
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("td", { onClick: (event) => event.stopPropagation(), children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
              Select,
              {
                value: row.status,
                ariaLabel: t("tasks.table.status"),
                options: TASK_STATUSES.map((value) => ({ value, label: t("status." + value) })),
                onChange: (value) => patchTask(row.id, { status: value })
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("td", { className: "tm-num", children: formatExact(row.calls) }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("td", { className: "tm-num", title: formatExact(row.inputTokens), children: formatTokens(row.inputTokens) }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("td", { className: "tm-num", title: formatExact(row.cacheReadTokens), children: formatTokens(row.cacheReadTokens) }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("td", { className: "tm-num", title: formatExact(row.cacheWriteTokens), children: formatTokens(row.cacheWriteTokens) }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("td", { className: "tm-num", title: formatExact(row.outputTokens), children: formatTokens(row.outputTokens) }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("td", { className: "tm-num", title: formatExact(row.totalTokens), children: formatTokens(row.totalTokens) }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("td", { className: "tm-num", children: formatCost(row.cost, t("common.noPrice")) }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("td", { className: "tm-num", children: row.findingCount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Pill, { tone: "warn", children: formatExact(row.findingCount) }) : /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "tm-dim", children: "0" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("td", { className: "tm-cell-time", title: String(row.startedAt), children: formatShortDateTime(row.startedAt) })
          ]
        },
        row.id
      )) })
    ] }) }) : null,
    createOpen ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      Modal,
      {
        title: t("tasks.newTaskTitle"),
        help: t("tasks.help.create"),
        onClose: () => setCreateOpen(false),
        footer: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("span", { className: "tm-row-end", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Button, { size: "sm", onClick: () => setCreateOpen(false), children: t("common.cancel") }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Button, { size: "sm", variant: "primary", onClick: submitCreate, disabled: mutation.pending, children: t("tasks.newTaskCreate") })
        ] }),
        children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "tm-form-grid", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "tm-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "tm-field-label", children: t("tasks.newTaskName") }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Input, { ariaLabel: t("tasks.newTaskName"), value: createName, onChange: setCreateName })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "tm-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "tm-field-label", children: t("tasks.newTaskType") }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
              Select,
              {
                value: createType,
                ariaLabel: t("tasks.newTaskType"),
                options: TASK_TYPES.map((value) => ({ value, label: taskTypeLabel(value, t) })),
                onChange: setCreateType
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "tm-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "tm-field-label", children: t("tasks.newTaskSession") }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
              Select,
              {
                value: createSession,
                ariaLabel: t("tasks.newTaskSession"),
                options: [{ value: "", label: t("context.sessionDefault") }].concat(
                  (sessionsResource.data ?? []).filter((row) => !row.isSubagent).map((row) => ({ value: row.sessionId, label: row.sessionId }))
                ),
                onChange: setCreateSession
              }
            )
          ] })
        ] })
      }
    ) : null,
    mergeOpen ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(
      Modal,
      {
        title: t("tasks.mergeTitle"),
        help: t("tasks.help.merge"),
        onClose: () => setMergeOpen(false),
        footer: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("span", { className: "tm-row-end", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Button, { size: "sm", onClick: () => setMergeOpen(false), children: t("common.cancel") }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Button, { size: "sm", variant: "primary", onClick: submitMerge, disabled: mutation.pending || !canMerge, children: t("tasks.mergeConfirm") })
        ] }),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "tm-field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("span", { className: "tm-field-label", children: [
              t("tasks.mergeSelected"),
              " ",
              selectedRows.length
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Input, { ariaLabel: t("tasks.mergeName"), value: mergeName, onChange: setMergeName, placeholder: t("tasks.mergeName") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "tm-note", children: t("tasks.mergeHint") })
        ]
      }
    ) : null,
    detailId ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      TaskDetailDrawer,
      {
        api,
        taskId: detailId,
        onClose: () => setDetailId(null),
        onChanged: () => setRefresh((value) => value + 1),
        onOpenReport: (taskId) => {
          setDetailId(null);
          onOpenReport(taskId);
        }
      }
    ) : null
  ] });
}

// src/client/overlay.tsx
var import_react17 = require("react");
var import_react_dom2 = require("react-dom");
var import_jsx_runtime17 = require("react/jsx-runtime");
var EXPANDED_KEY = "controlx.livebar.expanded.v2";
var SCOPES2 = ["day", "session", "task"];
var DASH3 = "\u2014";
function findSecondRow() {
  const tabs = Array.from(document.querySelectorAll('button, [role="tab"]')).filter((node) => {
    const text = (node.textContent ?? "").trim();
    return text === "\u5BF9\u8BDD" || text === "\u8F68\u8FF9" || text === "Chat" || text === "Trajectory";
  });
  if (tabs.length < 1) return null;
  let parent = tabs[0].parentElement;
  let fallback = null;
  for (let depth = 0; depth < 5 && parent; depth += 1) {
    const containsAll = tabs.every((tab) => parent?.contains(tab));
    if (!containsAll) break;
    const width = parent.getBoundingClientRect().width;
    if (fallback === null) fallback = parent;
    if (width > window.innerWidth * 0.45) return parent;
    parent = parent.parentElement;
  }
  return fallback;
}
function stateLabel2(state, t) {
  const key = `budget.status.${state}`;
  const value = t(key);
  return value === key ? state : value;
}
function scopeSpend(overview, scope) {
  return overview.settings.unit === "tokens" ? overview.spend.tokens[scope] : overview.spend.money[scope];
}
function LiveBar({ api, t, sessionId }) {
  useLocaleRevision();
  const [data, setData] = (0, import_react17.useState)(null);
  const [overview, setOverview] = (0, import_react17.useState)(null);
  const [host, setHost] = (0, import_react17.useState)(null);
  const [state, setState] = (0, import_react17.useState)("loading");
  const [expanded, setExpanded] = (0, import_react17.useState)(() => {
    try {
      return window.localStorage.getItem(EXPANDED_KEY) === "1";
    } catch {
      return false;
    }
  });
  const toggle = () => {
    setExpanded((current) => {
      const next = !current;
      try {
        window.localStorage.setItem(EXPANDED_KEY, next ? "1" : "0");
      } catch {
      }
      return next;
    });
  };
  (0, import_react17.useEffect)(() => {
    if (!expanded) return void 0;
    const timer = window.setTimeout(() => {
      setExpanded(false);
      try {
        window.localStorage.setItem(EXPANDED_KEY, "0");
      } catch {
      }
    }, 12e3);
    return () => window.clearTimeout(timer);
  }, [expanded]);
  (0, import_react17.useEffect)(() => {
    let alive = true;
    const find = () => {
      if (!alive) return;
      const container = findSecondRow();
      if (container) {
        setHost((current) => current === container ? current : container);
        return;
      }
      window.requestAnimationFrame(find);
    };
    find();
    return () => {
      alive = false;
    };
  }, []);
  (0, import_react17.useEffect)(() => {
    let alive = true;
    const tick = async () => {
      try {
        const next = await api.live(void 0, sessionId ?? null);
        if (!alive) return;
        setData(next);
        setState("ready");
      } catch {
      }
      try {
        const next = await api.budgetOverview({ sessionId: sessionId ?? null });
        if (!alive) return;
        setOverview(next);
      } catch {
      }
    };
    void tick();
    const timer = window.setInterval(() => {
      void tick();
    }, LIVE_POLL_MS);
    return () => {
      alive = false;
      window.clearInterval(timer);
    };
  }, [api, sessionId]);
  if (data && !data.ui.overlay) return null;
  const budgetOn = Boolean(overview?.settings.enabled);
  let activeScope = null;
  if (budgetOn && overview) {
    activeScope = overview.evaluation.scope;
    if (!activeScope) activeScope = SCOPES2.find((scope) => overview.settings.limits[scope] !== null) ?? null;
  }
  const activeEval = activeScope && overview ? overview.evaluation.scopes[activeScope] : null;
  const budgetUnit = overview?.settings.unit ?? "tokens";
  const budgetCurrency = overview?.currency || "CNY";
  const amount = (value) => {
    if (typeof value !== "number" || !Number.isFinite(value)) return DASH3;
    return budgetUnit === "tokens" ? formatTokens(value) : formatMoney(String(value), budgetCurrency);
  };
  const balance = data?.balance ?? null;
  const balanceText = balance ? formatMoney(balance.balance, "") : t("live.noData");
  const periodKind = data?.pricing?.period?.kind ?? null;
  const periodNode = periodKind === "peak" || periodKind === "offpeak" ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
    "span",
    {
      className: "tm-live-period is-" + periodKind,
      title: data?.pricing?.period?.note ?? t("live.periodHelp"),
      children: periodKind === "peak" ? t("live.peak") : t("live.offpeak")
    }
  ) : null;
  const activeState = activeEval?.state ?? "ok";
  const stateClass = activeState === "warn" ? " is-warn" : activeState === "gate" || activeState === "unavailable" ? " is-gate" : "";
  const ratioText = activeEval && activeEval.ratio !== null ? `${Math.round(activeEval.ratio * 100)}%` : DASH3;
  const stateSuffix = activeEval && (activeState === "warn" || activeState === "gate" || activeState === "unavailable") ? " " + stateLabel2(activeState, t) : "";
  const estimate = overview?.estimate ?? null;
  const estimateRange = estimate && estimate.available && estimate.low !== null && estimate.high !== null ? `${amount(estimate.low)}\u2013${amount(estimate.high)}` : DASH3;
  const sessionUsed = overview ? scopeSpend(overview, "session") : null;
  const taskUsed = overview ? scopeSpend(overview, "task") : null;
  const stats = data?.stats ?? null;
  const metricItems = [
    { key: "input", label: t("live.metric.input"), value: stats ? formatTokens(stats.inputTotal) : t("live.noData") },
    {
      key: "compressed",
      label: t("live.metric.compressed"),
      value: stats ? stats.compressedTokens === null ? t("live.zero") : formatTokens(stats.compressedTokens) : t("live.noData")
    },
    { key: "cacheHit", label: t("live.metric.cacheHit"), value: stats ? formatTokens(stats.cacheRead) : t("live.noData") },
    { key: "billable", label: t("live.metric.billable"), value: stats ? formatTokens(stats.billableInput) : t("live.noData") },
    { key: "context", label: t("live.metric.context"), value: stats ? formatTokens(stats.contextTokens) : t("live.noData") }
  ];
  const content = /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "tm-live-readonly", children: [
    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "tm-live-toggle" + (expanded ? " is-expanded" : ""), children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
        "button",
        {
          type: "button",
          className: "tm-live-toggle-name",
          "aria-expanded": expanded,
          title: t("live.toggle"),
          onClick: (event) => {
            event.preventDefault();
            event.stopPropagation();
            toggle();
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "tm-live-toggle-text", children: "ControlX" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "tm-live-toggle-caret", "aria-hidden": "true", children: expanded ? "\u25B4" : "\u25BE" })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "tm-live-toggle-sep", "aria-hidden": "true", children: "|" }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "tm-live-balance" + (periodKind === "peak" ? " is-peak" : periodKind === "offpeak" ? " is-offpeak" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "tm-live-balance-label", children: t("live.balance") }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: balanceText })
      ] }),
      periodNode,
      !expanded && budgetOn && activeScope && activeEval ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "tm-live-toggle-sep", "aria-hidden": "true", children: "|" }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "tm-live-budget" + stateClass, children: [
          t(`budget.topbar.${activeScope}`),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: amount(activeEval.limit) }),
          " \xB7 ",
          t("budget.used"),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: amount(activeEval.spent) }),
          " \xB7 ",
          ratioText,
          stateSuffix
        ] })
      ] }) : null,
      expanded ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
        budgetOn ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "tm-live-toggle-sep", "aria-hidden": "true", children: "|" }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "tm-live-estimate", children: [
            t("budget.nextEstimate"),
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: estimateRange })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "tm-live-toggle-sep", "aria-hidden": "true", children: "|" }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { children: [
            t("budget.scope.session"),
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: amount(sessionUsed) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "tm-live-toggle-sep", "aria-hidden": "true", children: "|" }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { children: [
            t("budget.scope.task"),
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: amount(taskUsed) })
          ] })
        ] }) : null,
        (budgetOn ? metricItems : metricItems.filter((metric) => metric.key !== "context")).map((metric) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "tm-live-metric", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "tm-live-toggle-sep", "aria-hidden": "true", children: "|" }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "tm-live-metric-label", children: metric.label }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: metric.value })
        ] }, metric.key))
      ] }) : null
    ] }),
    state === "loading" && data === null ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "tm-live-loading", children: t("live.loading") }) : null
  ] });
  if (!host) return null;
  return (0, import_react_dom2.createPortal)(content, host);
}

// src/client/styles.css
var styles_default = '/* DSH Token Manager \u2014 \u6DF1\u8272\u4F18\u5148\u7684\u7D27\u51D1\u4EEA\u8868\u76D8\u6837\u5F0F\u3002\u53EA\u7528 var(--dsw-*) \u4E3B\u9898 token\u3002 */\r\n.tm-page {\r\n  display: flex;\r\n  flex-direction: column;\r\n  height: 100%;\r\n  min-height: 0;\r\n  box-sizing: border-box;\r\n  padding-top: var(--dsh-frame-top-clearance, 48px);\r\n  background: var(--dsw-alias-bg-base);\r\n  color: var(--dsw-alias-label-primary);\r\n  font-family: var(--dsh-font-family-text), system-ui, -apple-system, "Segoe UI", sans-serif;\r\n  font-size: 13px;\r\n  line-height: 1.45;\r\n}\r\n\r\n/* ---------- \u9876\u90E8\uFF1A\u6807\u9898 / \u64CD\u4F5C ---------- */\r\n.tm-head { display: flex; align-items: center; gap: 8px; padding: 10px 16px 0; flex: none; }\r\n.tm-title { margin: 0; font-size: 15px; font-weight: 600; display: flex; align-items: center; gap: 6px; }\r\n.tm-head-spacer { flex: 1 1 auto; }\r\n.tm-head-status { font-size: 11px; color: var(--dsw-alias-label-tertiary); }\r\n\r\n/* ---------- \u6807\u7B7E\u680F ---------- */\r\n.tm-tabs {\r\n  display: flex; align-items: flex-end; gap: 2px; padding: 8px 16px 0; flex: none;\r\n  border-bottom: 1px solid var(--dsw-alias-border-l1);\r\n  /* \u7A84\u5C4F\u5355\u884C\u6A2A\u5411\u6EDA\u52A8\uFF0C\u9690\u85CF\u6EDA\u52A8\u6761\uFF1B1600/897 \u5185\u5BB9\u4E0D\u8D85\u5BBD\u65F6\u4E0D\u4F1A\u51FA\u73B0\u6EDA\u52A8\u6761 */\r\n  flex-wrap: nowrap; overflow-x: auto; overflow-y: hidden;\r\n  scrollbar-width: none; -ms-overflow-style: none; scroll-behavior: smooth;\r\n}\r\n.tm-tabs::-webkit-scrollbar { width: 0; height: 0; display: none; }\r\n.tm-tab {\r\n  height: 29px; padding: 0 12px; border: 1px solid transparent; border-bottom: none;\r\n  border-radius: var(--dsw-radius-md) var(--dsw-radius-md) 0 0;\r\n  background: transparent; color: var(--dsw-alias-label-secondary);\r\n  font: inherit; font-size: 13px; cursor: pointer;\r\n  flex: 0 0 auto; white-space: nowrap;\r\n  display: inline-flex; align-items: center;\r\n}\r\n.tm-tab:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }\r\n.tm-tab[aria-selected="true"] {\r\n  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);\r\n  border-color: var(--dsw-alias-border-l1);\r\n}\r\n.tm-tab:focus-visible { outline: none; box-shadow: 0 0 0 var(--dsw-focus-ring-width, 2px) var(--dsw-focus-ring-color); }\r\n\r\n/* ---------- \u5185\u5BB9\u533A ---------- */\r\n.tm-body { flex: 1 1 auto; min-height: 0; overflow: auto; padding: 12px 16px 10px; display: flex; flex-direction: column; gap: 10px; }\r\n.tm-stack { display: flex; flex-direction: column; gap: 10px; }\r\n.tm-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }\r\n.tm-row-end { margin-left: auto; display: flex; align-items: center; gap: 8px; }\r\n.tm-label { font-size: 12px; color: var(--dsw-alias-label-secondary); }\r\n.tm-dim { color: var(--dsw-alias-label-tertiary); }\r\n.tm-mono { font-family: var(--dsh-font-family-code), ui-monospace, monospace; font-size: 12px; }\r\n\r\n/* ---------- \u5361\u7247 ---------- */\r\n.tm-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(148px, 1fr)); gap: 8px; }\r\n.tm-card {\r\n  display: flex; flex-direction: column; gap: 2px; min-width: 0;\r\n  padding: 9px 11px; border: 1px solid var(--dsw-alias-border-l1);\r\n  border-radius: var(--dsw-radius-md); background: var(--dsw-alias-bg-layer-1);\r\n}\r\n.tm-card-label { display: flex; align-items: center; gap: 4px; font-size: 12px; color: var(--dsw-alias-label-secondary); white-space: nowrap; }\r\n.tm-card-value { font-size: 19px; font-weight: 600; line-height: 1.25; font-variant-numeric: tabular-nums; }\r\n.tm-card-value-sm { font-size: 15px; }\r\n.tm-card-hint { font-size: 11px; color: var(--dsw-alias-label-tertiary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\r\n\r\n/* ---------- \u5206\u533A ---------- */\r\n.tm-section { border: 1px solid var(--dsw-alias-border-l1); border-radius: var(--dsw-radius-md); background: var(--dsw-alias-bg-layer-1); padding: 10px 12px; display: flex; flex-direction: column; gap: 8px; min-width: 0; }\r\n.tm-section-head { display: flex; align-items: center; gap: 6px; }\r\n.tm-section-title { font-size: 13px; font-weight: 600; display: flex; align-items: center; gap: 4px; }\r\n.tm-section-sub { font-size: 11px; color: var(--dsw-alias-label-tertiary); }\r\n.tm-cols { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 10px; align-items: start; }\r\n.tm-cols-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; align-items: start; }\r\n\r\n/* ---------- \u8868\u683C ---------- */\r\n.tm-tablewrap { border: 1px solid var(--dsw-alias-border-l1); border-radius: var(--dsw-radius-md); background: var(--dsw-alias-bg-layer-1); overflow: auto; max-width: 100%; }\r\n.tm-table { border-collapse: collapse; width: 100%; font-size: 12px; }\r\n.tm-table th, .tm-table td { padding: 5px 8px; text-align: left; border-bottom: 1px solid var(--dsw-alias-border-l1); white-space: nowrap; }\r\n.tm-table thead th { position: sticky; top: 0; z-index: 2; background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary); font-weight: 500; }\r\n.tm-table tbody tr:last-child td { border-bottom: none; }\r\n.tm-table tbody tr:hover { background: var(--dsw-alias-interactive-bg-hover); }\r\n.tm-table tr.tm-clickable { cursor: pointer; }\r\n.tm-table tr.tm-selected { background: var(--dsw-alias-interactive-bg-active); }\r\n.tm-num { text-align: right; font-variant-numeric: tabular-nums; }\r\n.tm-sort { border: none; background: transparent; color: inherit; font: inherit; font-size: 12px; cursor: pointer; padding: 0; display: inline-flex; align-items: center; gap: 3px; }\r\n.tm-sort:hover { color: var(--dsw-alias-label-primary); }\r\n.tm-sort-arrow { color: var(--dsw-alias-label-tertiary); font-size: 10px; }\r\n\r\n/* ---------- \u6309\u94AE / \u8F93\u5165 ---------- */\r\n.tm-btn {\r\n  height: 26px; padding: 0 10px; box-sizing: border-box;\r\n  border-radius: var(--dsw-radius-xs); border: 1px solid var(--dsw-alias-border-l2);\r\n  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);\r\n  font: inherit; font-size: 12px; cursor: pointer;\r\n  display: inline-flex; align-items: center; justify-content: center; gap: 4px; white-space: nowrap;\r\n  text-decoration: none;\r\n}\r\n.tm-btn:hover { background: var(--dsw-alias-interactive-bg-hover); }\r\n.tm-btn:active { background: var(--dsw-alias-interactive-bg-active); }\r\n.tm-btn:disabled { opacity: 0.5; cursor: default; }\r\n.tm-btn:focus-visible { outline: none; box-shadow: 0 0 0 var(--dsw-focus-ring-width, 2px) var(--dsw-focus-ring-color); }\r\n.tm-btn-primary { background: var(--dsw-alias-brand-primary); border-color: transparent; color: var(--dsw-alias-bg-base); font-weight: 500; }\r\n.tm-btn-primary:hover { background: var(--dsw-alias-brand-primary); filter: brightness(1.1); }\r\n.tm-btn-danger { border-color: var(--dsw-alias-state-error-primary); color: var(--dsw-alias-state-error-primary); background: transparent; }\r\n.tm-btn-danger:hover { background: var(--dsw-alias-interactive-bg-hover); }\r\n.tm-btn-sm { height: 22px; padding: 0 7px; font-size: 11px; }\r\n\r\n.tm-input, .tm-select {\r\n  height: 26px; box-sizing: border-box; padding: 0 7px;\r\n  border-radius: var(--dsw-radius-xs); border: 1px solid var(--dsw-alias-border-l2);\r\n  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);\r\n  font: inherit; font-size: 12px;\r\n}\r\n.tm-input:focus, .tm-select:focus { outline: none; border-color: var(--dsw-focus-ring-color); }\r\n.tm-input-sm { width: 92px; }\r\n.tm-input-mid { width: 140px; }\r\n.tm-select { min-width: 108px; }\r\n\r\n/* \u5206\u6BB5\u9009\u62E9 chips */\r\n.tm-chips { display: inline-flex; align-items: center; gap: 2px; padding: 2px; border: 1px solid var(--dsw-alias-border-l1); border-radius: var(--dsw-radius-md); background: var(--dsw-alias-bg-layer-1); }\r\n.tm-chip { height: 22px; padding: 0 8px; border-radius: var(--dsw-radius-xs); border: 1px solid transparent; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; cursor: pointer; display: inline-flex; align-items: center; }\r\n.tm-chip:hover { color: var(--dsw-alias-label-primary); }\r\n.tm-chip[aria-pressed="true"] { background: var(--dsw-alias-bg-layer-3); border-color: var(--dsw-alias-border-l2); color: var(--dsw-alias-label-primary); }\r\n.tm-chip:focus-visible { outline: none; box-shadow: 0 0 0 var(--dsw-focus-ring-width, 2px) var(--dsw-focus-ring-color); }\r\n\r\n/* \u5F00\u5173 */\r\n.tm-switch { display: inline-flex; align-items: center; gap: 7px; cursor: pointer; font-size: 12px; }\r\n.tm-switch input { position: absolute; opacity: 0; width: 0; height: 0; }\r\n.tm-switch-track { width: 30px; height: 17px; border-radius: 9px; background: var(--dsw-alias-bg-layer-3); border: 1px solid var(--dsw-alias-border-l2); position: relative; flex: none; transition: background 120ms ease; }\r\n.tm-switch-thumb { position: absolute; top: 1px; left: 1px; width: 13px; height: 13px; border-radius: 50%; background: var(--dsw-alias-label-tertiary); transition: left 120ms ease, background 120ms ease; }\r\n.tm-switch input:checked + .tm-switch-track { background: var(--dsw-alias-state-business-primary); border-color: transparent; }\r\n.tm-switch input:checked + .tm-switch-track .tm-switch-thumb { left: 14px; background: var(--dsw-alias-bg-base); }\r\n.tm-switch input:focus-visible + .tm-switch-track { box-shadow: 0 0 0 var(--dsw-focus-ring-width, 2px) var(--dsw-focus-ring-color); }\r\n.tm-switch input:disabled + .tm-switch-track { opacity: 0.5; }\r\n\r\n/* ---------- \u5E2E\u52A9\u56FE\u6807\uFF08\u8BF4\u660E\u7C7B\u6587\u6848\u552F\u4E00\u51FA\u53E3\uFF09 ---------- */\r\n.tm-help { position: relative; display: inline-flex; vertical-align: middle; }\r\n.tm-help-btn {\r\n  width: 15px; height: 15px; padding: 0; flex: none;\r\n  border-radius: 50%; border: 1px solid var(--dsw-alias-border-l3);\r\n  background: transparent; color: var(--dsw-alias-label-tertiary);\r\n  font-size: 10px; line-height: 1; cursor: pointer;\r\n  display: inline-flex; align-items: center; justify-content: center;\r\n}\r\n.tm-help-btn:hover { color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-border-l4); }\r\n.tm-help.is-open .tm-help-btn { color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-border-l4); }\r\n.tm-help-tip {\r\n  display: none; position: absolute; z-index: 60; top: calc(100% + 6px); left: 0;\r\n  width: max-content; max-width: min(280px, 70vw);\r\n  padding: 7px 9px; border-radius: var(--dsw-radius-md);\r\n  background: var(--dsw-alias-bg-layer-3); color: var(--dsw-alias-label-primary);\r\n  border: 1px solid var(--dsw-alias-border-l2);\r\n  font-size: 11px; font-weight: 400; line-height: 1.55; text-align: left; white-space: normal;\r\n}\r\n.tm-help:hover .tm-help-tip, .tm-help:focus-within .tm-help-tip, .tm-help.is-open .tm-help-tip { display: block; }\r\n\r\n/* ---------- \u72B6\u6001 ---------- */\r\n.tm-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; padding: 22px 12px; color: var(--dsw-alias-label-tertiary); font-size: 12px; text-align: center; }\r\n.tm-error { display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-radius: var(--dsw-radius-md); border: 1px solid var(--dsw-alias-state-error-primary); color: var(--dsw-alias-state-error-primary); font-size: 12px; }\r\n.tm-loading { display: flex; align-items: center; justify-content: center; padding: 22px 12px; color: var(--dsw-alias-label-tertiary); font-size: 12px; }\r\n.tm-note { font-size: 11px; color: var(--dsw-alias-label-tertiary); }\r\n.tm-ok { color: var(--dsw-alias-state-success-primary); }\r\n.tm-warn { color: var(--dsw-alias-state-warn-primary); }\r\n.tm-err { color: var(--dsw-alias-state-error-primary); }\r\n.tm-pill { display: inline-flex; align-items: center; height: 18px; padding: 0 6px; border-radius: var(--dsw-radius-xs); font-size: 11px; border: 1px solid var(--dsw-alias-border-l2); color: var(--dsw-alias-label-secondary); background: var(--dsw-alias-bg-layer-2); }\r\n.tm-pill-info { color: var(--dsw-alias-state-business-primary); border-color: var(--dsw-alias-state-business-primary); }\r\n.tm-pill-warn { color: var(--dsw-alias-state-warn-primary); border-color: var(--dsw-alias-state-warn-primary); }\r\n.tm-pill-high { color: var(--dsw-alias-state-error-primary); border-color: var(--dsw-alias-state-error-primary); }\r\n.tm-pill-ok { color: var(--dsw-alias-state-success-primary); border-color: var(--dsw-alias-state-success-primary); }\r\n\r\n/* ---------- \u5206\u9875 ---------- */\r\n.tm-pager { display: flex; align-items: center; gap: 6px; font-size: 11px; color: var(--dsw-alias-label-tertiary); }\r\n\r\n/* ---------- \u56FE\u8868 ---------- */\r\n.tm-chart { width: 100%; display: block; overflow: visible; }\r\n.tm-chart-legend { display: flex; flex-wrap: wrap; gap: 4px 12px; font-size: 11px; color: var(--dsw-alias-label-secondary); }\r\n.tm-legend-item { display: inline-flex; align-items: center; gap: 4px; }\r\n.tm-legend-dot { width: 8px; height: 8px; border-radius: 2px; flex: none; }\r\n.tm-chart-empty { padding: 18px 0; text-align: center; color: var(--dsw-alias-label-tertiary); font-size: 12px; }\r\n.tm-rank { display: flex; flex-direction: column; gap: 5px; }\r\n.tm-rank-row { display: flex; align-items: center; gap: 6px; font-size: 12px; }\r\n.tm-rank-name { flex: none; width: 96px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dsw-alias-label-secondary); }\r\n.tm-rank-bar { flex: 1 1 auto; height: 7px; border-radius: 4px; background: var(--dsw-alias-bg-mask-2); overflow: hidden; min-width: 40px; }\r\n.tm-rank-fill { height: 100%; border-radius: 4px; background: var(--dsw-alias-state-business-primary); }\r\n.tm-rank-value { flex: none; width: 68px; text-align: right; font-variant-numeric: tabular-nums; color: var(--dsw-alias-label-primary); }\r\n\r\n/* ---------- \u8BBE\u7F6E ---------- */\r\n.tm-form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px; }\r\n.tm-field { display: flex; flex-direction: column; gap: 3px; min-width: 0; }\r\n.tm-field-label { font-size: 11px; color: var(--dsw-alias-label-secondary); white-space: nowrap; }\r\n.tm-toggles { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 6px 14px; }\r\n.tm-price-form { display: grid; grid-template-columns: repeat(auto-fit, minmax(112px, 1fr)); gap: 6px; align-items: end; }\r\n\r\n/* ---------- \u9875\u811A ---------- */\r\n.tm-footer { flex: none; display: flex; align-items: center; justify-content: flex-end; gap: 10px; padding: 6px 16px 8px; font-size: 11px; color: var(--dsw-alias-label-tertiary); }\r\n.tm-footer-brand { color: var(--dsw-alias-label-tertiary); }\r\n\r\n/* ---------- \u54CD\u5E94\u5F0F\uFF1A1600 / 897 / 390 ---------- */\r\n@media (max-width: 1100px) {\r\n  .tm-page { font-size: 12.5px; }\r\n  .tm-body { padding: 10px 12px 8px; }\r\n  .tm-head, .tm-tabs, .tm-footer { padding-left: 12px; padding-right: 12px; }\r\n  .tm-cols { grid-template-columns: 1fr; }\r\n  .tm-rank-name { width: 84px; }\r\n}\r\n@media (max-width: 640px) {\r\n  .tm-cards { grid-template-columns: 1fr 1fr; }\r\n  .tm-cols, .tm-cols-3, .tm-toggles, .tm-form-grid, .tm-price-form { grid-template-columns: 1fr; }\r\n  .tm-head { flex-wrap: wrap; }\r\n  .tm-tabs { overflow-x: auto; }\r\n  .tm-tab { padding: 0 9px; font-size: 12px; }\r\n  .tm-card-value { font-size: 17px; }\r\n  .tm-rank-name { width: 72px; }\r\n  .tm-input-sm, .tm-input-mid, .tm-select { width: 100%; }\r\n}\r\n/* ---------- SVG \u56FE\u8868\u7EC6\u8282 ---------- */\r\n.tm-line { fill: none; stroke: var(--dsw-alias-state-business-primary); stroke-width: 1.6; stroke-linejoin: round; stroke-linecap: round; }\r\n.tm-area { fill: var(--dsw-alias-state-business-primary); opacity: 0.13; stroke: none; }\r\n.tm-grid { stroke: var(--dsw-alias-border-l1); stroke-width: 1; }\r\n.tm-axis { fill: var(--dsw-alias-label-tertiary); font-size: 9px; }\r\n.tm-dot { fill: var(--dsw-alias-state-business-primary); stroke: var(--dsw-alias-bg-layer-1); stroke-width: 1; }\r\n.tm-bar { fill: var(--dsw-alias-state-business-primary); opacity: 0.85; }\r\n.tm-bar:hover { opacity: 1; }\r\n.tm-donut { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }\r\n.tm-donut-chart { flex: none; }\r\n.tm-donut-track { stroke: var(--dsw-alias-bg-mask-2); }\r\n.tm-donut-seg { transition: opacity 120ms ease; }\r\n.tm-donut-seg:hover { opacity: 0.82; }\r\n.tm-legend { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 3px; min-width: 0; flex: 1 1 140px; }\r\n.tm-legend-item { display: flex; align-items: center; gap: 6px; font-size: 11px; color: var(--dsw-alias-label-secondary); min-width: 0; }\r\n.tm-legend-name { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\r\n.tm-legend-value { flex: none; color: var(--dsw-alias-label-primary); font-variant-numeric: tabular-nums; }\r\n.tm-legend-dot { width: 8px; height: 8px; border-radius: 2px; flex: none; }\r\n.tm-fill-1 { stroke: var(--dsw-alias-state-business-primary); }\r\n.tm-fill-2 { stroke: var(--dsw-alias-state-success-primary); }\r\n.tm-fill-3 { stroke: var(--dsw-alias-state-warn-primary); }\r\n.tm-fill-4 { stroke: var(--dsw-alias-brand-primary); }\r\n.tm-fill-5 { stroke: var(--dsw-alias-label-tertiary); }\r\n.tm-dot-1 { background: var(--dsw-alias-state-business-primary); }\r\n.tm-dot-2 { background: var(--dsw-alias-state-success-primary); }\r\n.tm-dot-3 { background: var(--dsw-alias-state-warn-primary); }\r\n.tm-dot-4 { background: var(--dsw-alias-brand-primary); }\r\n.tm-dot-5 { background: var(--dsw-alias-label-tertiary); }\r\n/* ---------- \u7EC4\u4EF6\u8865\u5145 ---------- */\r\n.tm-clickable { cursor: pointer; }\r\n.tm-rank-row.tm-clickable:hover { color: var(--dsw-alias-label-primary); }\r\n.tm-rank-fill { display: block; }\r\n.tm-rank-bar { display: block; }\r\n.tm-panel-icon { display: inline-flex; align-items: center; justify-content: center; width: 100%; height: 100%; cursor: pointer; color: inherit; }\r\n.tm-findings { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 7px; max-height: 320px; overflow: auto; }\r\n.tm-finding { display: flex; flex-direction: column; gap: 2px; padding-bottom: 6px; border-bottom: 1px solid var(--dsw-alias-border-l1); font-size: 12px; min-width: 0; }\r\n.tm-finding:last-child { border-bottom: none; padding-bottom: 0; }\r\n.tm-finding-head { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }\r\n.tm-finding-kind { font-weight: 500; color: var(--dsw-alias-label-primary); }\r\n.tm-finding-subject { color: var(--dsw-alias-label-primary); word-break: break-word; }\r\n.tm-finding-detail { color: var(--dsw-alias-label-secondary); font-size: 11px; word-break: break-word; }\r\n.tm-finding-evidence { color: var(--dsw-alias-label-tertiary); font-size: 11px; white-space: pre-wrap; word-break: break-word; }\r\n.tm-suggestions { margin: 0; padding-left: 18px; font-size: 12px; color: var(--dsw-alias-label-secondary); display: flex; flex-direction: column; gap: 3px; }\r\n.tm-suggestions li { word-break: break-word; }\r\n.tm-table-plain { background: transparent; }\r\n.tm-table-plain thead th { position: static; background: transparent; }\r\n.tm-donut { align-items: center; }\r\n/* ---------- \u684C\u9762\u7AEF\u5BF9\u9F50\u8865\u5145\uFF1A\u7B5B\u9009\u4E0B\u62C9\u56FA\u5B9A\u5BBD\u5EA6 / \u9608\u503C 6 \u5217 ---------- */\r\n.tm-select-fix { width: 180px; }\r\n.tm-form-grid-6 { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 8px; }\r\n@media (max-width: 1100px) {\r\n  .tm-form-grid-6 { grid-template-columns: repeat(4, minmax(0, 1fr)); }\r\n  .tm-select-fix { width: 150px; }\r\n}\r\n@media (max-width: 640px) {\r\n  .tm-form-grid-6 { grid-template-columns: 1fr; }\r\n  .tm-select-fix { width: 100%; }\r\n}\r\n/* ---------- \u5361\u7247\u6805\u683C\uFF1A\u684C\u9762\u56FA\u5B9A\u5217\u6570\uFF0C\u907F\u514D 897 \u51FA\u73B0\u5B64\u884C ---------- */\r\n.tm-cards-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }\r\n.tm-cards-6 { grid-template-columns: repeat(6, minmax(0, 1fr)); }\r\n@media (max-width: 1100px) {\r\n  .tm-cards-6 { grid-template-columns: repeat(3, minmax(0, 1fr)); }\r\n}\r\n@media (max-width: 640px) {\r\n  .tm-cards-4, .tm-cards-6 { grid-template-columns: repeat(2, minmax(0, 1fr)); }\r\n}\r\n/* \u6298\u7EBF\u56FE\u5355\u70B9\u6807\u6CE8\uFF081 \u4E2A\u6570\u636E\u70B9\u65F6\u4E0D\u753B\u659C\u7EBF\u4E09\u89D2\u5F62\uFF09 */\r\n.tm-axis-label { fill: var(--dsw-alias-label-secondary); font-size: 11px; }\r\n/* ---------- Phase 2\uFF1A\u539F\u6587\u67E5\u770B\u62BD\u5C49 ---------- */\r\n.tm-drawer-backdrop {\r\n  position: fixed;\r\n  inset: 0;\r\n  z-index: 90;\r\n  background: var(--dsw-alias-bg-mask-1);\r\n  display: flex;\r\n  justify-content: flex-end;\r\n}\r\n.tm-drawer {\r\n  width: min(720px, 94vw);\r\n  height: 100%;\r\n  display: flex;\r\n  flex-direction: column;\r\n  background: var(--dsw-alias-bg-layer-1);\r\n  border-left: 1px solid var(--dsw-alias-border-l2);\r\n}\r\n.tm-drawer-head {\r\n  flex: none;\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  padding: 9px 14px;\r\n  border-bottom: 1px solid var(--dsw-alias-border-l1);\r\n}\r\n.tm-drawer-body {\r\n  flex: 1 1 auto;\r\n  min-height: 0;\r\n  overflow: auto;\r\n  padding: 10px 14px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 8px;\r\n}\r\n.tm-drawer-foot {\r\n  flex: none;\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  padding: 8px 14px;\r\n  border-top: 1px solid var(--dsw-alias-border-l1);\r\n  font-size: 11px;\r\n  color: var(--dsw-alias-label-tertiary);\r\n}\r\n.tm-kv {\r\n  display: grid;\r\n  grid-template-columns: max-content minmax(0, 1fr);\r\n  gap: 3px 10px;\r\n  margin: 0;\r\n  font-size: 12px;\r\n}\r\n.tm-kv dt { color: var(--dsw-alias-label-tertiary); }\r\n.tm-kv dd { margin: 0; color: var(--dsw-alias-label-primary); word-break: break-all; }\r\n.tm-viewer-pre {\r\n  margin: 0;\r\n  padding: 8px 10px;\r\n  border-radius: var(--dsw-radius-md);\r\n  background: var(--dsw-alias-markdown-code-block);\r\n  color: var(--dsw-alias-label-secondary);\r\n  font-family: var(--dsh-font-family-code), ui-monospace, monospace;\r\n  font-size: 11px;\r\n  line-height: 1.5;\r\n  white-space: pre-wrap;\r\n  word-break: break-word;\r\n}\r\n@media (max-width: 640px) {\r\n  .tm-drawer { width: 100%; }\r\n}\r\n/* ---------- Phase 3\uFF1A\u4E0A\u4E0B\u6587\u5206\u6790 ---------- */\r\n.tm-stackbar {\r\n  display: flex;\r\n  height: 10px;\r\n  border-radius: 5px;\r\n  overflow: hidden;\r\n  background: var(--dsw-alias-bg-mask-2);\r\n}\r\n.tm-stackbar-seg { display: block; height: 100%; }\r\n.tm-source-list {\r\n  list-style: none;\r\n  margin: 0;\r\n  padding: 0;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 4px;\r\n  max-height: 240px;\r\n  overflow: auto;\r\n}\r\n.tm-source-item { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--dsw-alias-label-secondary); }\r\n.tm-source-name { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\r\n.tm-source-value { flex: none; color: var(--dsw-alias-label-primary); font-variant-numeric: tabular-nums; }\r\n.tm-occ { display: flex; flex-direction: column; gap: 6px; padding: 6px 0 8px; }\r\n.tm-occ .tm-table { font-size: 11px; }\r\n@media (max-width: 640px) {\r\n  .tm-source-name { max-width: 42vw; }\r\n}\r\n/* ---------- Phase 4\uFF1A\u6A21\u6001\u6846 / \u591A\u884C\u6587\u672C / \u6458\u8981\u7F51\u683C ---------- */\r\n.tm-modal-backdrop {\r\n  position: fixed;\r\n  inset: 0;\r\n  z-index: 95;\r\n  background: var(--dsw-alias-bg-mask-1);\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 16px;\r\n}\r\n.tm-modal {\r\n  width: min(560px, 94vw);\r\n  max-height: 86vh;\r\n  display: flex;\r\n  flex-direction: column;\r\n  background: var(--dsw-alias-bg-layer-1);\r\n  border: 1px solid var(--dsw-alias-border-l2);\r\n  border-radius: var(--dsw-radius-md);\r\n}\r\n.tm-modal-head {\r\n  flex: none;\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  padding: 10px 14px;\r\n  border-bottom: 1px solid var(--dsw-alias-border-l1);\r\n}\r\n.tm-modal-body {\r\n  flex: 1 1 auto;\r\n  min-height: 0;\r\n  overflow: auto;\r\n  padding: 12px 14px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 10px;\r\n}\r\n.tm-modal-foot {\r\n  flex: none;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: flex-end;\r\n  gap: 8px;\r\n  padding: 8px 14px;\r\n  border-top: 1px solid var(--dsw-alias-border-l1);\r\n}\r\n.tm-textarea {\r\n  width: 100%;\r\n  box-sizing: border-box;\r\n  min-height: 46px;\r\n  padding: 6px 8px;\r\n  border-radius: var(--dsw-radius-xs);\r\n  border: 1px solid var(--dsw-alias-border-l2);\r\n  background: var(--dsw-alias-bg-base);\r\n  color: var(--dsw-alias-label-primary);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  line-height: 1.5;\r\n  resize: vertical;\r\n}\r\n.tm-textarea:focus { outline: none; border-color: var(--dsw-focus-ring-color); }\r\n.tm-summary-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 8px; }\r\n.tm-summary-field { min-width: 0; }\r\n.tm-drawer-wide { width: min(960px, 96vw); }\r\n.tm-check {\r\n  width: 13px;\r\n  height: 13px;\r\n  margin: 0;\r\n  cursor: pointer;\r\n  accent-color: var(--dsw-alias-state-business-primary);\r\n}\r\n@media (max-width: 640px) {\r\n  .tm-summary-grid { grid-template-columns: 1fr; }\r\n  .tm-drawer-wide { width: 100%; }\r\n}\r\n/* ---------- Phase 4 \u4FEE\u6B63\uFF1A\u4EFB\u52A1\u8868\u5217\u5BBD\u6536\u655B\uFF0C1600 \u4E0B\u4E0D\u518D\u6A2A\u5411\u88C1\u5207 ---------- */\r\n.tm-page { overflow: hidden; }\r\n.tm-cell-name { max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\r\n.tm-cell-project { max-width: 150px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\r\n.tm-cell-time { white-space: nowrap; }\r\n.tm-table .tm-select { min-width: 0; width: 104px; padding: 0 4px; }\r\n.tm-table td.tm-num, .tm-table th.tm-num { padding-left: 6px; padding-right: 6px; }\r\n@media (max-width: 1100px) {\r\n  .tm-cell-name { max-width: 150px; }\r\n  .tm-cell-project { max-width: 110px; }\r\n}\r\n@media (max-width: 640px) {\r\n  .tm-cell-name { max-width: 120px; }\r\n  .tm-cell-project { max-width: 90px; }\r\n}\r\n/* ============================ Phase 5\uFF1A\u7A84\u5C4F\u6807\u7B7E\u680F\u6A2A\u5411\u6EDA\u52A8 + \u6EA2\u51FA\u81EA\u67E5\u4FEE\u6B63 ============================ */\r\n\r\n/* \u6807\u7B7E\u680F\uFF1A\u5355\u884C\u6A2A\u5411\u6EDA\u52A8\uFF0C\u9690\u85CF\u6EDA\u52A8\u6761\uFF081600/897 \u4E0D\u51FA\u73B0\u6EDA\u52A8\u6761\uFF0C390 \u53EF\u6ED1\u52A8\uFF09 */\r\n\r\n/* \u9875\u9762\u4E3B\u4F53\u53EA\u7EB5\u5411\u6EDA\u52A8\uFF1A\u6A2A\u5411\u6EA2\u51FA\u4EA4\u7ED9\u5404\u8868\u683C\u5BB9\u5668\u81EA\u5DF1\u5904\u7406 */\r\n.tm-body { overflow-x: hidden; }\r\n.tm-tablewrap { min-width: 0; }\r\n\r\n/* \u5206\u533A\u6807\u9898/\u5DE5\u5177\u884C\u53EF\u6362\u884C\uFF0C\u907F\u514D 390 \u4E0B\u6EA2\u51FA */\r\n.tm-section-head { flex-wrap: wrap; row-gap: 4px; }\r\n.tm-row-end { flex-wrap: wrap; }\r\n.tm-pager { flex-wrap: wrap; row-gap: 4px; }\r\n\r\n/* \u62BD\u5C49/\u5F39\u7A97\u5E95\u90E8\u6309\u94AE\u884C\u53EF\u6362\u884C */\r\n.tm-drawer-foot, .tm-modal-foot { flex-wrap: wrap; row-gap: 6px; }\r\n\r\n/* \u7A84\u5C4F\uFF1A\u5E2E\u52A9\u6C14\u6CE1\u6539\u4E3A\u5E95\u90E8\u6D6E\u5C42\uFF0C\u5F7B\u5E95\u907F\u514D\u6C14\u6CE1\u6A2A\u5411\u6EA2\u51FA/\u88AB\u88C1\u5207 */\r\n@media (max-width: 640px) {\r\n  .tm-help-tip {\r\n    position: fixed;\r\n    left: 12px;\r\n    right: 12px;\r\n    bottom: 16px;\r\n    top: auto;\r\n    width: auto;\r\n    max-width: none;\r\n    transform: none;\r\n    z-index: 70;\r\n  }\r\n  .tm-head { row-gap: 4px; }\r\n  .tm-drawer-head { flex-wrap: wrap; row-gap: 4px; }\r\n}\r\n/* \u53F3\u5BF9\u9F50\u5DE5\u5177\u884C\u91CC\u7684\u5E2E\u52A9\u6C14\u6CE1\u6539\u4E3A\u53F3\u951A\u5B9A\uFF0C\u907F\u514D\u8D34\u53F3\u8FB9\u7F18\u65F6\u88AB\u88C1\u5207 */\r\n.tm-row-end .tm-help-tip { left: auto; right: 0; }\r\n/* ---- live usage strip\uFF08\u4F1A\u8BDD\u8F68\u8FF9\u4E0B\u65B9\uFF0C\u975E\u60AC\u6D6E\u7A97\uFF09---- */\r\n/* \u5BBF\u4E3B\u628A\u5B83\u6E32\u67D3\u5728 composer \u5361\u7247\u7684 dock \u5BB9\u5668\u91CC\uFF1B\u5361\u7247\u5185\u7684\u5BB9\u5668\u53EF\u80FD\u4E0D\u53C2\u4E0E flex/block \u5E03\u5C40\uFF0C\r\n   `position: relative !important` \u8BA9\u5B83\u56DE\u5230\u5361\u7247\u81EA\u8EAB\u76D2\u5B50\u5185\uFF08\u4E0D\u518D\u6D6E\u5230\u5C4F\u5E55\u9876\u90E8\uFF09\uFF0C\r\n   \u518D\u7528 margin \u5C45\u4E2D\uFF0C\u4EA7\u751F\u300C\u8F68\u8FF9\u4E0B\u9762\u4E00\u884C\u300D\u7684\u89C6\u89C9\u4F4D\u7F6E\u3002 */\r\n.tm-livebar {\r\n  /* Theme-adaptive: uses DSH light/dark alias tokens so the strip follows the app theme. */\r\n  position: relative !important;\r\n  inset: auto !important;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 4px;\r\n  margin: 0 auto 6px;\r\n  padding: 6px 8px 6px 10px;\r\n  width: fit-content;\r\n  max-width: min(760px, calc(100% - 24px));\r\n  border-radius: 10px;\r\n  border: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.3));\r\n  background: var(--dsw-alias-bg-layer-1, #16181d);\r\n  color: var(--dsw-alias-label-primary, #f2f5fa);\r\n  font-size: 12px;\r\n  line-height: 1.2;\r\n}\r\n.tm-livebar-row { display: flex; align-items: center; gap: 6px; min-width: 0; }\r\n.tm-livebar-main {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 14px;\r\n  border: 0;\r\n  background: transparent;\r\n  color: inherit;\r\n  font: inherit;\r\n  cursor: pointer;\r\n  padding: 2px 6px;\r\n  border-radius: 8px;\r\n  min-width: 0;\r\n  overflow-x: auto;\r\n  scrollbar-width: none;\r\n}\r\n.tm-livebar-main::-webkit-scrollbar { display: none; }\r\n.tm-livebar-main:hover { background: var(--dsw-alias-bg-layer-2, rgba(127, 127, 127, 0.12)); }\r\n.tm-livebar-item { display: inline-flex; align-items: baseline; gap: 4px; white-space: nowrap; color: inherit; }\r\n.tm-livebar-item b { font-weight: 600; font-variant-numeric: tabular-nums; color: inherit; }\r\n.tm-livebar-item em { font-style: normal; font-size: 11px; color: var(--dsw-alias-label-secondary, rgba(127, 127, 127, 0.9)); }\r\n.tm-livebar-strong b { color: var(--dsw-alias-brand-primary, #4c8dff); }\r\n.tm-livebar-price b { color: var(--dsw-alias-state-success-primary, #3fae76); }\r\n/* \u4E0A\u4E0B\u6587\u5360\u7A97\u53E3\u6BD4\u4F8B\uFF1A\u7EC6\u8FDB\u5EA6\u6761 + \u7528\u6237\u8BBE\u5B9A\u7684\u538B\u7F29\u89E6\u53D1\u7EBF\uFF08\u4EC5\u63D0\u793A\uFF0C\u4E0D\u89E6\u53D1\u538B\u7F29\uFF09 */\r\n.tm-livebar-track {\r\n  position: relative;\r\n  height: 3px;\r\n  margin: 0 6px 1px;\r\n  border-radius: 999px;\r\n  background: var(--dsw-alias-bg-layer-2, rgba(127, 127, 127, 0.16));\r\n  overflow: visible;\r\n}\r\n.tm-livebar-bar {\r\n  height: 100%;\r\n  border-radius: 999px;\r\n  background: var(--dsw-alias-brand-primary, #4c8dff);\r\n  transition: width 300ms ease;\r\n}\r\n.tm-livebar-marker {\r\n  position: absolute;\r\n  top: -2px;\r\n  width: 2px;\r\n  height: 7px;\r\n  border-radius: 1px;\r\n  background: var(--dsw-alias-state-warning-primary, #d9a441);\r\n}\r\n.tm-livebar-action {\r\n  border: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.3));\r\n  background: transparent;\r\n  color: inherit;\r\n  font: inherit;\r\n  font-size: 11px;\r\n  padding: 2px 8px;\r\n  border-radius: 999px;\r\n  cursor: pointer;\r\n  white-space: nowrap;\r\n}\r\n.tm-livebar-action:hover { background: var(--dsw-alias-bg-layer-2, rgba(127, 127, 127, 0.12)); }\r\n.tm-livebar-note { font-size: 11px; color: var(--dsw-alias-label-secondary, rgba(127, 127, 127, 0.9)); white-space: nowrap; }\r\n.tm-livebar-hide {\r\n  border: 0;\r\n  background: transparent;\r\n  color: var(--dsw-alias-label-secondary, rgba(127, 127, 127, 0.9));\r\n  opacity: 0.9;\r\n  font-size: 14px;\r\n  line-height: 1;\r\n  cursor: pointer;\r\n  padding: 2px 4px;\r\n  border-radius: 50%;\r\n}\r\n.tm-livebar-hide:hover { opacity: 1; background: var(--dsw-alias-bg-layer-2, rgba(127, 127, 127, 0.12)); }\r\n.tm-livebar-context {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  height: 18px;\r\n  padding: 0 6px;\r\n  border-radius: 999px;\r\n  font-size: 11px;\r\n  font-variant-numeric: tabular-nums;\r\n  color: var(--dsw-alias-brand-primary, #4c8dff);\r\n  background: color-mix(in srgb, var(--dsw-alias-brand-primary, #4c8dff) 10%, transparent);\r\n  white-space: nowrap;\r\n}.tm-livebar-collapsed {\r\n  display: block;\r\n  margin: 0 auto 4px;\r\n  border: 1px dashed var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.3));\r\n  background: transparent;\r\n  color: var(--dsw-alias-label-secondary, rgba(127, 127, 127, 0.9));\r\n  font-size: 11px;\r\n  padding: 1px 8px;\r\n  border-radius: 999px;\r\n  cursor: pointer;\r\n}\r\n@media (max-width: 640px) {\r\n  .tm-livebar { font-size: 11px; max-width: calc(100% - 12px); padding: 5px 6px 5px 8px; }\r\n  .tm-livebar-main { gap: 8px; }\r\n  .tm-livebar-note { display: none; }\r\n}/* ============================ Phase 5\uFF1A\u7A84\u5C4F\u6807\u7B7E\u680F\u6A2A\u5411\u6EDA\u52A8 + \u6EA2\u51FA\u81EA\u67E5\u4FEE\u6B63 ============================ */\r\n\r\n/* \u6807\u7B7E\u680F\uFF1A\u5355\u884C\u6A2A\u5411\u6EDA\u52A8\uFF0C\u9690\u85CF\u6EDA\u52A8\u6761\uFF081600/897 \u4E0D\u51FA\u73B0\u6EDA\u52A8\u6761\uFF0C390 \u53EF\u6ED1\u52A8\uFF09 */\r\n\r\n/* \u9875\u9762\u4E3B\u4F53\u53EA\u7EB5\u5411\u6EDA\u52A8\uFF1A\u6A2A\u5411\u6EA2\u51FA\u4EA4\u7ED9\u5404\u8868\u683C\u5BB9\u5668\u81EA\u5DF1\u5904\u7406 */\r\n.tm-body { overflow-x: hidden; }\r\n.tm-tablewrap { min-width: 0; }\r\n\r\n/* \u5206\u533A\u6807\u9898/\u5DE5\u5177\u884C\u53EF\u6362\u884C\uFF0C\u907F\u514D 390 \u4E0B\u6EA2\u51FA */\r\n.tm-section-head { flex-wrap: wrap; row-gap: 4px; }\r\n.tm-row-end { flex-wrap: wrap; }\r\n.tm-pager { flex-wrap: wrap; row-gap: 4px; }\r\n\r\n/* \u62BD\u5C49/\u5F39\u7A97\u5E95\u90E8\u6309\u94AE\u884C\u53EF\u6362\u884C */\r\n.tm-drawer-foot, .tm-modal-foot { flex-wrap: wrap; row-gap: 6px; }\r\n\r\n/* \u7A84\u5C4F\uFF1A\u5E2E\u52A9\u6C14\u6CE1\u6539\u4E3A\u5E95\u90E8\u6D6E\u5C42\uFF0C\u5F7B\u5E95\u907F\u514D\u6C14\u6CE1\u6A2A\u5411\u6EA2\u51FA/\u88AB\u88C1\u5207 */\r\n@media (max-width: 640px) {\r\n  .tm-help-tip {\r\n    position: fixed;\r\n    left: 12px;\r\n    right: 12px;\r\n    bottom: 16px;\r\n    top: auto;\r\n    width: auto;\r\n    max-width: none;\r\n    transform: none;\r\n    z-index: 70;\r\n  }\r\n  .tm-head { row-gap: 4px; }\r\n  .tm-drawer-head { flex-wrap: wrap; row-gap: 4px; }\r\n}\r\n/* \u53F3\u5BF9\u9F50\u5DE5\u5177\u884C\u91CC\u7684\u5E2E\u52A9\u6C14\u6CE1\u6539\u4E3A\u53F3\u951A\u5B9A\uFF0C\u907F\u514D\u8D34\u53F3\u8FB9\u7F18\u65F6\u88AB\u88C1\u5207 */\r\n.tm-row-end .tm-help-tip { left: auto; right: 0; }\r\n/* ---- live top overlay ---- */\r\n.tm-livebar {\r\n  /* Theme-adaptive: uses DSH light/dark alias tokens so the strip follows the app theme. */\r\n  position: fixed;\r\n  top: 10px;\r\n  left: 50%;\r\n  transform: translateX(-50%);\r\n  z-index: 1200;\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  padding: 4px 6px 4px 10px;\r\n  border-radius: 999px;\r\n  border: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.3));\r\n  background: var(--dsw-alias-bg-layer-1, #16181d);\r\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.16);\r\n  backdrop-filter: blur(10px);\r\n  color: var(--dsw-alias-label-primary, #f2f5fa);\r\n  font-size: 12px;\r\n  line-height: 1.2;\r\n  max-width: calc(100vw - 32px);\r\n}\r\n.tm-livebar-main {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 14px;\r\n  border: 0;\r\n  background: transparent;\r\n  color: inherit;\r\n  font: inherit;\r\n  cursor: pointer;\r\n  padding: 2px 4px;\r\n  border-radius: 999px;\r\n}\r\n.tm-livebar-main:hover { background: var(--dsw-alias-bg-layer-2, rgba(127, 127, 127, 0.12)); }\r\n.tm-livebar-item { display: inline-flex; align-items: baseline; gap: 4px; white-space: nowrap; color: inherit; }\r\n.tm-livebar-item b { font-weight: 600; font-variant-numeric: tabular-nums; color: inherit; }\r\n.tm-livebar-item em { font-style: normal; font-size: 11px; color: var(--dsw-alias-label-secondary, rgba(127, 127, 127, 0.9)); }\r\n.tm-livebar-price b { color: var(--dsw-alias-state-success-primary, #3fae76); }\r\n.tm-livebar-action {\r\n  border: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.3));\r\n  background: transparent;\r\n  color: inherit;\r\n  font: inherit;\r\n  font-size: 11px;\r\n  padding: 2px 8px;\r\n  border-radius: 999px;\r\n  cursor: pointer;\r\n}\r\n.tm-livebar-action:hover { background: var(--dsw-alias-bg-layer-2, rgba(127, 127, 127, 0.12)); }\r\n.tm-livebar-note { font-size: 11px; color: var(--dsw-alias-label-secondary, rgba(127, 127, 127, 0.9)); white-space: nowrap; }\r\n.tm-livebar-hide {\r\n  border: 0;\r\n  background: transparent;\r\n  color: var(--dsw-alias-label-secondary, rgba(127, 127, 127, 0.9));\r\n  opacity: 0.9;\r\n  font-size: 14px;\r\n  line-height: 1;\r\n  cursor: pointer;\r\n  padding: 2px 4px;\r\n  border-radius: 50%;\r\n}\r\n.tm-livebar-hide:hover { opacity: 1; background: var(--dsw-alias-bg-layer-2, rgba(127, 127, 127, 0.12)); }\r\n@media (max-width: 640px) {\r\n  .tm-livebar { top: 6px; gap: 2px; padding: 3px 4px 3px 8px; font-size: 11px; }\r\n  .tm-livebar-main { gap: 8px; }\r\n  .tm-livebar-extra { display: none; }\r\n  .tm-livebar-note { display: none; }\r\n}\r\n/* \u5B98\u65B9\u6A21\u578B\u9009\u62E9\u5668\u7684\u540D\u5B57\u6807\u7B7E\uFF08\u6211\u4EEC\u7684\u63D2\u69FD\u5360\u7528\u8005\u5FC5\u987B\u5B8C\u6574\u6E32\u67D3\u540D\u5B57\uFF09 */\r\n.tm-model-label-name { display: inline; }\r\n.tm-model-label-auto {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  margin-left: 6px;\r\n  padding: 0 4px;\r\n  height: 14px;\r\n  border-radius: 4px;\r\n  font-size: 9px;\r\n  line-height: 14px;\r\n  letter-spacing: 0.04em;\r\n  font-weight: 600;\r\n  color: var(--dsw-alias-brand-primary, #4c8dff);\r\n  background: color-mix(in srgb, var(--dsw-alias-brand-primary, #4c8dff) 12%, transparent);\r\n  vertical-align: middle;\r\n}\r\n/* \u6781\u7B80\u7248\uFF1A\u4E24\u6392\u5404 5 \u683C\uFF08\u4E00\u884C 5 \u4E2A\uFF0C\u77ED\u6807\u7B7E\uFF09 */\r\n/* \u4E00\u6392 10 \u683C\uFF08\u7528\u6237\u8981\u6C42\uFF1A\u5408\u5E76\u6210\u4E00\u6392\uFF09 */\r\n.tm-metrics-10 { grid-template-columns: repeat(10, minmax(0, 1fr)) !important; }\r\n.tm-metrics-10 .tm-card { padding: 9px 10px; }\r\n.tm-metrics-10 .tm-card-label { font-size: 11px; }\r\n.tm-metrics-10 .tm-card-value { font-size: 18px; }\r\n@media (max-width: 1500px) {\r\n  .tm-metrics-10 { grid-template-columns: repeat(5, minmax(0, 1fr)) !important; }\r\n}\r\n.tm-metrics-5 { grid-template-columns: repeat(5, minmax(0, 1fr)) !important; }\r\n.tm-metrics-5 .tm-card { padding: 9px 12px; }\r\n.tm-metrics-5 .tm-card-label { font-size: 12px; }\r\n.tm-metrics-5 .tm-card-value { font-size: 20px; }\r\n@media (max-width: 900px) {\r\n  .tm-metrics-5 { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; }\r\n}\r\n@media (max-width: 560px) {\r\n  .tm-metrics-5 { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }\r\n}\r\n/* ---- \u603B\u89C8\u91CD\u6392\uFF1A\u8303\u56F4\u6761 / \u4E24\u6392\u4E94\u5217\u6307\u6807 / \u7D27\u51D1\u8D8B\u52BF ---- */\r\n.tm-scope {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  flex-wrap: wrap;\r\n  padding: 2px 0 0;\r\n}\r\n.tm-scope-title { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-secondary); }\r\n.tm-scope-note { font-size: 11px; color: var(--dsw-alias-label-tertiary); }\r\n.tm-metrics {\r\n  display: grid;\r\n  grid-template-columns: repeat(10, minmax(0, 1fr));\r\n  gap: var(--tm-s2, 8px);\r\n}\r\n.tm-metrics > .tm-card {\r\n  padding: 8px 10px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 2px;\r\n  min-height: 0;\r\n}\r\n.tm-metrics .tm-card-label { font-size: 11px; }\r\n.tm-metrics .tm-card-value { font-size: 17px; }\r\n.tm-help-line { display: block; }\r\n.tm-cols-trend { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: start; }\r\n.tm-cols-trend > .tm-stack:first-child { border: 1px solid var(--dsw-alias-border-l1); border-radius: var(--dsw-radius-md); background: var(--dsw-alias-bg-layer-1); padding: 10px 12px; }\r\n.tm-trend-charts { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 10px; }\r\n.tm-trend-compact .tm-label { font-size: 11px; color: var(--dsw-alias-label-tertiary); }\r\n.tm-trend-compact .tm-chart { height: 64px; }\r\n@media (max-width: 1100px) {\r\n  .tm-metrics { grid-template-columns: repeat(5, minmax(0, 1fr)); }\r\n  .tm-cols-trend { grid-template-columns: 1fr; }\r\n}\r\n@media (max-width: 760px) {\r\n  .tm-metrics { grid-template-columns: repeat(2, minmax(0, 1fr)); }\r\n  .tm-trend-charts { grid-template-columns: 1fr; }\r\n}\r\n/* ============================ \u603B\u89C8\uFF1A\u5207\u6362\u5F0F\u9762\u677F ============================ */\r\n.tm-panel {\r\n  border: 1px solid var(--dsw-alias-border-l1);\r\n  border-radius: var(--dsw-radius-md);\r\n  background: var(--dsw-alias-bg-layer-1);\r\n  display: flex;\r\n  flex-direction: column;\r\n  min-width: 0;\r\n}\r\n.tm-panel-tabs {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  padding: 6px 8px;\r\n  border-bottom: 1px solid var(--dsw-alias-border-l1);\r\n  flex-wrap: wrap;\r\n}\r\n.tm-panel-tab {\r\n  border: 1px solid transparent;\r\n  background: transparent;\r\n  color: var(--dsw-alias-label-secondary);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  height: 28px;\r\n  padding: 0 12px;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n}\r\n.tm-panel-tab:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }\r\n.tm-panel-tab.is-active {\r\n  background: color-mix(in srgb, var(--dsw-alias-brand-primary, #4c8dff) 12%, transparent);\r\n  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary, #4c8dff) 35%, transparent);\r\n  color: var(--dsw-alias-label-primary);\r\n  font-weight: 600;\r\n}\r\n.tm-panel-body { padding: 12px 14px 14px; min-height: 300px; }\r\n.tm-trend-full { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 16px; }\r\n.tm-trend-block { display: flex; flex-direction: column; gap: 6px; min-width: 0; }\r\n.tm-trend-label { font-size: 12px; color: var(--dsw-alias-label-secondary); }\r\n.tm-panel-split { display: grid; grid-template-columns: minmax(240px, 320px) minmax(0, 1fr); gap: 16px; align-items: center; }\r\n.tm-rank-wide .tm-rank-name { max-width: 46%; }\r\n.tm-rank-note { font-size: 11px; color: var(--dsw-alias-label-tertiary); }\r\n@media (max-width: 900px) {\r\n  .tm-trend-full, .tm-panel-split { grid-template-columns: 1fr; }\r\n}\r\n/* \u5361\u7247\uFF1A\u4E00\u884C\u53EA\u6709\u300C\u540D\u79F0 + ? + \u6570\u503C\u300D\uFF0C\u4E0D\u7559\u7A7A\u884C */\r\n.tm-card { min-height: 52px; justify-content: center; }\r\n/* ---- \u4F1A\u8BDD\u7B2C\u4E8C\u884C\u7684\u53EA\u8BFB\u6570\u636E\u680F\uFF08\u4E94\u9879\u771F\u5B9E\u7EDF\u8BA1\uFF0C\u7EAF\u6587\u5B57\u3001\u65E0\u5BB9\u5668\uFF09 ---- */\r\n.tm-live-readonly {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 2px;\r\n  margin-inline: auto;\r\n  padding: 0 6px;\r\n  font-size: 12px;\r\n  line-height: 20px;\r\n  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-secondary));\r\n  white-space: nowrap;\r\n  user-select: text;\r\n  pointer-events: none;\r\n  overflow: hidden;\r\n}\r\n.tm-live-readonly .tm-live-brand {\r\n  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-secondary));\r\n  font-weight: 600;\r\n  margin-right: 6px;\r\n  opacity: 0.85;\r\n}\r\n.tm-live-readonly .tm-live-group { display: inline-flex; align-items: baseline; gap: 4px; margin-left: 6px; }\r\n.tm-live-readonly .tm-live-sep { opacity: 0.3; margin-right: 4px; }\r\n.tm-live-readonly .tm-live-label { color: var(--dsw-alias-label-caption, var(--dsw-alias-label-secondary)); }\r\n.tm-live-readonly .tm-live-number {\r\n  color: var(--dsw-alias-label-primary, #ffffff);\r\n  font-weight: 600;\r\n  font-variant-numeric: tabular-nums;\r\n}\r\n.tm-live-readonly .tm-live-good { color: var(--dsw-alias-state-success-primary, #3fae76); }\r\n/* \u7A84\u5C4F\u6309\u4F18\u5148\u7EA7\u6536\u7F29\uFF1A\u5148\u9690\u85CF\u5F53\u524D\u4E0A\u4E0B\u6587\uFF0C\u518D\u9690\u85CF\u7D2F\u8BA1\u8F93\u5165\uFF0C\u518D\u9690\u85CF\u8BA1\u8D39\u8F93\u5165\uFF0C\u6700\u540E\u53EA\u7559\u538B\u7F29\u51CF\u5C11\u4E0E\u7F13\u5B58\u547D\u4E2D\u3002 */\r\n@media (max-width: 1280px) {\r\n  .tm-live-readonly .tm-live-context { display: none; }\r\n}\r\n@media (max-width: 1120px) {\r\n  .tm-live-readonly .tm-live-input { display: none; }\r\n}\r\n@media (max-width: 980px) {\r\n  .tm-live-readonly .tm-live-billable { display: none; }\r\n}\r\n@media (max-width: 840px) {\r\n  .tm-live-readonly .tm-live-brand { display: none; }\r\n  .tm-live-readonly .tm-live-label { display: none; }\r\n}\r\n\r\n/* ---- \u6536\u76CA\u4F30\u7B97\u9762\u677F\uFF08\u7D27\u51D1\u8868\u683C\uFF0C\u65E0\u5BB9\u5668\u5305\u88F9\uFF09 ---- */\r\n.tm-benefit { display: flex; flex-direction: column; gap: 14px; }\r\n.tm-benefit .tm-section { border: none; background: transparent; padding: 0; }\r\n.tm-benefit-table { width: 100%; border-collapse: collapse; font-size: 12px; }\r\n.tm-benefit-table th {\r\n  text-align: left;\r\n  font-weight: 500;\r\n  color: var(--dsw-alias-label-caption, var(--dsw-alias-label-secondary));\r\n  padding: 4px 8px 4px 0;\r\n  border-bottom: 1px solid var(--dsw-alias-border-l1);\r\n  white-space: nowrap;\r\n}\r\n.tm-benefit-table td {\r\n  padding: 5px 8px 5px 0;\r\n  color: var(--dsw-alias-label-primary);\r\n  border-bottom: 1px solid color-mix(in srgb, var(--dsw-alias-border-l1) 55%, transparent);\r\n  font-variant-numeric: tabular-nums;\r\n}\r\n.tm-benefit-table td:first-child { color: var(--dsw-alias-label-primary); }\r\n.tm-benefit-good { color: var(--dsw-alias-state-success-primary, #3fae76); font-weight: 600; }\r\n.tm-benefit-sub { color: var(--dsw-alias-label-caption, var(--dsw-alias-label-secondary)); font-size: 11px; margin-left: 2px; }\r\n.tm-hint-line { font-size: 11px; color: var(--dsw-alias-label-caption, var(--dsw-alias-label-secondary)); line-height: 1.6; }\r\n.tm-benefit-assumptions { margin: 6px 0 0; padding-left: 16px; font-size: 11px; color: var(--dsw-alias-label-caption, var(--dsw-alias-label-secondary)); line-height: 1.6; }\r\n@media (max-width: 900px) { .tm-benefit-table { font-size: 11px; } }\r\n\r\n/* ============================ Phase 5\uFF1AAUTO \u81EA\u52A8\u63A8\u7406 ============================ */\r\n\r\n/* composer \u5DE5\u5177\u884C\u63A7\u4EF6\uFF1A\u4E0E\u5B98\u65B9\u6A21\u578B/\u63A8\u7406\u6863\u4F4D\u9009\u62E9\u5668\u540C\u6392\uFF0C\u4E3B\u9898\u81EA\u9002\u5E94\u3001\u7D27\u51D1 */\r\n.tm-auto-control { display: inline-flex; align-items: center; min-width: 0; }\r\n.tm-auto-chip {\r\n  display: inline-flex; align-items: center; gap: 5px;\r\n  height: 26px; padding: 0 8px; box-sizing: border-box; max-width: 136px;\r\n  border: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.32));\r\n  border-radius: var(--dsw-radius-xs, 6px);\r\n  background: transparent; color: var(--dsw-alias-label-secondary, rgba(127, 127, 127, 0.95));\r\n  font: inherit; font-size: 12px; line-height: 1; white-space: nowrap; cursor: pointer;\r\n}\r\n.tm-auto-chip:hover { background: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, 0.12)); color: var(--dsw-alias-label-primary, #f2f5fa); }\r\n.tm-auto-chip:focus-visible { outline: none; box-shadow: 0 0 0 var(--dsw-focus-ring-width, 2px) var(--dsw-focus-ring-color, #4c8dff); }\r\n.tm-auto-chip.is-auto {\r\n  color: var(--dsw-alias-state-business-primary, #4c8dff);\r\n  border-color: var(--dsw-alias-state-business-primary, #4c8dff);\r\n  background: var(--dsw-alias-state-business-tertiary, rgba(76, 141, 255, 0.12));\r\n}\r\n.tm-auto-chip-dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; opacity: 0.5; flex: none; }\r\n.tm-auto-chip.is-auto .tm-auto-chip-dot { opacity: 1; }\r\n.tm-auto-chip-label { overflow: hidden; text-overflow: ellipsis; }\r\n.tm-auto-chip-caret { flex: none; opacity: 0.7; }\r\n\r\n/* \u83DC\u5355 portal \u5230 document.body\uFF08composer \u533A\u57DF\u7EA6\u675F\uFF09 */\r\n.tm-auto-menu {\r\n  position: fixed; z-index: 1400; width: 304px; max-width: calc(100vw - 16px);\r\n  max-height: min(70vh, 460px); overflow: auto; box-sizing: border-box; padding: 6px;\r\n  border-radius: var(--dsw-radius-md, 10px);\r\n  border: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.32));\r\n  background: var(--dsw-alias-bg-layer-2, #1c1f26);\r\n  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.28);\r\n  color: var(--dsw-alias-label-primary, #f2f5fa);\r\n  font: inherit; font-size: 12px; line-height: 1.45;\r\n}\r\n.tm-auto-menu-head { display: flex; align-items: center; gap: 6px; padding: 4px 6px 6px; }\r\n.tm-auto-menu-title { font-weight: 600; font-size: 12px; }\r\n.tm-auto-menu-sub { padding: 2px 6px; font-size: 11px; color: var(--dsw-alias-label-tertiary, rgba(127, 127, 127, 0.9)); }\r\n.tm-auto-menu-divider { height: 1px; margin: 5px 4px; background: var(--dsw-alias-border-l1, rgba(127, 127, 127, 0.18)); }\r\n.tm-auto-option {\r\n  display: flex; align-items: flex-start; gap: 7px; width: 100%; box-sizing: border-box;\r\n  padding: 6px 8px; border: none; border-radius: var(--dsw-radius-sm, 6px);\r\n  background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer;\r\n}\r\n.tm-auto-option:hover { background: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, 0.12)); }\r\n.tm-auto-option:disabled { opacity: 0.55; cursor: default; }\r\n.tm-auto-option:focus-visible { outline: none; box-shadow: 0 0 0 var(--dsw-focus-ring-width, 2px) var(--dsw-focus-ring-color, #4c8dff); }\r\n.tm-auto-check { width: 12px; flex: none; line-height: 17px; font-size: 11px; color: var(--dsw-alias-state-business-primary, #4c8dff); }\r\n.tm-auto-option-text { display: flex; flex-direction: column; gap: 1px; min-width: 0; }\r\n.tm-auto-option-title { display: flex; align-items: center; gap: 4px; font-size: 12px; }\r\n.tm-auto-option-code {\r\n  font-family: var(--dsh-font-family-code, ui-monospace, monospace); font-size: 10px;\r\n  padding: 0 3px; border-radius: 3px;\r\n  border: 1px solid var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.3));\r\n  color: var(--dsw-alias-label-tertiary, rgba(127, 127, 127, 0.9));\r\n}\r\n.tm-auto-option-sub { font-size: 11px; color: var(--dsw-alias-label-tertiary, rgba(127, 127, 127, 0.9)); }\r\n.tm-auto-decision { display: flex; flex-direction: column; gap: 4px; padding: 2px 6px 4px; }\r\n.tm-auto-decision-head { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }\r\n.tm-auto-reasons { margin: 0; padding-left: 16px; display: flex; flex-direction: column; gap: 2px; font-size: 11px; color: var(--dsw-alias-label-secondary, rgba(127, 127, 127, 0.95)); }\r\n.tm-auto-reasons li { word-break: break-word; }\r\n.tm-auto-hint { font-size: 11px; }\r\n\r\n/* \u8BBE\u7F6E / \u603B\u89C8 / \u62A5\u544A */\r\n.tm-auto-compare { font-size: 12px; }\r\n.tm-auto-effort { display: flex; flex-direction: column; gap: 6px; }\r\n.tm-auto-effort-row { display: flex; align-items: center; gap: 6px; font-size: 12px; }\r\n.tm-auto-effort-name { flex: none; width: 58px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dsw-alias-label-secondary); }\r\n.tm-auto-effort-bar { flex: 1 1 auto; height: 7px; border-radius: 4px; background: var(--dsw-alias-bg-mask-2); overflow: hidden; min-width: 40px; }\r\n.tm-auto-effort-fill { display: block; height: 100%; border-radius: 4px; background: var(--dsw-alias-state-business-primary); }\r\n.tm-auto-effort-value { flex: none; width: 100px; text-align: right; font-variant-numeric: tabular-nums; color: var(--dsw-alias-label-primary); }\r\n.tm-cell-reason { max-width: 240px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\r\n\r\n@media (max-width: 640px) {\r\n  .tm-auto-chip { max-width: 104px; padding: 0 6px; }\r\n  .tm-auto-chip-label { max-width: 64px; }\r\n  .tm-auto-menu { width: calc(100vw - 16px); max-height: 60vh; }\r\n  .tm-cell-reason { max-width: 120px; }\r\n}\r\n\r\n/* ========================================================================== */\r\n/* Visual refinement v2\uFF1A\u7EDF\u4E00\u95F4\u8DDD\u523B\u5EA6 / \u5B57\u53F7\u5C42\u7EA7 / AUTO \u9762\u677F\u4E0E composer \u63A7\u4EF6    */\r\n/* ========================================================================== */\r\n:where(.tm-page, .tm-auto-control, .tm-auto-menu) {\r\n  --tm-s1: 4px;\r\n  --tm-s2: 8px;\r\n  --tm-s3: 12px;\r\n  --tm-s4: 16px;\r\n  --tm-r-sm: 6px;\r\n  --tm-r-md: 8px;\r\n  --tm-r-lg: 12px;\r\n  --tm-line: var(--dsw-alias-border-l1, rgba(127, 127, 127, 0.22));\r\n  --tm-line-strong: var(--dsw-alias-border-l2, rgba(127, 127, 127, 0.34));\r\n  --tm-surface: var(--dsw-alias-bg-layer-1, #16181d);\r\n  --tm-surface-2: var(--dsw-alias-bg-layer-2, #1c1f26);\r\n  --tm-text: var(--dsw-alias-label-primary, #f2f5fa);\r\n  --tm-text-2: var(--dsw-alias-label-secondary, rgba(242, 245, 250, 0.72));\r\n  --tm-text-3: var(--dsw-alias-label-tertiary, rgba(242, 245, 250, 0.5));\r\n  --tm-accent: var(--dsw-alias-brand-primary, #4c8dff);\r\n  --tm-accent-soft: var(--dsw-alias-state-business-tertiary, rgba(76, 141, 255, 0.14));\r\n  --tm-ok: var(--dsw-alias-state-success-primary, #3fae76);\r\n  --tm-warn: var(--dsw-alias-state-warn-primary, #d9a34a);\r\n  --tm-shadow-card: 0 1px 2px rgba(15, 23, 42, 0.05), 0 1px 1px rgba(15, 23, 42, 0.03);\r\n  --tm-shadow-pop: 0 14px 38px rgba(15, 23, 42, 0.22), 0 2px 8px rgba(15, 23, 42, 0.12);\r\n}\r\n\r\n/* ---- \u5916\u58F3\uFF1A\u9875\u5934 / \u6807\u7B7E / \u5185\u5BB9\u533A / \u5361\u7247 / \u8868\u683C / \u7A7A\u6001 ---- */\r\n.tm-page { font-size: 13px; }\r\n.tm-head { padding: 12px var(--tm-s4) 0; gap: var(--tm-s2); }\r\n.tm-title { font-size: 15px; font-weight: 600; letter-spacing: 0.1px; }\r\n.tm-tabs { padding: var(--tm-s2) var(--tm-s4) 0; gap: 4px; }\r\n.tm-tab { height: 30px; padding: 0 var(--tm-s3); font-size: 12.5px; }\r\n.tm-body { padding: 14px var(--tm-s4) var(--tm-s3); gap: var(--tm-s3); }\r\n.tm-stack { gap: var(--tm-s3); }\r\n.tm-row { gap: var(--tm-s2); }\r\n.tm-card {\r\n  padding: 10px var(--tm-s3);\r\n  border-radius: var(--tm-r-md);\r\n  box-shadow: var(--tm-shadow-card);\r\n}\r\n.tm-card-label { font-size: 12px; }\r\n.tm-card-value { font-size: 21px; line-height: 1.2; letter-spacing: -0.2px; }\r\n.tm-card-hint { font-size: 11px; }\r\n.tm-section {\r\n  padding: var(--tm-s3) 14px;\r\n  gap: 10px;\r\n  border-radius: var(--tm-r-md);\r\n  box-shadow: var(--tm-shadow-card);\r\n}\r\n.tm-section-head { gap: var(--tm-s2); }\r\n.tm-section-title { font-size: 14px; font-weight: 600; letter-spacing: 0.1px; }\r\n.tm-table th, .tm-table td { padding: 6px 8px; }\r\n.tm-table thead th {\r\n  font-size: 11px;\r\n  font-weight: 500;\r\n  color: var(--tm-text-3);\r\n  background: var(--dsw-alias-bg-layer-1);\r\n  border-bottom: 1px solid var(--tm-line);\r\n}\r\n.tm-table tbody tr { height: 34px; }\r\n.tm-empty { padding: 20px var(--tm-s3); }\r\n.tm-pill { height: 18px; font-size: 10.5px; border-radius: 5px; }\r\n\r\n/* ---- composer AUTO \u80F6\u56CA\uFF1A\u4E0E\u5B98\u65B9\u9009\u62E9\u5668\u540C\u9AD8\uFF0828px\uFF09\u3001\u6B21\u7EA7\u8272\u3001\u72B6\u6001\u70B9 ---- */\r\n.tm-auto-control { min-width: 0; }\r\n.tm-auto-chip {\r\n  display: inline-flex; align-items: center; gap: 5px;\r\n  height: 28px; padding: 0 var(--tm-s2) 0 7px; max-width: 158px;\r\n  border: 1px solid var(--tm-line-strong);\r\n  border-radius: var(--tm-r-sm);\r\n  background: transparent;\r\n  color: var(--tm-text-2);\r\n  font: inherit; font-size: 12px; line-height: 1;\r\n  white-space: nowrap; cursor: pointer;\r\n  transition: background 120ms ease, color 120ms ease, border-color 120ms ease;\r\n}\r\n.tm-auto-chip:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--tm-text); }\r\n.tm-auto-chip:active { transform: translateY(0.5px); }\r\n.tm-auto-chip[aria-expanded="true"] { background: var(--dsw-alias-interactive-bg-hover); color: var(--tm-text); }\r\n.tm-auto-chip.is-auto {\r\n  color: var(--tm-accent);\r\n  border-color: var(--tm-accent);\r\n  border-color: color-mix(in srgb, var(--tm-accent) 40%, transparent);\r\n  background: var(--tm-accent-soft);\r\n}\r\n.tm-auto-chip-icon { display: inline-flex; align-items: center; opacity: 0.72; flex: none; }\r\n.tm-auto-chip.is-auto .tm-auto-chip-icon { opacity: 1; }\r\n.tm-auto-chip-main { display: inline-flex; align-items: baseline; gap: 4px; min-width: 0; }\r\n.tm-auto-chip-mode { font-size: 11.5px; font-weight: 600; letter-spacing: 0.2px; }\r\n.tm-auto-chip-tier { font-size: 11.5px; color: var(--tm-text-3); overflow: hidden; text-overflow: ellipsis; }\r\n.tm-auto-chip.is-auto .tm-auto-chip-tier { color: inherit; opacity: 0.82; }\r\n.tm-auto-chip-caret { flex: none; opacity: 0.55; margin-left: 1px; }\r\n\r\n/* ---- AUTO \u83DC\u5355\uFF1A\u5361\u7247\u5206\u7EC4 + \u5206\u7EC4\u6807\u9898 + \u5F53\u524D\u9879\u9AD8\u4EAE ---- */\r\n.tm-auto-menu {\r\n  width: 316px;\r\n  padding: var(--tm-s2);\r\n  border-radius: var(--tm-r-lg);\r\n  border: 1px solid var(--tm-line-strong);\r\n  background: var(--tm-surface-2);\r\n  color: var(--tm-text);\r\n  box-shadow: var(--tm-shadow-pop);\r\n  font-size: 12px;\r\n}\r\n.tm-auto-menu-head { display: flex; align-items: center; gap: 6px; padding: 6px var(--tm-s2) var(--tm-s2); }\r\n.tm-auto-menu-title { font-size: 12px; font-weight: 600; }\r\n.tm-auto-mode-pill {\r\n  margin-left: auto; display: inline-flex; align-items: center; gap: 5px;\r\n  height: 20px; padding: 0 var(--tm-s2); border-radius: 999px;\r\n  border: 1px solid var(--tm-line-strong); color: var(--tm-text-2); font-size: 10.5px;\r\n}\r\n.tm-auto-mode-pill[data-mode="auto"] {\r\n  color: var(--tm-accent);\r\n  border-color: var(--tm-accent);\r\n  border-color: color-mix(in srgb, var(--tm-accent) 40%, transparent);\r\n  background: var(--tm-accent-soft);\r\n}\r\n.tm-auto-dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }\r\n.tm-auto-group { display: flex; flex-direction: column; gap: 2px; padding: 2px 0; }\r\n.tm-auto-group + .tm-auto-group { border-top: 1px solid var(--tm-line); margin-top: var(--tm-s1); padding-top: 6px; }\r\n.tm-auto-group-title { padding: var(--tm-s1) var(--tm-s2) 2px; font-size: 10.5px; font-weight: 500; color: var(--tm-text-3); }\r\n.tm-auto-group-head { display: flex; align-items: baseline; justify-content: space-between; gap: var(--tm-s2); padding-right: var(--tm-s2); }\r\n.tm-auto-decision-meta { font-size: 10.5px; color: var(--tm-text-3); }\r\n.tm-auto-option { padding: 7px var(--tm-s2); border-radius: var(--tm-r-sm); gap: var(--tm-s2); align-items: center; }\r\n.tm-auto-option:hover { background: var(--dsw-alias-interactive-bg-hover); }\r\n.tm-auto-option.is-active { background: var(--tm-accent-soft); }\r\n.tm-auto-option:focus-visible { outline: none; box-shadow: 0 0 0 2px var(--dsw-focus-ring-color, #4c8dff); }\r\n.tm-auto-option-icon {\r\n  width: 20px; height: 20px; border-radius: var(--tm-r-sm); flex: none;\r\n  display: inline-flex; align-items: center; justify-content: center;\r\n  color: var(--tm-text-2); background: var(--dsw-alias-bg-layer-1); border: 1px solid var(--tm-line);\r\n}\r\n.tm-auto-option.is-active .tm-auto-option-icon { color: var(--tm-accent); border-color: transparent; }\r\n.tm-auto-option-text { flex: 1 1 auto; }\r\n.tm-auto-option-title { font-size: 12px; font-weight: 500; }\r\n.tm-auto-option-sub { font-size: 11px; color: var(--tm-text-3); }\r\n.tm-auto-option-check { margin-left: auto; width: 16px; text-align: center; color: var(--tm-accent); font-size: 12px; flex: none; }\r\n.tm-auto-effort-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; padding: 0 4px; }\r\n.tm-auto-effort-option {\r\n  display: flex; align-items: center; gap: 7px; min-height: 30px;\r\n  padding: 0 8px; border: 1px solid transparent; border-radius: var(--tm-r-sm);\r\n  background: transparent; color: var(--tm-text-2); font: inherit; font-size: 11.5px; cursor: pointer; text-align: left;\r\n}\r\n.tm-auto-effort-option:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--tm-text); }\r\n.tm-auto-effort-option.is-active { border-color: color-mix(in srgb, var(--tm-accent) 40%, transparent); background: var(--tm-accent-soft); color: var(--tm-accent); }\r\n.tm-auto-effort-option:focus-visible { outline: none; box-shadow: 0 0 0 2px var(--dsw-focus-ring-color, #4c8dff); }\r\n.tm-auto-effort-code { font-family: var(--dsh-font-family-code, ui-monospace); font-size: 10px; letter-spacing: 0.3px; opacity: 0.7; min-width: 28px; }\r\n.tm-auto-effort-name { font-size: 11.5px; }\r\n.tm-auto-group-decision .tm-auto-reasons { list-style: none; margin: 0; padding: 0 8px; display: flex; flex-direction: column; gap: 2px; }\r\n.tm-auto-group-decision .tm-auto-reasons li { position: relative; padding-left: 10px; font-size: 11.5px; line-height: 1.45; color: var(--tm-text-2); }\r\n.tm-auto-group-decision .tm-auto-reasons li::before {\r\n  content: \'\'; position: absolute; left: 0; top: 0.55em; width: 3px; height: 3px; border-radius: 50%; background: var(--tm-text-3);\r\n}\r\n.tm-auto-hint { padding: 0 8px 2px; font-size: 11px; }\r\n\r\n/* ---- \u8BBE\u7F6E\u9875 AUTO\uFF1A\u4E24\u5217\u7D27\u51D1\u7F51\u683C ---- */\r\n.tm-auto-settings { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1.25fr); gap: var(--tm-s3) 20px; align-items: start; }\r\n.tm-auto-settings-switches { display: grid; grid-template-columns: 1fr 1fr; gap: var(--tm-s2) 14px; }\r\n.tm-auto-settings-switches .tm-switch { min-height: 28px; }\r\n.tm-auto-settings-thresholds { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: var(--tm-s2); }\r\n.tm-auto-settings-thresholds .tm-input { height: 28px; }\r\n.tm-auto-settings-initial { grid-column: 1 / -1; display: flex; flex-direction: column; gap: 6px; }\r\n.tm-auto-settings-initial .tm-select { height: 28px; }\r\n.tm-auto-initial-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: var(--tm-s2); }\r\n\r\n/* ---- \u603B\u89C8 / \u62A5\u544A AUTO \u9762\u677F ---- */\r\n.tm-auto-panel { display: flex; flex-direction: column; gap: var(--tm-s3); }\r\n.tm-auto-kpis { gap: var(--tm-s2); }\r\n.tm-auto-kpi-value { display: inline-flex; align-items: baseline; gap: 6px; font-variant-numeric: tabular-nums; }\r\n.tm-auto-est {\r\n  display: inline-flex; align-items: center; height: 15px; padding: 0 5px;\r\n  border-radius: 999px; border: 1px solid var(--tm-line-strong);\r\n  color: var(--tm-text-3); background: var(--tm-surface-2);\r\n  font-size: 9.5px; font-weight: 500; letter-spacing: 0.2px; flex: none;\r\n}\r\n.tm-auto-block-head { display: flex; align-items: center; justify-content: space-between; gap: var(--tm-s2); }\r\n.tm-auto-block-title { font-size: 12px; font-weight: 600; color: var(--tm-text-2); }\r\n.tm-auto-block-actions { display: inline-flex; align-items: center; gap: 6px; }\r\n.tm-auto-compare-block, .tm-auto-effort-block { display: flex; flex-direction: column; gap: 6px; }\r\n.tm-auto-cmp-wrap { border-radius: var(--tm-r-md); border: 1px solid var(--tm-line); background: var(--tm-surface); }\r\n.tm-auto-cmp { table-layout: fixed; }\r\n.tm-auto-cmp th, .tm-auto-cmp td { padding: 6px 10px; }\r\n.tm-auto-cmp th:first-child, .tm-auto-cmp td:first-child { width: 40%; }\r\n.tm-auto-cmp tbody tr { height: 34px; }\r\n.tm-auto-cmp tbody tr:hover { background: transparent; }\r\n.tm-auto-cmp .tm-auto-cmp-label { color: var(--tm-text-2); }\r\n.tm-auto-cmp .tm-auto-cmp-auto { color: var(--tm-text); font-weight: 600; font-variant-numeric: tabular-nums; }\r\n.tm-auto-cmp tbody .tm-auto-cmp-auto { background: color-mix(in srgb, var(--tm-accent) 6%, transparent); }\r\n.tm-auto-cmp thead th.tm-auto-cmp-auto { color: var(--tm-accent); }\r\n.tm-auto-cmp .tm-auto-cmp-group td {\r\n  padding: 10px 10px 4px; height: 26px;\r\n  font-size: 10.5px; font-weight: 500; color: var(--tm-text-3);\r\n  background: transparent; border-bottom: 1px solid var(--tm-line);\r\n}\r\n.tm-auto-cmp .tm-auto-cmp-group:hover { background: transparent; }\r\n.tm-auto-est + .tm-auto-est { margin-left: 4px; }\r\n.tm-auto-cmp .tm-auto-est { margin-left: 5px; vertical-align: 1px; }\r\n\r\n/* \u6863\u4F4D\u5206\u5E03\uFF1A\u5206\u6BB5\u6761 + \u56FE\u4F8B */\r\n.tm-auto-effort { display: flex; flex-direction: column; gap: var(--tm-s2); }\r\n.tm-auto-segbar { display: flex; height: 8px; border-radius: 4px; overflow: hidden; background: var(--dsw-alias-bg-mask-2); gap: 1px; }\r\n.tm-auto-seg { display: block; height: 100%; min-width: 3px; }\r\n.tm-auto-seg-off { background: var(--tm-text-3); }\r\n.tm-auto-seg-low { background: var(--tm-accent); background: color-mix(in srgb, var(--tm-accent) 45%, var(--tm-text-3)); }\r\n.tm-auto-seg-high { background: var(--tm-accent); background: color-mix(in srgb, var(--tm-accent) 72%, var(--tm-text-3)); }\r\n.tm-auto-seg-max { background: var(--tm-accent); }\r\n.tm-auto-seg-unknown { background: var(--tm-line-strong); }\r\n.tm-auto-legend { display: flex; flex-wrap: wrap; gap: 6px var(--tm-s4); }\r\n.tm-auto-legend-item { display: inline-flex; align-items: baseline; gap: 5px; font-size: 11px; color: var(--tm-text-3); }\r\n.tm-auto-swatch { width: 8px; height: 8px; border-radius: 2px; display: inline-block; }\r\n.tm-auto-legend-name { color: var(--tm-text-2); }\r\n.tm-auto-legend-item b { font-size: 12px; font-weight: 600; color: var(--tm-text); font-variant-numeric: tabular-nums; }\r\n.tm-auto-legend-item em { font-style: normal; color: var(--tm-text-3); font-variant-numeric: tabular-nums; }\r\n.tm-auto-footnote { font-size: 11px; line-height: 1.55; color: var(--tm-text-3); }\r\n\r\n/* \u6700\u8FD1\u51B3\u7B56\uFF1A\u7D27\u51D1\u65F6\u95F4\u7EBF */\r\n.tm-auto-timeline { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }\r\n.tm-auto-timeline-item {\r\n  display: grid; grid-template-columns: 64px 74px 96px 54px minmax(0, 1fr) 20px;\r\n  gap: var(--tm-s2); align-items: center; height: 36px;\r\n  border-bottom: 1px solid var(--tm-line); font-size: 11.5px; color: var(--tm-text-2);\r\n}\r\n.tm-auto-timeline-item:last-child { border-bottom: none; }\r\n.tm-auto-timeline-time { font-variant-numeric: tabular-nums; color: var(--tm-text-3); white-space: nowrap; }\r\n.tm-auto-action {\r\n  display: inline-flex; align-items: center; justify-content: center;\r\n  height: 20px; padding: 0 6px; border-radius: 5px; border: 1px solid transparent;\r\n  background: var(--tm-surface-2); color: var(--tm-text-2);\r\n  font-size: 10.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;\r\n}\r\n.tm-auto-action-classify { color: var(--tm-accent); background: var(--tm-accent-soft); }\r\n.tm-auto-action-escalate { color: var(--tm-warn); background: var(--tm-surface-2); }\r\n.tm-auto-action-manual-exit { color: var(--tm-text-2); }\r\n.tm-auto-action-hold, .tm-auto-action-reset, .tm-auto-action-skip { color: var(--tm-text-3); }\r\n.tm-auto-effort-chip { display: inline-flex; align-items: center; gap: 4px; font-family: var(--dsh-font-family-code, ui-monospace); font-size: 10px; white-space: nowrap; }\r\n.tm-auto-effort-chip i { font-style: normal; color: var(--tm-text-3); }\r\n.tm-auto-effort-chip b { font-weight: 600; color: var(--tm-text); }\r\n.tm-auto-timeline-session { font-family: var(--dsh-font-family-code, ui-monospace); font-size: 10px; color: var(--tm-text-3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\r\n.tm-auto-timeline-reason { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\r\n.tm-auto-applied { text-align: center; color: var(--tm-text-3); }\r\n.tm-auto-applied.is-on { color: var(--tm-ok); font-weight: 600; }\r\n\r\n/* ---- \u54CD\u5E94\u5F0F ---- */\r\n@media (max-width: 1100px) {\r\n  .tm-auto-settings { grid-template-columns: 1fr; }\r\n  .tm-auto-settings-thresholds { grid-template-columns: repeat(2, minmax(0, 1fr)); }\r\n  .tm-auto-initial-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }\r\n  .tm-auto-menu { width: 300px; }\r\n}\r\n@media (max-width: 640px) {\r\n  .tm-head { padding: 10px var(--tm-s3) 0; }\r\n  .tm-tabs, .tm-body { padding-left: var(--tm-s3); padding-right: var(--tm-s3); }\r\n  .tm-body { padding-top: var(--tm-s3); }\r\n  .tm-cards, .tm-cards-4, .tm-cards-6 { grid-template-columns: 1fr 1fr; }\r\n  .tm-auto-settings-thresholds { grid-template-columns: 1fr 1fr; }\r\n  .tm-auto-initial-grid { grid-template-columns: 1fr 1fr; }\r\n  .tm-auto-chip { max-width: 120px; padding: 0 6px 0 6px; }\r\n  .tm-auto-chip-tier { display: none; }\r\n  .tm-auto-menu { width: calc(100vw - 16px); }\r\n  .tm-auto-timeline-item {\r\n    grid-template-columns: 54px 64px minmax(0, 1fr) 18px;\r\n    height: auto; padding: 7px 0; row-gap: 2px;\r\n  }\r\n  .tm-auto-timeline-time { grid-column: 1; }\r\n  .tm-auto-action { grid-column: 2; }\r\n  .tm-auto-effort-chip { grid-column: 3; }\r\n  .tm-auto-applied { grid-column: 4; }\r\n  .tm-auto-timeline-reason { grid-column: 1 / -1; grid-row: 2; color: var(--tm-text-3); }\r\n  .tm-auto-timeline-session { display: none; }\r\n}/* focus ring\uFF1A\u83DC\u5355\u9879\u4F7F\u7528\u5185\u63CF\u8FB9\uFF0C\u907F\u514D\u4E0E\u9009\u4E2D\u6001\u62A2\u89C6\u89C9 */\r\n.tm-auto-option:focus-visible,\r\n.tm-auto-effort-option:focus-visible {\r\n  box-shadow: inset 0 0 0 1px var(--tm-accent);\r\n}\r\n/* 390\uFF1A\u5F00\u5173\u7EB5\u5411\u5806\u53E0\uFF0C\u907F\u514D\u6807\u7B7E\u6362\u884C */\r\n@media (max-width: 640px) {\r\n  .tm-auto-settings-switches { grid-template-columns: 1fr; }\r\n}\r\n/* ---------- \u7B2C\u4E8C\u8F6E\u5FAE\u8C03 ---------- */\r\n/* \u83DC\u5355\uFF1A\u5206\u7EC4\u6807\u9898\u7EDF\u4E00 11px \u6B21\u7EA7\u8272\uFF1B\u5F53\u524D\u9879\u5E95\u8272\u7EA6 13% \u54C1\u724C\u8272 */\r\n.tm-auto-group-title { font-size: 11px; }\r\n.tm-auto-option.is-active { background: var(--tm-accent-soft); background: color-mix(in srgb, var(--tm-accent) 13%, transparent); }\r\n.tm-auto-effort-option.is-active { background: var(--tm-accent-soft); background: color-mix(in srgb, var(--tm-accent) 11%, transparent); }\r\n.tm-auto-menu { top: auto; }\r\n\r\n/* \u65F6\u95F4\u7EBF\uFF1A\u6570\u5B57\u7B49\u5BBD\u5BF9\u9F50 */\r\n.tm-auto-timeline-item { font-variant-numeric: tabular-nums; }\r\n.tm-auto-timeline-time, .tm-auto-effort-chip { font-variant-numeric: tabular-nums; }\r\n\r\n/* \u8BBE\u7F6E\uFF1A\u4E24\u5217\u9876\u90E8\u5BF9\u9F50 */\r\n.tm-auto-settings { align-items: start; }\r\n.tm-auto-settings-switches { padding-top: 2px; }\r\n.tm-auto-settings-switches .tm-switch { min-height: 28px; align-items: center; }\r\n\r\n/* \u62A5\u544A\u9875\uFF1A\u5168\u5C40\u5BF9\u6BD4\u7684\u8303\u56F4\u63D0\u793A\uFF08\u4E0D\u663E\u793A\u77DB\u76FE\u7A7A\u6001\uFF09 */\r\n.tm-report-scope-hint { font-size: 12px; color: var(--tm-text-3); padding: 2px 0 0; }\r\n\r\n/* \u6D45\u8272\u4E3B\u9898\uFF1A\u63D0\u5347\u5361\u7247/\u8868\u5934\u5BF9\u6BD4\u5EA6\uFF0C\u4F30\u7B97 pill \u4E0E AUTO \u5217 tint \u4E0D\u53D1\u7070\u3002\r\n   \u6CE8\u610F\uFF1A\u5FC5\u987B\u8DDF\u968F DSH \u7684\u771F\u5B9E\u4E3B\u9898\u5C5E\u6027\uFF08html[data-ds-theme-source]\uFF09\uFF0C\u4E0D\u80FD\u7528\u7CFB\u7EDF\u7EA7\r\n   @media (prefers-color-scheme)\u3002Windows \u7CFB\u7EDF\u4E3A\u6D45\u8272\u800C\u5E94\u7528\u4E3A\u6DF1\u8272\u65F6\uFF0C\u5A92\u4F53\u67E5\u8BE2\u4F1A\u628A\r\n   \u6DF1\u58A8\u84DD\u6587\u5B57\u6253\u5230\u6DF1\u8272\u5E95\u4E0A\uFF0C\u5BFC\u81F4\u8868\u5934\u4E0D\u53EF\u89C1\u3002 */\r\n:where(html:not([data-ds-theme-source="dark"])) :is(.tm-card, .tm-section, .tm-auto-cmp-wrap) { border-color: rgba(15, 23, 42, 0.14); }\r\n:where(html:not([data-ds-theme-source="dark"])) .tm-table thead th { color: rgba(15, 23, 42, 0.58); }\r\n:where(html:not([data-ds-theme-source="dark"])) .tm-auto-cmp thead th.tm-auto-cmp-auto { color: var(--tm-accent); }\r\n:where(html:not([data-ds-theme-source="dark"])) .tm-auto-est {\r\n  background: color-mix(in srgb, var(--tm-accent) 9%, transparent);\r\n  border-color: color-mix(in srgb, var(--tm-accent) 24%, transparent);\r\n  color: color-mix(in srgb, var(--tm-accent) 70%, #1f2937);\r\n}\r\n:where(html:not([data-ds-theme-source="dark"])) .tm-auto-cmp tbody .tm-auto-cmp-auto { background: color-mix(in srgb, var(--tm-accent) 8%, transparent); }\r\n:where(html:not([data-ds-theme-source="dark"])) .tm-auto-option.is-active { background: color-mix(in srgb, var(--tm-accent) 11%, transparent); }\r\n:where(html:not([data-ds-theme-source="dark"])) .tm-auto-mode-pill { border-color: rgba(15, 23, 42, 0.22); }\r\n\r\n/* ---------- ControlX 1.5\uFF1A\u9884\u7B97\u95F8\u95E8 ---------- */\r\n.tm-budget-page { min-width: 0; }\r\n.tm-budget-head { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; min-height: 26px; }\r\n.tm-budget-title { display: inline-flex; align-items: center; gap: 4px; font-size: 15px; font-weight: 600; }\r\n.tm-budget-updated { color: var(--dsw-alias-label-tertiary); font-size: 11px; font-variant-numeric: tabular-nums; }\r\n.tm-budget-banner { padding: 8px 10px; border: 1px solid var(--dsw-alias-state-warning-primary, #d9a441); border-radius: var(--dsw-radius-md); background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font-size: 12px; line-height: 1.45; }\r\n.tm-budget-scopes { display: flex; flex-direction: column; gap: 10px; }\r\n.tm-budget-scope { display: flex; flex-direction: column; gap: 4px; min-width: 0; }\r\n.tm-budget-scope-head { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 4px 10px; font-size: 12px; color: var(--dsw-alias-label-secondary); }\r\n.tm-budget-scope-values { display: inline-flex; align-items: center; justify-content: flex-end; flex-wrap: wrap; gap: 3px 8px; color: var(--dsw-alias-label-secondary); font-size: 12px; font-variant-numeric: tabular-nums; }\r\n.tm-budget-bar { position: relative; height: 8px; overflow: hidden; border-radius: 999px; background: color-mix(in srgb, var(--dsw-alias-label-tertiary) 16%, transparent); }\r\n.tm-budget-bar::after { content: ""; position: absolute; top: 0; bottom: 0; left: 80%; width: 1px; background: var(--dsw-alias-label-tertiary); opacity: 0.55; z-index: 2; pointer-events: none; }\r\n.tm-budget-bar > i { display: block; height: 100%; min-width: 1px; border-radius: 999px; background: var(--dsw-alias-state-success-primary, #3fae76); transition: width 150ms ease; }\r\n.tm-budget-bar-warn > i { background: var(--dsw-alias-state-warning-primary, #d9a441); }\r\n.tm-budget-bar-gate > i, .tm-budget-bar-unavailable > i { background: var(--dsw-alias-state-error-primary, #c54a45); }\r\n.tm-budget-bar-off > i, .tm-budget-bar-unset > i { background: transparent; }\r\n.tm-budget-legend { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 10px; color: var(--dsw-alias-label-tertiary); font-size: 11px; }\r\n.tm-budget-estimate-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px 12px; }\r\n.tm-budget-kv { display: flex; flex-direction: column; gap: 2px; min-width: 0; }\r\n.tm-budget-kv > span:first-child { color: var(--dsw-alias-label-tertiary); font-size: 11px; }\r\n.tm-budget-kv > span:last-child { overflow: hidden; color: var(--dsw-alias-label-primary); font-size: 12px; text-overflow: ellipsis; white-space: nowrap; font-variant-numeric: tabular-nums; }\r\n.tm-budget-estimate-foot { flex-wrap: wrap; gap: 5px 10px; font-size: 12px; }\r\n.tm-budget-estimate-value { font-variant-numeric: tabular-nums; }\r\n.tm-budget-muted { color: var(--dsw-alias-label-tertiary); font-size: 11px; }\r\n.tm-budget-settings-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); align-items: end; gap: 10px 12px; }\r\n.tm-budget-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; font-size: 12px; }\r\n.tm-budget-field-label { display: inline-flex; align-items: center; gap: 4px; color: var(--dsw-alias-label-secondary); font-size: 11px; white-space: nowrap; }\r\n.tm-budget-field .tm-input { width: 100%; box-sizing: border-box; }\r\n.tm-budget-toggle { justify-content: flex-end; }\r\n.tm-budget-toggle .tm-switch { font-size: 12px; }\r\n.tm-budget-switches { flex-wrap: wrap; gap: 6px 16px; }\r\n.tm-budget-save-row { flex-wrap: wrap; gap: 8px; }\r\n.tm-budget-notice { color: var(--dsw-alias-state-success-primary, #3fae76); font-size: 12px; }\r\n.tm-budget-gate { width: min(540px, 94vw); }\r\n.tm-budget-gate .tm-modal-head { padding: 9px 14px; }\r\n.tm-budget-gate-kicker { color: var(--dsw-alias-label-tertiary); font-size: 11px; }\r\n.tm-budget-gate-title { margin: 0; font-size: 18px; font-weight: 600; line-height: 1.35; }\r\n.tm-budget-gate-values { display: flex; flex-direction: column; gap: 3px; color: var(--dsw-alias-label-secondary); font-size: 12px; font-variant-numeric: tabular-nums; }\r\n.tm-budget-gate-values b { color: var(--dsw-alias-label-primary); font-weight: 600; }\r\n.tm-budget-gate-reserved { color: var(--dsw-alias-state-warning-primary, #d9a441); font-size: 12px; font-variant-numeric: tabular-nums; }\r\n.tm-budget-gate-actions { display: flex; flex-wrap: wrap; gap: 6px; padding-top: 3px; }\r\n\r\n@media (max-width: 1100px) {\r\n  .tm-budget-settings-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }\r\n}\r\n@media (max-width: 640px) {\r\n  .tm-budget-head { align-items: flex-start; }\r\n  .tm-budget-updated { flex-basis: 100%; order: 6; }\r\n  .tm-budget-estimate-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }\r\n  .tm-budget-settings-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }\r\n  .tm-budget-gate-actions .tm-btn { flex: 1 1 100%; }\r\n  .tm-budget-scope-values { justify-content: flex-start; }\r\n}\r\n\r\n/* ---------- ControlX 1.5\uFF1A\u9884\u7B97\u9875 v4\uFF08\u7D27\u51D1\u8BBE\u7F6E + \u56FE\u8868\u8FDB\u5EA6 + \u7528\u91CF\u660E\u7EC6\uFF09 ---------- */\r\n.tm-budget-switchrow { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 16px; min-width: 0; }\r\n.tm-budget-switchrow .tm-switch { font-size: 12px; }\r\n.tm-budget-unitswitch { display: inline-flex; align-items: center; gap: 6px; margin-left: auto; }\r\n.tm-budget-unitlabel { display: inline-flex; align-items: center; gap: 4px; color: var(--dsw-alias-label-secondary); font-size: 11px; white-space: nowrap; }\r\n.tm-budget-formrow { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)) auto; gap: 8px 14px; align-items: end; padding-top: 8px; border-top: 1px solid var(--dsw-alias-border-l1); min-width: 0; }\r\n.tm-budget-limitfield { display: flex; flex-direction: column; gap: 4px; min-width: 0; }\r\n.tm-budget-inputwrap { display: flex; align-items: stretch; min-width: 0; }\r\n.tm-budget-inputwrap .tm-input { flex: 1; min-width: 0; width: 100%; height: 26px; border-top-right-radius: 0; border-bottom-right-radius: 0; }\r\n.tm-budget-unitsuffix { display: inline-flex; align-items: center; flex: none; padding: 0 8px; border: 1px solid var(--dsw-alias-border-l2); border-left: 0; border-radius: 0 var(--dsw-radius-xs) var(--dsw-radius-xs) 0; background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary); font-size: 12px; font-weight: 600; }\r\n.tm-budget-formactions { display: flex; align-items: center; gap: 6px; flex-wrap: nowrap; white-space: nowrap; }\r\n.tm-budget-formactions .tm-btn { height: 26px; padding: 0 10px; font-size: 12px; }\r\n.tm-budget-chartlegend { display: inline-flex; align-items: center; flex-wrap: wrap; gap: 4px 10px; color: var(--dsw-alias-label-tertiary); font-size: 10.5px; }\r\n.tm-budget-warnline { display: inline-block; width: 11px; height: 0; margin-right: 4px; vertical-align: middle; border-top: 1px dashed var(--dsw-alias-state-warning-primary, #d9a441); }\r\n.tm-budget-gapline { display: inline-block; width: 11px; height: 0; margin-right: 4px; vertical-align: middle; border-top: 2px solid var(--dsw-alias-label-tertiary); }\r\n.tm-budget-chart { display: flex; flex-direction: column; gap: 10px; }\r\n.tm-budget-chartrow, .tm-budget-axisrow { display: grid; grid-template-columns: 60px minmax(0, 1fr) 200px; gap: 12px; align-items: center; }\r\n.tm-budget-chartname { color: var(--dsw-alias-label-secondary); font-size: 12px; }\r\n.tm-budget-charttrack { position: relative; height: 20px; overflow: hidden; border-radius: 4px; background: color-mix(in srgb, var(--dsw-alias-label-tertiary) 16%, transparent); }\r\n.tm-budget-chartfill { display: block; height: 100%; border-radius: 4px 0 0 4px; background: var(--dsw-alias-state-success-primary, #3fae76); transition: width 150ms ease; }\r\n.tm-budget-chartfill.is-warn { background: var(--dsw-alias-state-warning-primary, #d9a441); }\r\n.tm-budget-chartfill.is-gate { background: var(--dsw-alias-state-error-primary, #c54a45); }\r\n.tm-budget-gridline { position: absolute; top: 0; bottom: 0; width: 1px; background: var(--dsw-alias-border-l2); opacity: .8; pointer-events: none; }\r\n.tm-budget-warnmark { position: absolute; top: 0; bottom: 0; left: 80%; width: 0; border-left: 1px dashed var(--dsw-alias-state-warning-primary, #d9a441); pointer-events: none; }\r\n.tm-budget-gapmark { position: absolute; top: 0; bottom: 0; right: 0; width: 2px; background: var(--dsw-alias-label-tertiary); opacity: .7; pointer-events: none; }\r\n.tm-budget-chartvalue { display: flex; align-items: center; justify-content: flex-end; gap: 8px; min-width: 0; color: var(--dsw-alias-label-secondary); font-size: 12px; font-variant-numeric: tabular-nums; white-space: nowrap; }\r\n.tm-budget-axis { display: flex; justify-content: space-between; padding: 0 2px; color: var(--dsw-alias-label-tertiary); font-size: 10px; font-variant-numeric: tabular-nums; }\r\n.tm-budget-usagegrid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px 12px; }\r\n.tm-budget-usageitem { display: flex; flex-direction: column; gap: 1px; min-width: 0; }\r\n.tm-budget-usagelabel { color: var(--dsw-alias-label-tertiary); font-size: 11px; }\r\n.tm-budget-usagevalue { color: var(--dsw-alias-label-primary); font-size: 18px; font-weight: 600; line-height: 1.3; font-variant-numeric: tabular-nums; }\r\n.tm-budget-usageitem.is-main .tm-budget-usagevalue { font-size: 26px; }\r\n.tm-budget-usagevalue.is-good { color: var(--dsw-alias-state-success-primary, #3fae76); }\r\n@media (max-width: 1100px) {\r\n  .tm-budget-formrow { grid-template-columns: repeat(3, minmax(0, 1fr)); }\r\n  .tm-budget-formactions { grid-column: 1 / -1; justify-content: flex-start; }\r\n  .tm-budget-chartrow, .tm-budget-axisrow { grid-template-columns: 56px minmax(0, 1fr) 190px; }\r\n}\r\n@media (max-width: 640px) {\r\n  .tm-budget-unitswitch { margin-left: 0; }\r\n  .tm-budget-formrow { grid-template-columns: 1fr 1fr; }\r\n  .tm-budget-formactions { grid-column: 1 / -1; flex-wrap: wrap; }\r\n  .tm-budget-chartrow { grid-template-columns: 48px minmax(0, 1fr); }\r\n  .tm-budget-chartvalue { grid-column: 2; justify-content: flex-start; flex-wrap: wrap; }\r\n  .tm-budget-axisrow { grid-template-columns: 48px minmax(0, 1fr); }\r\n  .tm-budget-axisrow > span:last-child { display: none; }\r\n  .tm-budget-usagegrid { grid-template-columns: repeat(2, minmax(0, 1fr)); }\r\n}\r\n\r\n/* ---------- ControlX 1.5\uFF1A\u9876\u90E8\u6761\uFF08\u53EF\u6536\u8D77 / \u5C55\u5F00\u4ECD\u4E3A\u4E00\u884C\uFF09 ---------- */\r\n.tm-live-readonly { pointer-events: auto; max-width: 100%; }\r\n.tm-live-readonly .tm-live-toggle {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  height: 24px;\r\n  max-width: 100%;\r\n  border: 0;\r\n  background: transparent;\r\n  color: inherit;\r\n  font: inherit;\r\n  font-size: 12px;\r\n  line-height: 20px;\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n}\r\n.tm-live-readonly .tm-live-toggle-name {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 3px;\r\n  padding: 0;\r\n  border: 0;\r\n  background: transparent;\r\n  color: inherit;\r\n  font: inherit;\r\n  cursor: pointer;\r\n  white-space: nowrap;\r\n}\r\n.tm-live-readonly .tm-live-toggle-name:hover { text-decoration: underline; }\r\n.tm-live-readonly .tm-live-toggle-name:focus-visible {\r\n  outline: none;\r\n  border-radius: 4px;\r\n  box-shadow: 0 0 0 var(--dsw-focus-ring-width, 2px) var(--dsw-focus-ring-color);\r\n}\r\n.tm-live-readonly .tm-live-toggle.is-expanded { gap: 3px; font-size: 11px; }\r\n.tm-live-readonly .tm-live-toggle.is-expanded .tm-live-toggle-name { font-size: 11px; }\r\n.tm-live-readonly .tm-live-metric { display: inline-flex; align-items: baseline; gap: 3px; }\r\n.tm-live-readonly .tm-live-metric-label { color: var(--dsw-alias-label-caption, var(--dsw-alias-label-secondary)); }\r\n.tm-live-readonly .tm-live-toggle-text { color: var(--dsw-alias-label-caption, var(--dsw-alias-label-secondary)); font-weight: 600; }\r\n.tm-live-readonly .tm-live-toggle-sep { opacity: 0.3; }\r\n.tm-live-readonly .tm-live-balance { display: inline-flex; align-items: baseline; gap: 4px; }\r\n.tm-live-readonly .tm-live-balance-label { color: var(--dsw-alias-label-caption, var(--dsw-alias-label-secondary)); font-size: 11px; }\r\n.tm-live-readonly .tm-live-balance b { color: var(--dsw-alias-label-primary); font-weight: 600; font-variant-numeric: tabular-nums; }\r\n.tm-live-readonly .tm-live-balance.is-peak b { color: var(--dsw-alias-state-warning-primary, #d9a441); }\r\n.tm-live-readonly .tm-live-balance.is-offpeak b { color: var(--dsw-alias-state-success-primary, #3fae76); }\r\n.tm-live-readonly .tm-live-period { font-size: 11px; font-weight: 700; }\r\n.tm-live-readonly .tm-live-period.is-peak { color: var(--dsw-alias-state-warning-primary, #d9a441); }\r\n.tm-live-readonly .tm-live-period.is-offpeak { color: var(--dsw-alias-state-success-primary, #3fae76); }\r\n.tm-live-readonly .tm-live-budget { font-variant-numeric: tabular-nums; }\r\n.tm-live-readonly .tm-live-budget b { color: var(--dsw-alias-label-primary); font-weight: 600; }\r\n.tm-live-readonly .tm-live-budget.is-warn, .tm-live-readonly .tm-live-budget.is-warn b { color: var(--dsw-alias-state-warning-primary, #d9a441); }\r\n.tm-live-readonly .tm-live-budget.is-gate, .tm-live-readonly .tm-live-budget.is-gate b { color: var(--dsw-alias-state-error-primary, #c54a45); }\r\n.tm-live-readonly .tm-live-estimate, .tm-live-readonly .tm-live-toggle > span { font-variant-numeric: tabular-nums; }\r\n.tm-live-readonly .tm-live-toggle > span > b { color: var(--dsw-alias-label-primary); font-weight: 600; }\r\n.tm-live-readonly .tm-live-toggle-caret { font-size: 9px; line-height: 1; opacity: 0.8; margin-left: 1px; }\r\n.tm-live-readonly .tm-live-loading { margin-left: 4px; font-size: 11px; opacity: 0.7; }\r\n@media (max-width: 1100px) {\r\n  .tm-live-readonly .tm-live-balance-label { display: none; }\r\n}\r\n\r\n/* ---------- ControlX 1.6\uFF1A\u5F2F\u8DEF\u5B88\u536B ---------- */\r\n.tm-detour-panel .tm-budget-settings-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }\r\n.tm-budget-statsrow { display: flex; flex-wrap: wrap; gap: 4px 16px; color: var(--dsw-alias-label-secondary); font-size: 12px; font-variant-numeric: tabular-nums; }\r\n.tm-budget-statsrow b { color: var(--dsw-alias-label-primary); font-weight: 600; }\r\n.tm-detour-pair { display: inline-flex; align-items: center; gap: 6px; color: var(--dsw-alias-label-tertiary); }\r\n.tm-detour-pair .tm-input { width: 68px; }\r\n.tm-detour-gate { width: min(480px, 94vw); }\r\n@media (max-width: 640px) {\r\n  .tm-detour-panel .tm-budget-settings-grid { grid-template-columns: 1fr 1fr; }\r\n}\r\n';

// src/client/index.tsx
var import_jsx_runtime18 = require("react/jsx-runtime");
var PANEL_ID = "token-manager";
var inject = ["slots", "locale", "layout"];
var TABS = [
  { id: "overview", key: "tabs.overview" },
  { id: "budget", key: "tabs.budget" },
  { id: "calls", key: "tabs.calls" },
  { id: "tasks", key: "tabs.tasks" },
  { id: "cache", key: "tabs.cache" },
  { id: "context", key: "tabs.context" },
  { id: "report", key: "tabs.report" },
  { id: "settings", key: "tabs.settings" }
];
var API = createApi();
function useSession(api) {
  const [state, setState] = (0, import_react18.useState)({ sessionId: null, label: null });
  (0, import_react18.useEffect)(() => {
    let alive = true;
    const load = async () => {
      try {
        const [live, sessions] = await Promise.all([api.live(), api.sessions(5)]);
        if (!alive) return;
        const active = live?.session?.id ?? null;
        const match = sessions.find((row) => row.sessionId === active) ?? sessions[0];
        const title = match?.taskName ?? null;
        setState({ sessionId: active, label: title ?? null });
      } catch {
        if (alive) setState({ sessionId: null, label: null });
      }
    };
    void load();
    const timer = window.setInterval(() => {
      void load();
    }, 2e4);
    return () => {
      alive = false;
      window.clearInterval(timer);
    };
  }, [api]);
  return state;
}
function DashboardPage(props) {
  const fallbackT = (0, import_react18.useMemo)(() => createTranslate(void 0), []);
  const t = props.t ?? fallbackT;
  useLocaleRevision();
  const api = props.api ?? API;
  const sessionInfo = useSession(api);
  const sessionLabel = sessionInfo.label;
  const [tab, setTab] = (0, import_react18.useState)("overview");
  const [refreshTick, setRefreshTick] = (0, import_react18.useState)(0);
  const [selectedTaskId, setSelectedTaskId] = (0, import_react18.useState)(null);
  const tabsRef = (0, import_react18.useRef)(null);
  const activeTabRef = (0, import_react18.useRef)(null);
  (0, import_react18.useEffect)(() => {
    const nav = tabsRef.current;
    const active = activeTabRef.current;
    if (!nav || !active) return;
    const navRect = nav.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    const centered = nav.scrollLeft + (activeRect.left - navRect.left) - (nav.clientWidth - active.clientWidth) / 2;
    const target = Math.max(0, centered);
    if (typeof nav.scrollTo === "function") nav.scrollTo({ left: target, behavior: "smooth" });
    else nav.scrollLeft = target;
  }, [tab]);
  const openReport = (taskId) => {
    setSelectedTaskId(taskId);
    setTab("report");
  };
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(TranslateContext.Provider, { value: t, children: /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "tm-page", children: [
    /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("header", { className: "tm-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("h1", { className: "tm-title", children: [
        t("panel.title"),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Help, { text: t("panel.help"), label: t("common.help") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "tm-head-status", children: t("panel.localStatus") }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "tm-head-spacer" }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("button", { type: "button", className: "tm-btn tm-btn-sm", onClick: () => setRefreshTick((value) => value + 1), children: t("common.refresh") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("nav", { className: "tm-tabs", role: "tablist", "aria-label": t("tabs.label"), ref: tabsRef, children: TABS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
      "button",
      {
        type: "button",
        role: "tab",
        className: "tm-tab",
        "aria-selected": tab === item.id,
        ref: (node) => {
          if (tab === item.id) activeTabRef.current = node;
        },
        onClick: () => setTab(item.id),
        children: t(item.key)
      },
      item.id
    )) }),
    /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "tm-body", children: [
      tab === "overview" ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(OverviewPage, { api, refreshTick, onOpenReport: openReport, sessionLabel: sessionLabel ?? void 0, sessionId: sessionInfo.sessionId ?? void 0 }) : null,
      tab === "budget" ? /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_jsx_runtime18.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(BudgetPage, { api, refreshTick, sessionId: sessionInfo.sessionId ?? void 0 }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(DetourSettingsPanel, { api, refreshTick, sessionId: sessionInfo.sessionId ?? void 0 })
      ] }) : null,
      tab === "calls" ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(CallsPage, { api, refreshTick }) : null,
      tab === "tasks" ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(TasksPage, { api, refreshTick, onOpenReport: openReport, selectedTaskId }) : null,
      tab === "cache" ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(CachePage, { api, refreshTick }) : null,
      tab === "context" ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(ContextPage, { api, refreshTick }) : null,
      tab === "report" ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
        ReportPage,
        {
          api,
          refreshTick,
          taskId: selectedTaskId,
          onSelectTask: (taskId) => setSelectedTaskId(taskId || null)
        }
      ) : null,
      tab === "settings" ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(SettingsPage, { api, refreshTick }) : null
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Footer, {})
  ] }) });
}
function PanelIcon({ size = 18, open }) {
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "tm-panel-icon", onClick: open, role: "presentation", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 20 20",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("path", { d: "M3 16.5V9.5" }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("path", { d: "M8 16.5V4" }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("path", { d: "M13 16.5v-5.5" }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("path", { d: "M17 16.5V7" }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("path", { d: "M2 16.5h16" })
      ]
    }
  ) });
}
function injectStyles() {
  const style = document.createElement("style");
  style.setAttribute("data-dsh-owner", "dsh-token-manager");
  style.textContent = styles_default;
  document.head.append(style);
  return () => style.remove();
}
function apply(ctx) {
  ctx.effect(() => ctx.locale.register(NS, DICTIONARIES), "token-manager: dictionaries");
  let bound;
  try {
    bound = ctx.locale.bind(NS);
  } catch {
    bound = void 0;
  }
  const t = createTranslate(bound, () => readHarnessLocaleTag(ctx.locale));
  ctx.effect(() => {
    try {
      const unsubscribe = typeof ctx.locale.subscribe === "function" ? ctx.locale.subscribe(() => notifyLocaleChanged()) : void 0;
      return () => {
        try {
          unsubscribe?.();
        } catch {
        }
      };
    } catch {
      return () => {
      };
    }
  }, "token-manager: locale changes");
  ctx.effect(() => injectStyles(), "token-manager: styles");
  const navigation = {
    open: () => ctx.layout.selectPanel(PANEL_ID),
    close: () => ctx.layout.selectPanel(null)
  };
  const selectEffort = (sessionId, selection) => {
    const lookup2 = ctx.get;
    if (typeof lookup2 !== "function") return Promise.resolve(false);
    const attempt = async () => {
      try {
        const remote = lookup2("remote");
        const selectModel = remote?.session?.selectModel;
        if (typeof selectModel === "function") {
          const result = await selectModel.call(remote?.session, { sessionId, ...selection });
          if (result === void 0 || result.ok !== false) return true;
        }
      } catch {
      }
      try {
        const directories = lookup2("modelDirectories");
        const directory = directories?.directoryFor?.(sessionId);
        if (directory && typeof directory.select === "function") {
          const result = await directory.select(selection);
          return result === void 0 || result.ok !== false;
        }
      } catch {
      }
      return false;
    };
    return attempt();
  };
  ctx.effect(() => {
    try {
      return ctx.slots.inject(
        "conversation.session.header.actions",
        () => ctx.slots.register(
          {
            name: "conversation.session.header.actions",
            id: "token-manager-live-strip",
            order: 60,
            locale: NS,
            inject: (sessionId) => ({ api: API, t, sessionId })
          },
          LiveBar
        )
      );
    } catch {
      return () => {
      };
    }
  }, "token-manager: header second-line usage strip");
  ctx.effect(() => {
    try {
      return ctx.slots.inject(
        "conversation.input.model.label",
        () => ctx.slots.register(
          {
            name: "conversation.input.model.label",
            id: "token-manager-auto-inline",
            inject: (sessionId) => ({
              api: API,
              translate: t,
              sessionId
            })
          },
          ModelLabelAuto
        )
      );
    } catch {
      return () => {
      };
    }
  }, "token-manager: model label (inline AUTO switch)");
  ctx.slots.inject(
    "main",
    () => ctx.slots.inject("sidebar.panellist", () => {
      const stopMain = ctx.slots.register(
        {
          name: "main",
          key: PANEL_ID,
          locale: NS,
          inject: () => ({ api: API, t, navigation })
        },
        DashboardPage
      );
      let stopIcon;
      try {
        stopIcon = ctx.slots.register(
          {
            name: "sidebar.panellist",
            id: PANEL_ID,
            order: 32,
            label: () => t("panel.label"),
            locale: NS,
            inject: () => ({ open: navigation.open })
          },
          PanelIcon
        );
      } catch (error) {
        stopIcon?.();
        stopMain();
        throw error;
      }
      return () => {
        stopIcon?.();
        stopMain();
      };
    })
  );
  ctx.effect(() => {
    try {
      return ctx.slots.inject(
        "shell.overlay",
        () => ctx.slots.register(
          {
            name: "shell.overlay",
            id: "token-manager-budget-gate",
            locale: NS,
            inject: () => ({ api: API, t })
          },
          BudgetGateWatcher
        )
      );
    } catch {
      return () => {
      };
    }
  }, "token-manager: budget gate overlay");
  ctx.effect(() => {
    try {
      return ctx.slots.inject(
        "shell.overlay",
        () => ctx.slots.register(
          {
            name: "shell.overlay",
            id: "token-manager-detour-gate",
            locale: NS,
            inject: () => ({ api: API, t })
          },
          DetourGateWatcher
        )
      );
    } catch {
      return () => {
      };
    }
  }, "token-manager: detour gate overlay");
}

    return module.exports;
  }
});

