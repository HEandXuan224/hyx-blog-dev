import Link from 'next/link';

export default function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <Link href="/" className="brand">
          📝 HyxBlog<span>贺宇轩的个人博客</span>
        </Link>
        <nav className="nav">
          <Link href="/">首页</Link>
          <Link href="/posts/new">写文章</Link>
          <Link href="/about">关于</Link>
        </nav>
      </div>
    </header>
  );
}
