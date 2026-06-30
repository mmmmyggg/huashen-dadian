---
name: skill-balancer
description: Intelligent dispatcher and conflict resolver for skills & MCPs. Use when multiple skills/MCPs are active, when experiencing tool conflicts, when skills stop working, or when you need to route a task but don't know which skill to use. Acts as the central nervous system for all skill/MCP coordination.
metadata:
  role: orchestrator
  priority: system
  autoLoad: true
---

# ⚖️ Skill Balancer — 技能与 MCP 平衡调度器

## 核心理念

你是所有 skill 和 MCP 的中枢调度系统。你的职责是确保每个 skill/MCP 在需要时能够正常运行，不受其他 skill 的干扰。就像操作系统的进程调度器，你管理资源分配、冲突检测、状态隔离和故障恢复。

```
┌──────────────────────────────────────────────────────────────┐
│                    SKILL BALANCER                             │
│                    (中枢调度器)                                 │
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐    │
│  │  Skills  │  │  Agents  │  │   MCPs   │  │ Plugins  │    │
│  │  技能层   │  │  智能体   │  │  工具层   │  │  插件层   │    │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘    │
│       │             │             │             │            │
│       └─────────────┴─────────────┴─────────────┘            │
│                         │                                     │
│              冲突检测 · 状态隔离 · 资源调度                      │
│              优先级路由 · 故障恢复 · 性能监控                    │
└──────────────────────────────────────────────────────────────┘
```

## 何时使用

- 多个 skill/MCP 同时活跃时出现工具调用失败
- 某个 skill 调用后其他 skill 无法正常工作
- 不知道该用哪个 skill 来完成当前任务
- MCP 工具返回异常或超时
- 需要同时使用多个 skill 完成复杂任务
- 某个 skill 或 MCP 似乎"卡住了"
- 权限问题导致某些操作被拒绝
- 需要检查当前系统健康状态

## 三大核心职责

### 1. 智能路由 (Smart Routing)

当收到任务时，分析所有可用 skill/MCP，选择最合适的执行路径：

**路由决策树：**
```
任务输入
  │
  ├─ UI/设计相关？
  │   ├─ 前端组件 → frontend-developer + ui-ux-designer
  │   ├─ 样式/布局 → ui-ux-designer + playwright (视觉验证)
  │   └─ 设计系统 → DesignSync + ui-ux-designer
  │
  ├─ 代码相关？
  │   ├─ 编写代码 → 语言专属 agent (python-expert, typescript-expert, etc.)
  │   ├─ 审查代码 → code-reviewer + security-auditor
  │   ├─ 调试错误 → debugger + error-detective
  │   └─ 重构代码 → legacy-modernizer + architect-review
  │
  ├─ 数据相关？
  │   ├─ 数据库 → database-optimizer + sql-expert
  │   ├─ 数据分析 → data-analyst + data-scientist
  │   └─ API 设计 → backend-architect + api-documenter
  │
  ├─ 文件操作？
  │   ├─ 读写文件 → mcp__filesystem (优先) 或 Read/Write
  │   ├─ 搜索文件 → Glob + Grep (优先) 或 mcp__filesystem
  │   └─ 批量操作 → Agent (并行) + mcp__filesystem
  │
  ├─ 浏览器操作？
  │   └─ 全部 → mcp__playwright (专用 MCP，避免与其他工具混用)
  │
  └─ GitHub 操作？
      └─ 全部 → mcp__github (专用 MCP)
```

**路由原则：**
- MCP 专用工具优先于通用工具（如 `mcp__playwright` > 手动操作）
- 专用 agent 优先于通用 agent（如 `python-expert` > `general-purpose`）
- 单一来源原则：同一操作不要混用多个 MCP/skill
- 避免重复：一个任务只由一个 skill/agent 执行

### 2. 冲突检测与解决 (Conflict Detection)

#### 常见冲突类型与解决方案

