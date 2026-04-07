import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import FeedPost from '@/models/FeedPost';

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { content } = await req.json();

    if (!content || !content.trim()) {
      return NextResponse.json({ error: 'Comment content is required' }, { status: 400 });
    }

    await connectDB();

    const post = await FeedPost.findById(id);

    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }

    post.comments.push({
      user: session.user.id as any,
      content,
      createdAt: new Date(),
    });

    await post.save();

    const updatedPost = await FeedPost.findById(post._id)
      .populate('author', 'name username image')
      .populate('comments.user', 'name username');

    return NextResponse.json({ post: updatedPost }, { status: 201 });
  } catch (error: any) {
    console.error('Error commenting on post:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
