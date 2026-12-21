# ControlX · 智控引擎

**English** | [简体中文](README.zh-CN.md)

**DeepSeek Harness Token Manager & Context Optimizer**

ControlX is a local token-cost monitoring and context optimization plugin for DeepSeek Harness. It provides per-call token accounting, cost analysis, context compression, result reuse, and budget control.

By managing tool-call results and context content in detail, it helps users reduce unnecessary context consumption, keep long sessions efficient, and track model-call costs over time.

---

## Release information

| Item | Value |
|---|---|
| Product | ControlX · 智控引擎 |
| Current version | **1.5.5** |
| Release date | 2026-12-21 |
| Software type | DeepSeek Harness plugin |
| Runtime | Node.js 24.x |
| Compatibility | DeepSeek Harness 0.2.x – 0.3.x |
| Latest verified environment | DeepSeek Harness 0.3.0-rc.4 |
| Data storage | Local SQLite + Blob |
| Network dependency | Checks the latest npm version at startup |
| Operating mode | Local operation, works offline |
| Development and maintenance | ZHIRAI Studio · 智睿工作室 |

### Important version notice

**If you are using v1.5.2 or earlier, upgrade to v1.5.3 or later.**

AUTO effort switching in older versions can affect DeepSeek prompt caching, lowering the cache hit rate and adding token cost.

Starting with v1.5.3, ControlX has removed AUTO effort switching. Reasoning effort is managed by the official DeepSeek Harness selector.

---

## Core features

### 1. Call token ledger

Records and analyzes token usage during model calls.

- Input token accounting.
- Cache read token accounting.
- Cache write token accounting.
- Output token accounting.
- Reasoning-effort and source records.
- Call records and historical data queries.
- Token consumption analysis by session and task.

The unified ledger shows how model calls use tokens and helps users understand the actual composition of token consumption.

### 2. Cost analysis

Organizes and analyzes model-call data.

- Token usage trends.
- Cache hits and cache usage.
- Input, output, and cache-related cost analysis.
- Consumption analysis by session and task.
- Potential waste detection.
- 15 context and token-usage waste detection rules.

Helps users identify unnecessary context consumption instead of only showing total token counts.

### 3. Context Compression 2.0

Structured compression of DeepSeek Harness tool-call results.

Supported content types:

- Shell command output.
- JSON / JSONL.
- Markdown.
- Git Diff / Git Log.
- Build output.
- Test results.
- Log messages.
- Other text results suitable for structured processing.

Key properties:

- Important errors and warnings are preserved.
- Original line numbers for errors and warnings remain traceable.
- Content suitable for compression is organized in a structured form.
- Read results and error results are never compressed.
- Historical context prefixes are never rewritten.
- Duplicate and irrelevant output is reduced as much as possible.

The goal is to reduce irrelevant context, not to delete information that is valuable to later tasks.

### 4. Result reuse

Identifies and reuses repeated tool-call results.

- Identical results are recognized by byte-level equality.
- Identical results can be reused by reference.
- Original content is stored as Blobs.
- Original results can be restored through their references.
- Duplicate content is kept out of the context.

### 5. Token Manager Read

Provides `token_manager_read` to read and restore stored content.

Result data is managed through local storage so that reducing context does not lose the original information.

### 6. Budget Guard

Provides daily, session, and task budget management.

Supports:

- Daily budget limits.
- Session budget limits.
- Task budget limits.
- Token counts or currency amounts as budget units.
- A warning at 80%.
- Pre-request enforcement at 100%.
- An option for the user to continue once.

Helps users control budgets during long-running or high-consumption tasks.

### 7. Project and task summaries

Supports exporting project and task summaries to organize work progress and milestone results.

### 8. Languages and interface

- Dark-theme interface.
- 8 languages supported.
- Layouts adapted to 1600px, 897px, and 390px widths.
- Works on desktop and smaller screens.

---

## Performance and test validation

ControlX's internal tests cover token accounting, context compression, result reuse, budget control, and verification in real Harness environments.

| Test item | Result |
|---|---|
| Internal tests | 420 |
| Context compression A/B test | 44,067 → 30,068 tokens |
| A/B compression ratio | 31.8% |
| Long-output accuracy test | 1,500 lines |
| Large-session offline analysis | ~493K-token session |
| Offline data size comparison | 521,347 B → 169,738 B |
| Offline data size reduction | 67.4% |
| Error and warning retention test | 20 / 20 |
| Budget enforcement validation | Verified in a real DSH 0.3 conversation |

**Test notes:**

- Test data comes from internal tests and actual verification in the specified environment.
- Different tasks, output structures, and content types may produce different compression results.
- The results do not mean every session can reach the same compression ratio.
- The figures above should not be read as a proportional reduction in model bills.
- Internal test code is not included in the public distribution package.

---

## Version history

### v1.5.5 — 2026-12-21

- Rewrote the Chinese and English READMEs in this standard format.
- Updated the development/maintenance credit and copyright notices to the latest brand rules.
- Simplified the npm package description and marketplace listing description; the old-version notice now stays in the "Important version notice" section above and in npm's deprecated flag on older versions.
- No functional changes.

### v1.5.4 — 2026-12-21

