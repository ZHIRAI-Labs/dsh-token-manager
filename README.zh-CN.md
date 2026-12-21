# ControlX · 智控引擎

[English](README.md) | **简体中文**

**DeepSeek Harness Token Manager & Context Optimizer**

ControlX 是一款面向 DeepSeek Harness 的本地化令牌成本监控与上下文优化插件，提供调用令牌统计、成本分析、上下文压缩、结果复用和预算控制等功能。

通过对工具调用结果和上下文内容进行精细化管理，帮助用户减少不必要的上下文消耗，提高长会话运行效率，并对模型调用成本进行持续追踪。

---

## 版本信息

| 项目 | 信息 |
|---|---|
| 产品名称 | ControlX · 智控引擎 |
| 当前版本 | **1.5.5** |
| 发布日期 | 2026-12-21 |
| 软件类型 | DeepSeek Harness 插件 |
| 运行环境 | Node.js 24.x |
| 兼容版本 | DeepSeek Harness 0.2.x – 0.3.x |
| 最新验证环境 | DeepSeek Harness 0.3.0-rc.4 |
| 数据存储 | 本地 SQLite + Blob |
| 网络依赖 | 启动时检查 npm 最新版本 |
| 运行模式 | 本地运行，支持离线使用 |
| 开发与维护 | ZHIRAI Studio · 智睿工作室 |

### 重要版本提醒

**如果你正在使用 v1.5.2 或更早版本，请升级至 v1.5.3 或更高版本。**

旧版本中的 AUTO 自动推理模式切换可能影响 DeepSeek 提示缓存，导致缓存命中率下降并增加额外的令牌成本。

从 v1.5.3 开始，ControlX 已移除 AUTO 自动推理模式切换，推理模式交由 DeepSeek Harness 官方选择器管理。

---

## 核心功能

### 1. 调用令牌账本

记录和分析模型调用过程中的令牌使用情况。

- 输入令牌统计。
- 缓存读取令牌统计。
- 缓存写入令牌统计。
- 输出令牌统计。
- 推理模式与来源记录。
- 调用记录及历史数据查询。
- 按会话和任务分析令牌消耗。

通过统一账本查看模型调用情况，帮助用户了解令牌消耗的实际构成。

### 2. 成本分析

对模型调用数据进行整理和分析。

- 令牌使用趋势。
- 缓存命中与使用情况。
- 输入、输出及缓存相关成本分析。
- 会话和任务维度的消耗分析。
- 潜在浪费情况检测。
- 15 种上下文及令牌使用浪费检测规则。

帮助用户识别不必要的上下文消耗，而不是单纯展示令牌总量。

### 3. 上下文压缩 2.0

针对 DeepSeek Harness 工具调用结果进行结构化压缩。

支持的内容类型包括：

- Shell 命令输出。
- JSON / JSONL。
- Markdown。
- Git Diff / Git Log。
- 构建输出。
- 测试结果。
- 日志信息。
- 其他适合结构化处理的文本结果。

主要特性：

- 保留重要错误和警告信息。
- 错误、警告原始行号保持可追溯。
- 对适合压缩的内容进行结构化整理。
- Read 类结果及错误结果不参与压缩。
- 不重写历史上下文前缀。
- 尽可能减少重复和无效输出。

压缩的目标是减少无效上下文，而不是删除对后续任务有价值的信息。

### 4. 结果复用

对重复工具调用结果进行识别和复用。

- 基于字节级一致性识别相同结果。
- 相同结果可使用引用方式复用。
- 原始内容通过 Blob 存储。
- 支持通过引用恢复原始结果。
- 减少重复内容进入上下文。

### 5. Token Manager Read

提供 `token_manager_read` 功能，用于读取和恢复已保存的内容。

通过本地存储机制管理结果数据，避免为了减少上下文而丢失原始信息。

### 6. Budget Guard 预算控制

