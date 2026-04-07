/**
 * Notification Model - In-app notifications
 */

import mongoose, { Schema, models, Model, Document } from 'mongoose';

export interface INotification extends Document {
  recipient: mongoose.Types.ObjectId;
  type: 'Message' | 'ProjectInvite' | 'NewFollower' | 'LikePost' | 'Comment' | 'OpportunityApplication';
  content: string;
  relatedUser?: mongoose.Types.ObjectId;
  relatedProject?: mongoose.Types.ObjectId;
  relatedOpportunity?: mongoose.Types.ObjectId;
  relatedPost?: mongoose.Types.ObjectId;
  isRead: boolean;
  link?: string;
  createdAt: Date;
}

const NotificationSchema = new Schema<INotification>(
  {
    recipient: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    type: {
      type: String,
      enum: ['Message', 'ProjectInvite', 'NewFollower', 'LikePost', 'Comment', 'OpportunityApplication'],
      required: true,
    },
    content: {
      type: String,
      required: true,
      maxlength: 300,
    },
    relatedUser: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    relatedProject: {
      type: Schema.Types.ObjectId,
      ref: 'Project',
    },
    relatedOpportunity: {
      type: Schema.Types.ObjectId,
      ref: 'Opportunity',
    },
    relatedPost: {
      type: Schema.Types.ObjectId,
      ref: 'FeedPost',
    },
    isRead: {
      type: Boolean,
      default: false,
    },
    link: {
      type: String,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

// Indexes
NotificationSchema.index({ recipient: 1, createdAt: -1 });
NotificationSchema.index({ recipient: 1, isRead: 1 });

const Notification: Model<INotification> =
  models.Notification || mongoose.model<INotification>('Notification', NotificationSchema);

export default Notification;
