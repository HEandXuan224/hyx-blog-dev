import { NextResponse } from 'next/server';
import { addComment } from '@/lib/store';

// POST /api/posts/:id/comments —— 发表评论
export async function POST(request, { params }) {
  try {
    const body = await request.json();
    if (!body.content) {
      return NextResponse.json({ success: false, error: '评论内容不能为空' }, { status: 400 });
    }
    const comment = addComment(params.id, body);
    if (!comment) {
      return NextResponse.json({ success: false, error: '文章不存在' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: comment }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ success: false, error: e.message }, { status: 500 });
  }
}
