import { NextResponse } from 'next/server';
import { getAllPosts, createPost } from '@/lib/store';

// GET /api/posts —— 获取文章列表
export async function GET() {
  try {
    const posts = getAllPosts();
    return NextResponse.json({ success: true, data: posts });
  } catch (e) {
    return NextResponse.json({ success: false, error: e.message }, { status: 500 });
  }
}

// POST /api/posts —— 发布新文章
export async function POST(request) {
  try {
    const body = await request.json();
    if (!body.title || !body.content) {
      return NextResponse.json(
        { success: false, error: '标题和内容不能为空' },
        { status: 400 }
      );
    }
    const post = createPost(body);
    return NextResponse.json({ success: true, data: post }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ success: false, error: e.message }, { status: 500 });
  }
}
