import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import FeedPost from '@/models/FeedPost';

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const posts = await FeedPost.find()
      .populate('author', 'name username image')
      .populate('relatedProject', 'title description')
      .populate('comments.user', 'name username')
      .sort({ createdAt: -1 })
      .limit(50);

    return NextResponse.json({ posts });
  } catch (error: any) {
    console.error('Error fetching feed:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { content, type, relatedProject, relatedOpportunity } = await req.json();

    if (!content || !content.trim()) {
      return NextResponse.json({ error: 'Content is required' }, { status: 400 });
    }

    await connectDB();

    const post = await FeedPost.create({
      author: session.user.id,
      content,
      type: type || 'Post',
      relatedProject,
      relatedOpportunity,
    });

    const populatedPost = await FeedPost.findById(post._id).populate('author', 'name username image');

    return NextResponse.json({ post: populatedPost }, { status: 201 });
  } catch (error: any) {
    console.error('Error creating post:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
