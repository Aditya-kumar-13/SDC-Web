import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import Opportunity from '@/models/Opportunity';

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

    const opportunity = await Opportunity.findById(id);

    if (!opportunity) {
      return NextResponse.json({ error: 'Opportunity not found' }, { status: 404 });
    }

    // Check if already applied
    const hasApplied = opportunity.applicants.some(
      (a: any) => a.user.toString() === session.user.id
    );

    if (hasApplied) {
      return NextResponse.json({ error: 'Already applied' }, { status: 400 });
    }

    opportunity.applicants.push({
      user: session.user.id as any,
      message: message || '',
      appliedAt: new Date(),
      status: 'Pending',
    });

    await opportunity.save();

    return NextResponse.json({ message: 'Application submitted successfully' });
  } catch (error: any) {
    console.error('Error applying to opportunity:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
