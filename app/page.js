import Link from 'next/link';
import { getAllPosts } from '@/lib/store';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

export const dynamic = 'force-dynamic';

function excerpt(content) {
  return content
    .replace(/[#*`>\-]/g, '')
    .replace(/\n+/g, ' ')
    .slice(0, 120);
}

export default function HomePage() {
  const posts = getAllPosts();

  return (
    <>
      <section className="hero">
        <h1>欢迎来到我的博客 👋</h1>
        <p>我是贺宇轩（2024214368），在这里记录技术学习与生活点滴。使用 Next.js 全栈开发，支持发布文章与评论互动。</p>
      </section>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '28px 0 16px' }}>
        <h2 style={{ fontSize: 22 }}>📚 全部文章（{posts.length}）</h2>
        <Link href="/posts/new" className="btn btn-sm">＋ 写文章</Link>
      </div>

      <div className="post-list">
        {posts.length === 0 && <div className="empty">还没有文章，快来发布第一篇吧～</div>}
        {posts.map((post) => (
          <article className="post-card" key={post.id}>
            <h2><Link href={`/posts/${post.id}`}>{post.title}</Link></h2>
            <div className="post-meta">
              <span>✍️ {post.author}</span>
              <span>🕒 {format(new Date(post.createdAt), 'yyyy-MM-dd HH:mm', { locale: zhCN })}</span>
              <span>👀 {post.views} 次浏览</span>
              <span>💬 {(post.comments || []).length} 条评论</span>
            </div>
            <p className="post-excerpt">{excerpt(post.content)}...</p>
            <div style={{ marginTop: 12 }}>
              {(post.tags || []).map((tag) => (
                <span className="tag" key={tag}>#{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
