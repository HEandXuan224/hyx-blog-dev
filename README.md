# HyxBlog · 贺宇轩的个人博客系统

> 《计算机系统（1）》项目实验3&4 交付成果
> 作者：贺宇轩　学号：2024214368　GitHub：HEandXuan224

一个功能完整、可交互的 Web 博客系统：可以浏览文章、发布文章、发表评论，数据持久化存储，并部署到公网可访问。

## ✨ 核心功能

| 功能 | 说明 |
|---|---|
| 📖 文章浏览 | 首页文章列表、文章详情、浏览量自动统计 |
| ✍️ 文章发布 | 通过表单发布新文章，支持 Markdown 语法 |
| 💬 评论互动 | 对任意文章发表评论，实时显示 |
| 🏷️ 标签分类 | 文章按标签归类展示 |

## 🛠️ 技术栈

- **前端**：React 18 + Next.js 14（App Router）
- **后端**：Next.js API Routes（Serverless Functions）
- **数据存储**：JSON 文件持久化（`data/posts.json`）
- **Markdown 渲染**：marked
- **部署**：WorkBuddy 应用发布（Node HTTP 服务，公网可访问）

## 📁 项目结构

```
hyx-blog/
├── app/                          # Next.js App Router 页面
│   ├── page.js                   # 首页（文章列表）
│   ├── about/page.js             # 关于页
│   ├── posts/
│   │   ├── new/page.js           # 发布文章页
│   │   └── [id]/page.js          # 文章详情页
│   └── api/posts/                # 后端 API
│       ├── route.js              # GET列表 / POST新建
│       └── [id]/
│           ├── route.js          # GET详情 / DELETE删除
│           └── comments/route.js # POST评论
├── components/                   # React 组件
├── lib/store.js                  # 数据存储层
├── data/posts.json               # 数据文件
├── docs/                         # 实验文档
│   ├── UML/                      # 三张 UML 图
│   ├── 系统设计说明.md
│   ├── 开发记录.md
│   └── 实验操作与取证清单.md
└── public/
```

## 🚀 本地运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

浏览器打开 http://localhost:3000 查看首页；也可通过公网链接访问：https://hyx-personal-blog.app.workbuddy.host/?sharecode=2DO5PKE3RZ

> 说明：README 中的本地访问说明与部署说明曾由 main 与功能分支同时修改，产生冲突并已手动解决合并（见提交 `3017aef`）。

## 🔌 API 接口

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/api/posts` | 获取文章列表 |
| POST | `/api/posts` | 发布新文章 |
| GET | `/api/posts/:id` | 获取文章详情（浏览量+1） |
| DELETE | `/api/posts/:id` | 删除文章 |
| POST | `/api/posts/:id/comments` | 发表评论 |

## ☁️ 部署说明

项目已通过 WorkBuddy 应用发布部署为单端口 Node HTTP 服务，公网地址：https://hyx-personal-blog.app.workbuddy.host/?sharecode=2DO5PKE3RZ

部署流程：`npm install && npm run build`，随后 `npm start`（`next start -H 0.0.0.0 -p ${PORT:-3000}`，监听 `PORT` 并绑定 `0.0.0.0`）。仓库同时保留 `vercel.json`，如需迁移至 Vercel 可直接导入 GitHub 仓库一键部署。

> **关于 Serverless 数据持久化**：部分云平台文件系统只读，`lib/store.js` 会自动降级为内存存储（进程内有效）。当前发布环境可写 `data/posts.json`，已验证文章与评论持久化；若迁移到只读 Serverless 平台并需长期持久化，可将 `lib/store.js` 替换为 Supabase / Vercel KV，接口保持不变。

## 📄 实验文档

- 系统设计说明：见 `docs/系统设计说明.md`
- 开发记录：见 `docs/开发记录.md`
- UML 图：见 `docs/UML/`
- 操作与取证清单：见 `docs/实验操作与取证清单.md`
