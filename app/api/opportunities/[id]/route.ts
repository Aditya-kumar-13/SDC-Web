import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Opportunity from '@/models/Opportunity';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await connectDB();

    const opportunity = await Opportunity.findById(id)
      .populate('postedBy', 'name username image bio')
      .populate('applicants.user', 'name username image skills techStack');

    if (!opportunity) {
      return NextResponse.json({ error: 'Opportunity not found' }, { status: 404 });
    }

    return NextResponse.json({ opportunity });
  } catch (error: any) {
    console.error('Error fetching opportunity:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