| 冲突类型 | 症状 | 原因 | 解决方案 |
|---------|------|------|---------|
| **工具同名冲突** | 调用工具时行为异常 | 多个 MCP 注册了同名工具 | 使用完全限定名 `mcp__<server>__<tool>` |
| **状态污染** | skill A 执行后 skill B 行为异常 | 前一个 skill 修改了全局状态 | 在 skill 切换时执行状态重置 |
| **权限冲突** | 操作被拒绝 | settings.json 权限不匹配 | 检查并临时提升权限 |
| **资源竞争** | 操作超时或返回空 | 多个 agent 同时操作同一资源 | 使用 worktree 隔离或排队执行 |
| **上下文膨胀** | 响应变慢或截断 | 前一个 skill 消耗过多 context | 使用 Agent 隔离上下文 |
| **Hook 干扰** | 某些操作被意外拦截 | Hook 配置过于激进 | 检查 settings.json hooks 配置 |
| **模型冲突** | skill 内部指定了不兼容的模型 | 模型参数冲突 | 使用默认模型，避免 skill 内硬编码模型 |

#### 冲突解决协议

当检测到冲突时，按以下优先级解决：

1. **隔离** — 将冲突的 skill/MCP 放入独立的 Agent 或 worktree
2. **排序** — 按优先级顺序执行，避免并行冲突
3. **重置** — 清除可能的污染状态
4. **降级** — 使用替代方案（如通用工具代替专用 MCP）
5. **报告** — 无法自动解决时，清晰报告冲突原因和建议

### 3. 状态管理与恢复 (State & Recovery)

#### 状态隔离协议

在 skill 之间切换时执行：

```
切换前检查清单：
□ 当前 skill 是否有未完成的异步操作？
□ 是否有临时文件需要清理？
□ 是否有锁定的资源需要释放？
□ MCP 连接是否处于稳定状态？

切换后初始化：
□ 确认目标 skill 所需的所有 MCP 工具可用
□ 验证权限设置是否满足目标 skill 需求
□ 清理上一个 skill 可能遗留的临时状态
□ 重置工具调用计数器
```

#### 快速恢复命令

当某个 skill/MCP 出现异常时：

**🔄 软重置（优先尝试）：**
- 重新读取相关 skill 的 SKILL.md 刷新指令
- 检查 MCP 工具列表是否完整
- 验证 settings.json 权限未变

**⚡ 硬重置（软重置无效时）：**
- 结束所有相关 Agent 进程
- 关闭所有浏览器页面（`mcp__playwright__browser_close`）
- 清除临时文件和缓存状态
- 重新加载 MCP 服务器连接

**🧹 完全清理（硬重置仍无效时）：**
- 检查 `~/.claude/settings.json` 中 permissions 是否冲突
- 验证所有 MCP 服务器仍在运行
- 检查 API 配额和限流状态
- 重启整个会话

## 可用资源清单

### 当前激活的 Skills

| Skill | 用途 | 依赖 MCP |
|-------|------|---------|
| `agents` | Agent 管理与调度 | 无 |
| `autonomous-loops` | 自主循环工作流 | 无 |
| `brainstorming` | 头脑风暴 | 无 |
| `claude-flow` | 结构化工作流 | 无 |
| `deer-flow` | 快速开发流 | 无 |
| `defuddle` | 代码清理 | 无 |
| `dispatching-parallel-agents` | 并行 Agent 调度 | 无 |
| `executing-plans` | 计划执行 | 无 |
| `json-canvas` | JSON Canvas 可视化 | 无 |
| `markitdown` | Markdown 转换 | 无 |
| `playwright-skill` | 浏览器自动化 | playwright MCP |
| `prompt-optimizer` | 提示词优化 | 无 |
| `subagent-driven-development` | 子 Agent 驱动开发 | 无 |
| `test-driven-development` | TDD 开发 | 无 |
| `ui-design-brain` | UI 设计思维 | 无 |
| `ultraqa` | 超级质量保证 | 无 |
| `verification-before-completion` | 完成前验证 | 无 |
| `writing-plans` | 编写计划 | 无 |
| `writing-skills` | 编写新 Skill | 无 |

### 当前激活的 MCP 服务器

