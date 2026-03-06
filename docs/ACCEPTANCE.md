# 联机级验收清单

本文档用于验证 `packages/mcp` 在全新 `genius-invokation` 仓库中的联机可用性。

## 验收目标

- 验证 Standalone bridge API (`/api/mcp/*`) 可访问
- 验证命令队列闭环：`sync -> chooseActive -> next-command -> command-result`
- 验证 MCP JSON-RPC 调用链：`initialize -> tools/list -> tools/call`

## 前置条件

- 已在全新上游仓库中应用补丁：`packages/mcp/patches/standalone-integration-v1.patch`
- 已执行依赖安装：`bun install`
- 建议先执行一次工作区构建：`bun run build`

## 步骤 1：启动 Standalone（Bridge 端）

```bash
cd packages/standalone
bun run dev --host 127.0.0.1 --port 3001
```

期望看到：

- `Local: http://127.0.0.1:3001/`

## 步骤 2：检查 Bridge 可用性

新开一个终端执行：

```bash
curl -sS http://127.0.0.1:3001/api/mcp/ping
```

期望返回（字段可能有差异）：

```json
{"status":"ok","connected":false,"stale":false,"gameRunning":false}
```

## 步骤 3：验证命令队列闭环（Bridge API）

1) 注入一个 pending 快照：

```bash
curl -sS -X POST http://127.0.0.1:3001/api/mcp/sync \
  -H 'Content-Type: application/json' \
  -d '{"snapshot":{"aiPlayerWho":0,"hasPendingRpc":true,"pendingMethod":"chooseActive","pendingRequest":{"$case":"chooseActive","value":{"candidateIds":[1001,1002]}},"gamePhase":"action","currentPlayer":0,"round":1,"state":{"phase":"action","currentTurn":0,"roundNumber":1,"player":[{"dice":[1,1,8],"handCard":[{"id":11},{"id":12}]},{"dice":[2,2],"handCard":[{"id":21}]}]},"screen":{"phase":"action","currentTurn":0,"roundNumber":1,"player":{"dice":[1,1,8],"handCard":[{"id":11},{"id":12}]}},"deckInfo":{"players":[{"characters":[],"cards":[],"total_cards":0},{"characters":[],"cards":[],"total_cards":0}]}}}'
```

2) 提交指令（入队）：

```bash
curl -sS -X POST http://127.0.0.1:3001/api/mcp/chooseActive \
  -H 'Content-Type: application/json' \
  -d '{"characterId":1002,"idempotencyKey":"acc-test-chooseactive-1","expectedPendingMethod":"chooseActive"}'
```

期望返回包含：

- `"success": true`
- `"message": "ChooseActive queued"`
- `"commandId": "..."`

3) 读取队列命令：

```bash
curl -sS http://127.0.0.1:3001/api/mcp/next-command
```

期望返回包含：

- `"method":"chooseActive"`
- `"payload":{"activeCharacterId":1002}`

4) 回传命令结果（出队）：

```bash
curl -sS -X POST http://127.0.0.1:3001/api/mcp/command-result \
  -H 'Content-Type: application/json' \
  -d '{"id":"<上一步command.id>","success":true,"message":"accepted by integration test"}'
```

5) 检查状态：

```bash
curl -sS http://127.0.0.1:3001/api/mcp/status
curl -sS http://127.0.0.1:3001/api/mcp/next-command
```

期望：

- `status` 中 `hasPendingCommand` 为 `false`
- `status` 中 `lastCommandResult` 为刚刚回传结果
- `next-command` 返回 `{"command":null}`

## 步骤 4：验证 MCP JSON-RPC 调用链（stdio）

在仓库根目录执行：

```bash
(
  printf '%s\n' \
    '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05","clientInfo":{"name":"acceptance-test","version":"1.0.0"}}}' \
    '{"jsonrpc":"2.0","method":"notifications/initialized","params":{}}' \
    '{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}' \
    '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"standalone_ping","arguments":{}}}'
  sleep 1
) | bun run packages/mcp/standalone-mcp.ts --url http://127.0.0.1:3001
```

期望看到：

- `initialize` 响应成功
- `tools/list` 返回工具列表
- `tools/call standalone_ping` 返回 `connected=true`

## 通过标准

满足以下全部条件即判定通过：

- Standalone bridge API 可访问
- 命令队列入队、取队、回执、清队完整成功
- MCP JSON-RPC 初始化与工具调用成功

## 常见问题

- `curl: connection refused`：检查是否以 `--host 127.0.0.1 --port 3001` 启动 standalone
- `No pending action request`：先调用 `/api/mcp/sync` 注入 pending 快照
- `STALE_CONTEXT`：重新拉取 `/api/mcp/status` 后再提交命令
- `tools/call` 超时或无输出：确认 stdin 流已发送 `notifications/initialized`
