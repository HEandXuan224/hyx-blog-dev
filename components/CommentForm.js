'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CommentForm({ postId }) {
  const router = useRouter();
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setMsg('');
    try {
      const res = await fetch(`/api/posts/${postId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ author, content }),
      });
      const result = await res.json();
      if (result.success) {
        setContent('');
        router.refresh();
      } else {
        setMsg(result.error || '评论失败');
      }
    } catch (err) {
      setMsg('网络错误：' + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} style={{ marginTop: 20 }}>
      {msg && <div className="msg error">{msg}</div>}
      <div className="field">
        <input
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="你的昵称（选填）"
        />
      </div>
      <div className="field">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="写下你的评论..."
          style={{ minHeight: 100 }}
          required
        />
        <div className="hint">欢迎理性交流，评论将展示在文章下方（作者：贺宇轩 2024214368）</div>
      </div>
      <button className="btn" type="submit" disabled={loading}>
        {loading ? '提交中...' : '发表评论'}
      </button>
    </form>
  );
}