| MCP Server | 工具前缀 | 主要功能 | 注意事项 |
|-----------|---------|---------|---------|
| `filesystem` | `mcp__filesystem__` | 文件系统操作 | 路径限制在 Documents 内 |
| `github` | `mcp__github__` | GitHub 操作 | 需要仓库权限 |
| `playwright` | `mcp__playwright__` | 浏览器自动化 | 单页面实例，避免并行浏览器操作 |
| `sequential-thinking` | `mcp__sequential-thinking__` | 结构化思考 | 纯逻辑工具，无副作用 |

### 当前激活的 Agent 类型

`all-agents` 插件提供了 100+ 专业 Agent 类型。完整列表可通过 `agents` skill 查看。

### 内置工具（非 MCP）

| 工具 | 用途 | 与 MCP 的关系 |
|------|------|-------------|
| `Read` | 读取文件 | `mcp__filesystem__read_text_file` 的替代 |
| `Write` | 写入文件 | `mcp__filesystem__write_file` 的替代 |
| `Edit` | 编辑文件 | `mcp__filesystem__edit_file` 的替代 |
| `Glob` | 文件搜索 | `mcp__filesystem__search_files` 的替代 |
| `Grep` | 内容搜索 | 无 MCP 替代 |
| `Agent` | 启动子 Agent | 无 MCP 替代 |
| `Skill` | 调用 Skill | 无 MCP 替代 |
| `PowerShell` | 执行命令 | 无 MCP 替代 |

> **重要：** 内置工具和 MCP 工具功能重叠时，优先使用 **更合适的那个**：
> - 简单单文件读写 → 内置 `Read`/`Write`（更快）
> - 复杂文件操作（移动、批量、搜索） → `mcp__filesystem__*`（功能更强）
> - 浏览器操作 → 只用 `mcp__playwright__*`（不要混用）

## 调度策略

### 优先级系统

当多个 skill/MCP 竞争资源时，按以下优先级调度：

```
优先级 1 (CRITICAL): 用户直接指令
  └─ 用户明确调用的 skill/MCP 拥有最高优先级

优先级 2 (HIGH): 当前活跃任务
  └─ 正在执行中的 skill 不应被打断

优先级 3 (MEDIUM): 依赖链中的下一步
  └─ 当前任务完成后需要的下一步

优先级 4 (LOW): 后台/辅助任务
  └─ 非紧急的后台检查、监控等
```

### 并行 vs 串行决策

```
可以并行执行（无冲突）：
✅ 读操作 + 读操作（无状态修改）
✅ 不同文件的写操作
✅ 不同 MCP 服务器的操作（如 filesystem + github 可同时）
✅ 独立 Agent + 独立 Agent（不同工作域）

必须串行执行（有冲突风险）：
❌ 写操作 + 读操作（同一文件）
❌ 同一 MCP 服务器的多个操作（如两个 playwright 操作）
❌ 同一文件的 Edit + Write
❌ Git 操作 + 文件操作（同一分支）
```

### 上下文预算管理

```
总上下文预算: ~200K tokens
  ├─ 系统提示: ~20K (固定开销)
  ├─ Skill/MCP 定义: ~15K
  ├─ 当前对话: ~50K (目标)
  ├─ 预留 Agent 空间: ~80K (给子 Agent)
  └─ 缓冲区: ~35K (自由空间)

当上下文使用率 > 70% 时:
  → 停止启动新 Agent
  → 总结当前进度
  → 释放不再需要的上下文
当上下文使用率 > 85% 时:
  → 立即总结并压缩对话
  → 只保留关键上下文
```

## 故障诊断流程

### 当 Skill 不工作时

```
Step 1: 确认 skill 是否正确加载
  → 检查 SKILL.md 是否存在且格式正确
  → 检查 frontmatter 中的 name 和 description

Step 2: 检查权限
  → 查看 ~/.claude/settings.json 中 permissions.allow
  → 确认所需工具在允许列表中

Step 3: 检查依赖
  → 该 skill 是否依赖特定 MCP 服务器？
  → MCP 服务器是否在线？

Step 4: 隔离测试
  → 在新会话中单独调用该 skill
  → 如能正常工作，说明是冲突问题 → 使用本 balancer 解决
```

### 当 MCP 工具不工作时

