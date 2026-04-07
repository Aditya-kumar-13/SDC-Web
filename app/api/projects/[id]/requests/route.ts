import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import Project from '@/models/Project';
import ProjectRequest from '@/models/ProjectRequest';

// Get all join requests for a project
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const project = await Project.findById(id);

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    // Only owner can view requests
    if (project.owner.toString() !== session.user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const requests = await ProjectRequest.find({ project: id, status: 'Pending' })
      .populate('user', 'name username image skills techStack')
      .sort({ createdAt: -1 });

    return NextResponse.json({ requests });
  } catch (error: any) {
    console.error('Error fetching project requests:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
