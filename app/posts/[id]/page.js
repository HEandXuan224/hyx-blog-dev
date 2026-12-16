import { notFound } from 'next/navigation';
import { getPostById } from '@/lib/store';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { marked } from 'marked';
import Link from 'next/link';
import CommentForm from '@/components/CommentForm';

export const dynamic = 'force-dynamic';

export default function PostDetailPage({ params }) {
  const post = getPostById(params.id);
  if (!post) notFound();

  const html = marked.parse(post.content || '');

  return (
    <>
      <div style={{ margin: '24px 0' }}>
        <Link href="/" className="btn btn-ghost btn-sm">← 返回列表</Link>
      </div>
      <article className="article">
        <h1>{post.title}</h1>
        <div className="post-meta">
          <span>✍️ {post.author}</span>
          <span>🕒 {format(new Date(post.createdAt), 'yyyy-MM-dd HH:mm', { locale: zhCN })}</span>
          <span>👀 {post.views} 次浏览</span>
        </div>
        <div style={{ marginTop: 12 }}>
          {(post.tags || []).map((tag) => <span className="tag" key={tag}>#{tag}</span>)}
        </div>

        <div className="article-body" dangerouslySetInnerHTML={{ __html: html }} />

        <section className="comments">
          <h3>💬 评论（{(post.comments || []).length}）</h3>
          {(post.comments || []).length === 0 && (
            <p style={{ color: 'var(--text-sub)' }}>还没有评论，来抢沙发吧～</p>
          )}
          {(post.comments || []).map((c) => (
            <div className="comment" key={c.id}>
              <div className="author">
                {c.author}
                <span className="time">
                  {format(new Date(c.createdAt), 'yyyy-MM-dd HH:mm', { locale: zhCN })}
                </span>
              </div>
              <div>{c.content}</div>
            </div>
          ))}
          <CommentForm postId={post.id} />
        </section>
      </article>
    </>
  );
}
