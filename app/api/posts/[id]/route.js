import { NextResponse } from 'next/server';
import { getPostById, incrementViews, deletePost } from '@/lib/store';

// GET /api/posts/:id —— 获取文章详情（同时浏览量+1）
export async function GET(request, { params }) {
  try {
    const post = incrementViews(params.id);
    if (!post) {
      return NextResponse.json({ success: false, error: '文章不存在' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: post });
  } catch (e) {
    return NextResponse.json({ success: false, error: e.message }, { status: 500 });
  }
}

// DELETE /api/posts/:id —— 删除文章
export async function DELETE(request, { params }) {
  try {
    const ok = deletePost(params.id);
    if (!ok) {
      return NextResponse.json({ success: false, error: '文章不存在' }, { status: 404 });
    }
    return NextResponse.json({ success: true, message: '删除成功' });
  } catch (e) {
    return NextResponse.json({ success: false, error: e.message }, { status: 500 });
  }
}
