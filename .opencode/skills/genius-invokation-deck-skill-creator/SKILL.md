---
name: genius-invokation-deck-skill-creator
description: 七圣召唤卡组 Skill 目录规范与模板。用于新增或维护 .opencode/skills 下的卡组技能资产，确保结构统一、可快速阅读和复用。
---

# 七圣召唤卡组 Skill 目录规范

## 任务边界（重要）

- 本 Skill 用于“创建/维护 Skill 文件”，不是“对局行动决策”。
- 在该任务中禁止调用对局状态类 MCP 工具（包括 `standalone_ping`、`get_screen_state`、`get_available_commands`）。
- 信息充分后，直接执行创建目录与写入 `SKILL.md`，然后结束，不进入轮询。

## 卡牌信息查询去重规则（防轮询）

- 仅在“卡名/ID 未确认”时调用 `standalone_resolve_card`（或 `resolve_card`）。
- 对同一标准化查询键（去空格、统一大小写、同义名归一）最多调用 1 次；低置信结果最多允许补充 1 次别名查询。
- 一旦某卡的 `definitionId` 或高置信名称已确认，写入会话缓存并禁止再次查询该卡。
- 若有多张待确认卡，优先一次性整理列表后做批量校验（如 `validate_card_mapping`），避免逐条轮询。
- 达到“可写入 SKILL.md”的信息阈值后立即停止工具调用并进入写入步骤。

## 目录约定（保持现有结构）

- 根目录：`.opencode/skills`
- 每个卡组一个独立目录：`.opencode/skills/{skill-id}`
- 每个卡组目录最少包含：`SKILL.md`
- `skill-id` 命名统一：`genius-invokation-{卡组简称}`
- 本文档固定位置：`.opencode/skills/genius-invokation-deck-skill-creator/SKILL.md`

## 文件骨架约定

每个卡组 `SKILL.md` 必须包含 YAML 头与正文：

```markdown
---
name: genius-invokation-{卡组简称}
description: 七圣召唤{角色组合}（{卡组简称}）卡组 AI 打牌参考。
---

# {卡组简称} 卡组 AI 打牌参考
```

## 正文五段固定模板

卡组正文必须严格使用以下五段标题，顺序不可变：

1. `## 开局目标`
2. `## 资源节奏`
3. `## 关键窗口`
4. `## 禁忌动作`
5. `## 失败转线`

## 五段填写要求

- 开局目标：说明前 1~2 回合要建立的局面与首要达成条件。
- 资源节奏：说明骰子、手牌、充能、换人机会的使用优先级。
- 关键窗口：列出能拉开差距的反应/爆发/换人时机。
- 禁忌动作：列出常见误操作与高风险决策。
- 失败转线：说明优势未达成时的保底打法与止损路径。

## 验收标准

- 任意新卡组 Skill 都可直接按五段模板补全。
- 人工阅读 30 秒内可定位核心打法：开局意图、节奏抓手、爆发点、禁忌与转线。
- 生成完成后不再调用 `standalone_ping` 进行连接探测。
- 对已确认卡牌信息不重复调用 `standalone_resolve_card`/`resolve_card`。
