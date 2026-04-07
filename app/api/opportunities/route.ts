import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import Opportunity from '@/models/Opportunity';

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const isRemote = searchParams.get('isRemote');
    const techStack = searchParams.get('techStack');
    const search = searchParams.get('search');

    let query: any = { status: 'Open' };

    if (category) query.category = category;
    if (isRemote) query.isRemote = isRemote === 'true';
    if (techStack) query.techStack = { $in: techStack.split(',') };
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const opportunities = await Opportunity.find(query)
      .populate('postedBy', 'name username image')
      .sort({ createdAt: -1 })
      .limit(50);

    return NextResponse.json({ opportunities });
  } catch (error: any) {
    console.error('Error fetching opportunities:', error);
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

    if (!data.title || !data.description || !data.category) {
      return NextResponse.json(
        { error: 'Title, description, and category are required' },
        { status: 400 }
      );
    }

    await connectDB();

    const opportunity = await Opportunity.create({
      ...data,
      postedBy: session.user.id,
    });

    const populatedOpportunity = await Opportunity.findById(opportunity._id)
      .populate('postedBy', 'name username image');

    return NextResponse.json({ opportunity: populatedOpportunity }, { status: 201 });
  } catch (error: any) {
    console.error('Error creating opportunity:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
