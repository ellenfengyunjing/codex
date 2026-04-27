# OPC Agent OS (MVP Demo)

一个可运行的多 Agent 协作系统 Demo，面向一人公司与小团队跨境运营场景。

## Features

- Dashboard 指标 + 趋势图 + Agent 在线状态
- Agent 管理（选品/Listing/组图）
- Task 中心（排队、运行、完成、失败、待审核、停止）
- 审核中心（通过/驳回/修改后通过）
- Reports 日报输出
- Agent 间数据流可扩展（任务输入输出结构化）
- 可扩展至 Prisma + Redis + 外部 skill 接口

## Tech Stack

- Next.js 15 + React 19 + TailwindCSS
- Node API Routes
- Prisma schema（SQLite 作为本地 demo）
- 内存任务队列（可替换 Redis/BullMQ）

## Quick Start

```bash
cp .env.example .env
npm install
npm run dev
```

Open: `http://localhost:3000`

## API Endpoints

- `GET /api/health`
- `GET /api/dashboard`
- `GET /api/agents`
- `GET /api/tasks`
- `POST /api/tasks` (`create/run/retry/stop`)
- `GET /api/review`
- `POST /api/review`
- `GET /api/reports`

## Deployment

### 1) Docker（推荐）

```bash
docker compose build
docker compose up -d
bash scripts/deploy-check.sh http://localhost:3000
```

### 2) Vercel

- 已提供 `vercel.json`。
- 部署命令：

```bash
vercel --prod
```

- 部署后验证：

```bash
bash scripts/deploy-check.sh https://<your-vercel-domain>
```

### 3) Railway

- 已提供 `railway.toml` + `Dockerfile`。
- 在 Railway 连接仓库后会自动按 Dockerfile 构建。
- 部署后验证：

```bash
bash scripts/deploy-check.sh https://<your-railway-domain>
```

## Architecture Notes

- `lib/store.ts`：Agent registry + task queue + review pipeline + report data
- `app/api/*`：统一动作入口，后续可对接外部 skills
- `prisma/schema.prisma`：持久化模型雏形
