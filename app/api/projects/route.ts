import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import Project from '@/models/Project';

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');
    const isRecruiting = searchParams.get('isRecruiting');
    const techStack = searchParams.get('techStack');
    const search = searchParams.get('search');

    let query: any = {};

    if (status) query.status = status;
    if (isRecruiting) query.isRecruiting = isRecruiting === 'true';
    if (techStack) query.techStack = { $in: techStack.split(',') };
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const projects = await Project.find(query)
      .populate('owner', 'name username image')
      .populate('members.user', 'name username image')
      .sort({ createdAt: -1 })
      .limit(50);

    return NextResponse.json({ projects });
  } catch (error: any) {
    console.error('Error fetching projects:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const data = await req.json();

    if (!data.title || !data.description) {
      return NextResponse.json({ error: 'Title and description are required' }, { status: 400 });
    }

    await connectDB();

    const project = await Project.create({
      ...data,
      owner: session.user.id,
      members: [{
        user: session.user.id,
        role: 'Owner',
        joinedAt: new Date(),
      }],
    });

    const populatedProject = await Project.findById(project._id)
      .populate('owner', 'name username image')
      .populate('members.user', 'name username image');

    return NextResponse.json({ project: populatedProject }, { status: 201 });
  } catch (error: any) {
    console.error('Error creating project:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