- Added a startup version check.
- Checks the latest published version through the public npm registry manifest.
- Added an update notice at the top of the plugin.
- Fixed the mismatch between `PLUGIN_VERSION` and the version in `package.json`.
- Version-check failures are handled silently and do not block plugin startup.
- The version check does not read or upload user data.

### v1.5.3

- Removed AUTO automatic reasoning-effort switching.
- Reasoning effort is managed by the official DeepSeek Harness selector.
- Historical AUTO data is kept, but no new AUTO switching records are generated.
- Retired the performance and cost-optimization claims associated with the old AUTO mode.

### v1.5.2 and earlier

AUTO effort switching in earlier versions could affect DeepSeek prompt caching and add cost.

All users of older versions are advised to upgrade to v1.5.3 or later.

---

## Installation

### Option 1: Install from npm

```bash
dsh plugin --profile <profile> add dsh-token-manager@1.5.5
```

### Option 2: Install from GitHub

```bash
dsh plugin --profile <profile> add github:ZHIRAI-Labs/dsh-token-manager
```

### Option 3: Install from a local file

```bash
dsh plugin --profile <profile> add file:<local-plugin-path>
```

Adjust the command to match your DeepSeek Harness profile and installation environment.

---

## Environment and compatibility

| Item | Requirement |
|---|---|
| DeepSeek Harness | 0.2.x – 0.3.x |
| Node.js | 24.x (current verified environment) |
| Database | SQLite |
| Local file storage | Blob |
| API Key | No extra configuration needed |
| Network | Required only for the startup version check |

Smoke tests have been run in the DeepSeek Harness 0.3.0-rc.4 environment.

Compatibility may vary across Harness versions and runtime environments; use a verified environment where possible.

---

## Data storage and privacy

ControlX is built around local data storage and does not rely on an external cloud service to store the token ledger.

Default data directory:

```text
%DSH_HOME%\dsh-token-manager\
```

Main data:

- SQLite ledger database.
- Call statistics and history.
- Budget configuration.
- Result reuse data.
- Original Blob content.

### Network requests

ControlX does not use telemetry and does not upload your token ledger.

The only outbound request is a GET to the public npm registry manifest at startup to check whether a newer version exists.

A failed check does not affect normal plugin operation.

---

## Relationship with DeepSeek Harness

ControlX is a standalone Harness plugin and does not modify the DeepSeek Harness core.

The following core parts are outside ControlX's modification scope:

- Harness core runtime logic.
- Model adapters.
- Harness native compression and statistics pipelines.
- dsh-mnemon.

Messages injected by dsh-mnemon are protected and are not compressed, deduplicated, or deleted by ControlX.

ControlX provides token accounting, context optimization, and budget management through the plugin mechanism.

---

## Distribution package layout

The public distribution provides the compiled files required to run the plugin.

```text
dsh-token-manager/
├── lib/          # Compiled runtime code
├── src/          # Source notes
├── tests/        # Test notes
├── docs/         # Documentation
├── package.json
└── README.md
```

Notes:

- `lib/` contains the compiled code required to run the plugin.
- `src/` does not contain the full development source code.
- `tests/` does not contain internal test source code.
- Internal tests and development materials are not part of the public distribution package.

---

## Documentation

| Document | Description |
|---|---|
| [INSTALL](https://github.com/ZHIRAI-Labs/dsh-token-manager/blob/main/docs/INSTALL.md) | Installation instructions |
| [CONFIG](https://github.com/ZHIRAI-Labs/dsh-token-manager/blob/main/docs/CONFIG.md) | Configuration reference |
| [MARKET](https://github.com/ZHIRAI-Labs/dsh-token-manager/blob/main/docs/MARKET.md) | Marketplace and plugin information |
| [CHANGELOG](https://github.com/ZHIRAI-Labs/dsh-token-manager/blob/main/CHANGELOG.md) | Version history |

---

## Project links

| Platform | Address |
|---|---|
| GitHub | https://github.com/ZHIRAI-Labs/dsh-token-manager |
| npm | https://www.npmjs.com/package/dsh-token-manager |
| Official website | https://zhirai.cloud |
| GitHub account | https://github.com/zhirai-tech |
| Marketplace manifest | https://raw.githubusercontent.com/ZHIRAI-Labs/dsh-token-manager/main/docs/market/index.json |

---

## Contact

For installation, configuration, compatibility, or usage questions, use the following:

**Email:** xtang3125@gmail.com

**Website:** https://zhirai.cloud

---

## Screenshots

![ControlX · 智控引擎 overview](https://raw.githubusercontent.com/ZHIRAI-Labs/dsh-token-manager/main/docs/screenshots/overview.png)

![ControlX · 智控引擎 settings](https://raw.githubusercontent.com/ZHIRAI-Labs/dsh-token-manager/main/docs/screenshots/settings.png)

---

## Copyright

**Developed by ZHIRAI Studio · 智睿工作室**

© 2026 ZHIRAI Studio. All rights reserved.

ControlX · 智控引擎 is a software product developed and maintained by ZHIRAI Studio.

The proprietary distribution may not be copied, republished, commercially distributed, or otherwise used without authorization.
