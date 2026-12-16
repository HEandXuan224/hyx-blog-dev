import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'HyxBlog · 贺宇轩的个人博客',
  description: '基于 Next.js 的个人博客系统 —— 计算机系统(1) 项目实验3&4',
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>
        <Header />
        <main className="container">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
