/**
 * 数据存储层 —— 文件存储持久化
 * 实验要求：数据持久化（使用任意数据库，或文件存储）
 *
 * 本地开发：数据写入 data/posts.json
 * Serverless（Vercel）：文件系统只读，自动降级为内存存储（进程内持久化）
 *   如需在 Serverless 上持久化，可替换为 Supabase / Vercel KV，见 README。
 */
import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'posts.json');

// 进程内缓存（Serverless 环境下降级用，同时作为读缓存加速）
let memoryStore = null;

const initialPosts = [
  {
    id: 'welcome',
    title: '欢迎来到贺宇轩的个人博客',
    author: '贺宇轩',
    studentId: '2024214368',
    tags: ['随笔', '公告'],
    content:
      '## 你好，陌生人 👋\n\n这是**贺宇轩**（学号 2024214368）的个人博客系统，基于 Next.js 开发。\n\n### 这个博客能做什么\n\n- 浏览已发布的文章\n- 发布新文章\n- 对文章发表评论\n\n> 本项目为《计算机系统（1）》项目实验3&4 的交付成果。',
    views: 128,
    createdAt: '2026-12-01T09:00:00.000Z',
    comments: [
      {
        id: 'c-welcome-1',
        author: '访客',
        content: '第一篇博客，很棒！',
        createdAt: '2026-12-02T12:30:00.000Z',
      },
    ],
  },
  {
    id: 'nextjs-notes',
    title: 'Next.js App Router 学习笔记',
    author: '贺宇轩',
    studentId: '2024214368',
    tags: ['技术', '前端'],
    content:
      '## App Router 简介\n\nNext.js 13+ 引入了基于 `app/` 目录的路由方案。\n\n### 核心约定\n\n- `page.js` 定义页面\n- `layout.js` 定义布局\n- `route.js` 定义 API 接口\n\n```js\nexport async function GET() {\n  return Response.json({ ok: true });\n}\n```\n\n文件路径即路由，非常直观。',
    views: 86,
    createdAt: '2026-12-08T14:20:00.000Z',
    comments: [],
  },
];

function canWrite() {
  try {
    fs.accessSync(DATA_DIR, fs.constants.W_OK);
    return true;
  } catch {
    return false;
  }
}

function readFromFile() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
    }
  } catch (e) {
    console.error('读取 posts.json 失败:', e.message);
  }
  return null;
}

function writeToFile(posts) {
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(DATA_FILE, JSON.stringify(posts, null, 2), 'utf-8');
    return true;
  } catch (e) {
    console.warn('写入 posts.json 失败（可能处于只读环境）:', e.message);
    return false;
  }
}

export function getAllPosts() {
  if (memoryStore) return memoryStore;
  const fromDisk = readFromFile();
  if (fromDisk) {
    memoryStore = fromDisk;
  } else {
    memoryStore = initialPosts;
    writeToFile(memoryStore);
  }
  return memoryStore;
}

export function getPostById(id) {
  return getAllPosts().find((p) => p.id === id) || null;
}

export function createPost({ title, author, content, tags }) {
  const posts = getAllPosts();
  const post = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    title,
    author: author || '贺宇轩',
    studentId: '2024214368',
    tags: Array.isArray(tags) ? tags : [],
    content,
    views: 0,
    createdAt: new Date().toISOString(),
    comments: [],
  };
  posts.unshift(post);
  if (canWrite()) writeToFile(posts);
  return post;
}

export function addComment(postId, { author, content }) {
  const posts = getAllPosts();
  const post = posts.find((p) => p.id === postId);
  if (!post) return null;
  const comment = {
    id: 'c-' + Date.now().toString(36),
    author: author || '匿名访客',
    content,
    createdAt: new Date().toISOString(),
  };
  post.comments = post.comments || [];
  post.comments.push(comment);
  if (canWrite()) writeToFile(posts);
  return comment;
}

export function incrementViews(postId) {
  const posts = getAllPosts();
  const post = posts.find((p) => p.id === postId);
  if (!post) return null;
  post.views = (post.views || 0) + 1;
  if (canWrite()) writeToFile(posts);
  return post;
}

export function deletePost(postId) {
  const posts = getAllPosts();
  const idx = posts.findIndex((p) => p.id === postId);
  if (idx === -1) return false;
  posts.splice(idx, 1);
  if (canWrite()) writeToFile(posts);
  return true;
}
