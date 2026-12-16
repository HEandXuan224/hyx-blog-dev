export const metadata = { title: '关于 · HyxBlog' };

export default function AboutPage() {
  return (
    <>
      <section className="hero">
        <h1>关于这个博客</h1>
        <p>一个用于《计算机系统（1）》项目实验3&4 的完整 Web 应用实践作品。</p>
      </section>
      <div className="form-card">
        <h2>👤 作者信息</h2>
        <div className="post-meta" style={{ fontSize: 15, marginTop: 12 }}>
          <p><strong>姓名：</strong>贺宇轩</p>
          <p><strong>学号：</strong>2024214368</p>
          <p><strong>GitHub：</strong>HEandXuan224</p>
        </div>
        <h2 style={{ marginTop: 28 }}>🛠️ 技术栈</h2>
        <ul style={{ margin: '12px 0 0 24px' }}>
          <li>前端：React 18 + Next.js 14 App Router</li>
          <li>后端：Next.js API Routes（Serverless Functions）</li>
          <li>数据存储：JSON 文件持久化</li>
          <li> Markdown 渲染：marked</li>
          <li>部署：Vercel（公网可访问）</li>
        </ul>
        <h2 style={{ marginTop: 28 }}>✨ 核心功能</h2>
        <ul style={{ margin: '12px 0 0 24px' }}>
          <li>文章浏览：查看文章列表与详情，自动统计浏览量</li>
          <li>文章发布：通过表单发布新文章，支持 Markdown</li>
          <li>评论互动：对任意文章发表评论</li>
        </ul>
      </div>
    </>
  );
}
