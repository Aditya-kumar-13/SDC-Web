import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import Conversation from '@/models/Conversation';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { recipientId } = await req.json();

    if (!recipientId) {
      return NextResponse.json({ error: 'Recipient ID is required' }, { status: 400 });
    }

    await connectDB();

    // Check if conversation already exists
    const existingConversation = await Conversation.findOne({
      participants: { $all: [session.user.id, recipientId] },
      isGroupChat: false,
    });

    if (existingConversation) {
      return NextResponse.json({ conversation: existingConversation });
    }

    // Create new conversation
    const conversation = await Conversation.create({
      participants: [session.user.id, recipientId],
      isGroupChat: false,
    });

    const populatedConversation = await Conversation.findById(conversation._id)
      .populate('participants', 'name username image');

    return NextResponse.json({ conversation: populatedConversation }, { status: 201 });
  } catch (error: any) {
    console.error('Error starting conversation:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
