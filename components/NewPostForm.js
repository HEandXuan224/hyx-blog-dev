'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function NewPostForm() {
  const router = useRouter();
  const [form, setForm] = useState({ title: '', author: '贺宇轩', tags: '', content: '' });
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setMsg('');
    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          tags: form.tags.split(/[,，\s]+/).filter(Boolean),
        }),
      });
      const result = await res.json();
      if (result.success) {
        router.push(`/posts/${result.data.id}`);
        router.refresh();
      } else {
        setMsg(result.error || '发布失败');
        setLoading(false);
      }
    } catch (err) {
      setMsg('网络错误：' + err.message);
      setLoading(false);
    }
  }

  return (
    <form className="form-card" onSubmit={submit}>
      <h1>✍️ 发布新文章</h1>
      {msg && <div className="msg error">{msg}</div>}
      <div className="field">
        <label>文章标题 *</label>
        <input
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="给你的文章起个标题"
          required
        />
      </div>
      <div className="field">
        <label>作者</label>
        <input
          value={form.author}
          onChange={(e) => setForm({ ...form, author: e.target.value })}
        />
      </div>
      <div className="field">
        <label>标签</label>
        <input
          value={form.tags}
          onChange={(e) => setForm({ ...form, tags: e.target.value })}
          placeholder="技术, 随笔（用逗号分隔）"
        />
        <div className="hint">支持 Markdown 语法</div>
      </div>
      <div className="field">
        <label>正文内容 *</label>
        <textarea
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          placeholder="## 在这里写正文...&#10;&#10;支持 **加粗**、列表、代码等 Markdown 语法"
          required
        />
      </div>
      <button className="btn" type="submit" disabled={loading}>
        {loading ? '发布中...' : '发布文章'}
      </button>
    </form>
  );
}