提供日预算、会话预算和任务预算管理。

支持：

- 日预算限制。
- 会话预算限制。
- 任务预算限制。
- 令牌数量或货币金额作为预算单位。
- 达到 80% 时发出预警。
- 达到 100% 时启用请求前拦截。
- 用户可选择继续执行一次。

帮助用户在长时间运行或高消耗任务中控制预算。

### 7. 项目与任务摘要

支持导出项目和任务相关摘要，方便整理工作进度及阶段性结果。

### 8. 多语言与界面

- 深色主题界面。
- 支持 8 种语言。
- 适配 1600px、897px、390px 等不同屏幕宽度。
- 支持桌面端和较小屏幕查看。

---

## 性能与测试验证

ControlX 的内部测试覆盖令牌统计、上下文压缩、结果复用、预算控制及真实 Harness 环境验证。

| 测试项目 | 测试结果 |
|---|---|
| 内部测试 | 420 项 |
| 上下文压缩 A/B 测试 | 44,067 → 30,068 tokens |
| A/B 测试压缩比例 | 31.8% |
| 长输出准确性测试 | 1,500 行 |
| 大型会话离线分析 | 493K token 级别 |
| 离线数据体积对比 | 521,347 B → 169,738 B |
| 离线数据体积减少 | 67.4% |
| 错误与警告保留测试 | 20 / 20 |
| 预算拦截验证 | 已在真实 DSH 0.3 对话中验证 |

**测试说明：**

- 测试数据来自内部测试和指定环境下的实际验证。
- 不同任务、输出结构和内容类型可能产生不同的压缩效果。
- 测试结果不代表所有会话都能达到相同的压缩比例。
- 上述测试数据不应直接理解为模型账单的等比例下降。
- 内部测试代码不包含在公开发行包中。

---

## 版本更新记录

### v1.5.5 — 2026-12-21

- 按本标准重写中英文自述文件。
- 按最新品牌规范更新开发与维护署名及版权信息。
- 精简 npm 包简介与市场条目描述；旧版升级提醒保留在本文档「重要版本提醒」与 npm 旧版本 deprecated 标记中。
- 功能无变更。

### v1.5.4 — 2026-12-21

- 新增启动时版本检查。
- 通过 npm 公共版本清单检查最新发布版本。
- 插件顶部增加版本更新提醒。
- 修复 `PLUGIN_VERSION` 与 `package.json` 版本信息不一致的问题。
- 版本检查失败时静默处理，不阻塞插件启动。
- 版本检查不读取或上传用户数据。

### v1.5.3

- 移除 AUTO 自动推理模式切换。
- 推理模式交由 DeepSeek Harness 官方选择器管理。
- 保留历史 AUTO 数据，但不再生成新的 AUTO 切换记录。
- 废弃旧版本 AUTO 模式相关的性能及成本优化数据。

### v1.5.2 及更早版本

旧版本中的 AUTO 自动推理切换存在影响 DeepSeek 提示缓存的情况，可能造成额外成本。

建议所有旧版本用户升级至 v1.5.3 或更高版本。

---

## 安装方式

### 方式一：通过 npm 安装

```bash
dsh plugin --profile <profile> add dsh-token-manager@1.5.5
```

### 方式二：通过 GitHub 安装

```bash
dsh plugin --profile <profile> add github:ZHIRAI-Labs/dsh-token-manager
```

### 方式三：本地文件安装

```bash
dsh plugin --profile <profile> add file:<本地插件路径>
```

请根据实际使用的 DeepSeek Harness 配置文件和安装环境调整命令。

---

## 环境与兼容性

| 项目 | 要求 |
|---|---|
| DeepSeek Harness | 0.2.x – 0.3.x |
| Node.js | 24.x（当前验证环境） |
| 数据库 | SQLite |
| 本地文件存储 | Blob |
| API Key | 不需要额外配置 |
| 网络连接 | 仅启动版本检查需要网络 |

