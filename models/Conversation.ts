/**
 * Conversation Model - Direct and group messaging
 */

import mongoose, { Schema, models, Model, Document } from 'mongoose';

export interface ILastMessage {
  content: string;
  sender: mongoose.Types.ObjectId;
  timestamp: Date;
}

export interface IConversation extends Document {
  participants: mongoose.Types.ObjectId[];
  isGroupChat: boolean;
  groupName?: string;
  groupAvatar?: string;
  relatedProject?: mongoose.Types.ObjectId;
  lastMessage?: ILastMessage;
  createdAt: Date;
  updatedAt: Date;
}

const ConversationSchema = new Schema<IConversation>(
  {
    participants: [
      {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
      },
    ],
    isGroupChat: {
      type: Boolean,
      default: false,
    },
    groupName: {
      type: String,
    },
    groupAvatar: {
      type: String,
    },
    relatedProject: {
      type: Schema.Types.ObjectId,
      ref: 'Project',
    },
    lastMessage: {
      content: {
        type: String,
      },
      sender: {
        type: Schema.Types.ObjectId,
        ref: 'User',
      },
      timestamp: {
        type: Date,
      },
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
ConversationSchema.index({ participants: 1 });
ConversationSchema.index({ 'lastMessage.timestamp': -1 });
ConversationSchema.index({ relatedProject: 1 });

const Conversation: Model<IConversation> =
  models.Conversation || mongoose.model<IConversation>('Conversation', ConversationSchema);

export default Conversation;