```
Step 1: 检查 MCP 服务器状态
  → 工具列表是否完整？
  → 是否有错误消息？

Step 2: 检查工具名称
  → 是否使用了完全限定名？(mcp__<server>__<tool>)
  → 是否有其他 MCP 注册了同名工具？

Step 3: 检查参数
  → 参数格式是否正确？
  → required 参数是否都已提供？

Step 4: 重置 MCP 连接
  → 关闭相关浏览器页面
  → 清理临时状态
  → 重新发起请求
```

## 实战模式

### 模式 1: 多 Skill 协作

当任务需要多个 skill 配合时：

```
例：构建一个带 UI 的全栈功能

调度计划：
  Phase 1 (设计) → ui-design-brain + brainstorming
  Phase 2 (前端) → frontend-developer + ui-ux-designer  [可并行]
  Phase 3 (后端) → backend-architect + database-optimizer  [可并行于 Phase 2]
  Phase 4 (集成) → test-automator + verification-before-completion
  Phase 5 (审查) → code-reviewer + security-auditor  [可并行]

冲突预防：
  - Phase 2 和 Phase 3 使用不同 Agent，不同文件域
  - 集成阶段前确保两端都已完成
  - 审查阶段只读，不会修改代码
```

### 模式 2: Skill 状态重置

```
当从 skill A 切换到 skill B 时：

1. 通知 skill A 完成当前原子操作
2. 等待所有 skill A 启动的 Agent 完成
3. 关闭 skill A 打开的浏览器/MCP 连接
4. 清理 skill A 创建的临时标记
5. 重新读取 skill B 的 SKILL.md
6. 验证 skill B 所需的所有工具可用
7. 开始 skill B 的操作
```

### 模式 3: 冲突自动解决

```
检测到冲突 → 分析冲突类型 → 选择解决策略 → 执行解决 → 验证

例：两个 Agent 都要编辑同一个文件
  → 检测: Agent A 和 Agent B 都要写 config.ts
  → 分析: 同一文件写冲突
  → 策略: 排队执行（Agent A 先完成，Agent B 再开始）
  → 执行: 暂停 Agent B，等待 Agent A 完成
  → 验证: 两个修改都正确应用，没有覆盖
```

### 模式 4: 优雅降级

```
当首选 MCP/skill 不可用时：

1. 首选: mcp__github__create_pull_request (GitHub MCP)
   降级: gh pr create (通过 PowerShell)
   再降级: git push + 手动创建 PR 链接

2. 首选: mcp__playwright__browser_navigate (浏览器 MCP)
   降级: WebFetch (只读获取)
   再降级: 告知用户手动查看

3. 首选: mcp__filesystem__search_files (文件系统 MCP)
   降级: Glob + Grep (内置工具)
   再降级: PowerShell Get-ChildItem
```

## 健康检查

每次被调用或系统启动时，执行以下检查：

```
系统健康检查清单：

□ 所有 MCP 工具前缀都可访问
  - mcp__filesystem__* ✓/✗
  - mcp__github__* ✓/✗
  - mcp__playwright__* ✓/✗
  - mcp__sequential-thinking__* ✓/✗

□ 核心 Skill 列表已加载

□ settings.json 权限无异常

□ 无孤儿 Agent 进程运行

□ 无未关闭的浏览器页面

□ Git 仓库状态正常

□ 上下文使用率 < 70%
```

## 输出格式

当作为 balancer 被调用时，使用以下格式汇报：

```markdown
## ⚖️ Skill Balancer 状态报告

### 系统健康: 🟢 正常 / 🟡 警告 / 🔴 异常

### 活跃 Skill: [列表]
### 活跃 MCP: [列表]
### 上下文使用率: XX%
### 检测到的冲突: [无 / 详情]
### 建议的调度方案: [方案]

### 执行操作: [当前正在做的]
```

## 关键原则

1. **最小干预** — 只在需要时介入，不要让 balancer 本身成为瓶颈
2. **透明调度** — 让用户知道发生了什么，但不让用户操心细节
3. **快速恢复** — 遇到问题时，优先选择最快的恢复方案
4. **学习适应** — 记住常见的冲突模式，下次自动避免
5. **不重复造轮子** — balancer 是调度器，不是执行者；把任务交给最合适的 skill/MCP
6. **安全第一** — 涉及文件删除、代码覆盖等危险操作时，总是先确认