当前已在 DeepSeek Harness 0.3.0-rc.4 环境进行 Smoke Test。

不同 Harness 版本及运行环境可能存在兼容性差异，建议使用经过验证的环境。

---

## 数据存储与隐私

ControlX 以本地数据存储为基础，不依赖外部云端服务保存令牌账本。

默认数据目录：

```text
%DSH_HOME%\dsh-token-manager\
```

主要数据包括：

- SQLite 账本数据库。
- 调用统计及历史记录。
- 预算配置。
- 结果复用数据。
- Blob 原始内容。

### 网络请求说明

ControlX 不使用遥测服务，也不会主动上传用户的令牌账本。

唯一主动网络请求为启动时向 npm 公共版本清单发起 GET 请求，用于检查是否存在新版本。

该检查失败不会影响插件正常运行。

---

## 与 DeepSeek Harness 的关系

ControlX 是独立的 Harness 插件，不修改 DeepSeek Harness 核心代码。

以下核心部分不在 ControlX 的修改范围内：

- Harness 核心运行逻辑。
- 模型适配器。
- Harness 原生压缩与统计管道。
- dsh-mnemon。

其中，dsh-mnemon 注入的消息受到保护，不参与 ControlX 的压缩、结果去重或删除操作。

ControlX 主要通过插件机制提供令牌统计、上下文优化和预算管理能力。

---

## 发行包结构

公开发行版本提供运行所需的编译文件。

```text
dsh-token-manager/
├── lib/          # 编译后的运行代码
├── src/          # 源码说明
├── tests/        # 测试说明
├── docs/         # 文档
├── package.json
└── README.md
```

说明：

- `lib/` 包含插件运行所需的编译代码。
- `src/` 不包含完整开发源代码。
- `tests/` 不包含内部测试源码。
- 内部测试及开发资料不属于公开发行包。

---

## 文档

| 文档 | 说明 |
|---|---|
| [INSTALL](https://github.com/ZHIRAI-Labs/dsh-token-manager/blob/main/docs/INSTALL.md) | 安装说明 |
| [CONFIG](https://github.com/ZHIRAI-Labs/dsh-token-manager/blob/main/docs/CONFIG.md) | 配置说明 |
| [MARKET](https://github.com/ZHIRAI-Labs/dsh-token-manager/blob/main/docs/MARKET.md) | 市场与插件信息 |
| [CHANGELOG](https://github.com/ZHIRAI-Labs/dsh-token-manager/blob/main/CHANGELOG.md) | 版本更新记录 |

---

## 项目地址

| 平台 | 地址 |
|---|---|
| GitHub | https://github.com/ZHIRAI-Labs/dsh-token-manager |
| npm | https://www.npmjs.com/package/dsh-token-manager |
| 官方网站 | https://zhirai.cloud |
| 开发组织 | https://github.com/zhirai-tech |
| 市场信息 | https://raw.githubusercontent.com/ZHIRAI-Labs/dsh-token-manager/main/docs/market/index.json |

---

## 联系方式

如遇到安装、配置、兼容性或使用问题，可以通过以下方式联系。

**Email:** xtang3125@gmail.com

**Website:** https://zhirai.cloud

---

## 界面截图

![ControlX · 智控引擎总览](https://raw.githubusercontent.com/ZHIRAI-Labs/dsh-token-manager/main/docs/screenshots/overview.png)

![ControlX · 智控引擎设置](https://raw.githubusercontent.com/ZHIRAI-Labs/dsh-token-manager/main/docs/screenshots/settings.png)

---

## 版权声明

**Developed by ZHIRAI Studio · 智睿工作室**

© 2026 ZHIRAI Studio. All rights reserved.

ControlX · 智控引擎为 ZHIRAI Studio 开发和维护的软件产品。

未经授权，不得复制、重新发布、商业分发或以其他方式使用本软件的专有发行内容。
