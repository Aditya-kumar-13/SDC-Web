import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import Project from '@/models/Project';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ username: string }> }
) {
  try {
    const { username } = await params;
    await connectDB();

    const user = await User.findOne({ username })
      .select('-password')
      .populate('linkedProjects', 'title description status');

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Get user's projects
    const projects = await Project.find({
      $or: [
        { owner: user._id },
        { 'members.user': user._id }
      ]
    }).limit(10);

    return NextResponse.json({ user, projects });
  } catch (error: any) {
    console.error('Error fetching user profile:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
