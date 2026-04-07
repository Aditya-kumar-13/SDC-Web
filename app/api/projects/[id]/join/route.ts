import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import Project from '@/models/Project';
import ProjectRequest from '@/models/ProjectRequest';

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

    const { message } = await req.json();

    await connectDB();

    const project = await Project.findById(id);

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    if (!project.isRecruiting) {
      return NextResponse.json({ error: 'Project is not recruiting' }, { status: 400 });
    }

    // Check if already a member
    const isMember = project.members.some((m: any) => m.user.toString() === session.user.id);
    
    if (isMember) {
      return NextResponse.json({ error: 'Already a member' }, { status: 400 });
    }

    // Check if already requested
    const existingRequest = await ProjectRequest.findOne({
      project: id,
      user: session.user.id,
      status: 'Pending',
    });

    if (existingRequest) {
      return NextResponse.json({ error: 'Join request already sent' }, { status: 400 });
    }

    // Create join request
    await ProjectRequest.create({
      project: id,
      user: session.user.id,
      message: message || '',
    });

    return NextResponse.json({ message: 'Join request sent successfully' });
  } catch (error: any) {
    console.error('Error sending join request:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
