import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import Project from '@/models/Project';
import ProjectRequest from '@/models/ProjectRequest';

// Accept or reject a join request
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string; requestId: string }> }
) {
  try {
    const { id, requestId } = await params;
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { action } = await req.json(); // 'accept' or 'reject'

    await connectDB();

    const project = await Project.findById(id);

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    // Only owner can accept/reject
    if (project.owner.toString() !== session.user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const request = await ProjectRequest.findById(requestId);

    if (!request) {
      return NextResponse.json({ error: 'Request not found' }, { status: 404 });
    }

    if (action === 'accept') {
      // Add user to project
      project.members.push({
        user: request.user as any,
        role: 'Member',
        joinedAt: new Date(),
      });
      await project.save();

      request.status = 'Accepted';
      await request.save();

      return NextResponse.json({ message: 'Request accepted' });
    } else if (action === 'reject') {
      request.status = 'Rejected';
      await request.save();

      return NextResponse.json({ message: 'Request rejected' });
    } else {
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
    }
  } catch (error: any) {
    console.error('Error handling project request:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
