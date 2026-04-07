/**
 * FeedPost Model - Social feed posts with comments and likes
 */

import mongoose, { Schema, models, Model, Document } from 'mongoose';

export interface IComment {
  user: mongoose.Types.ObjectId;
  content: string;
  createdAt: Date;
}

export interface IFeedPost extends Document {
  author: mongoose.Types.ObjectId;
  content: string;
  type: 'Post' | 'ProjectUpdate' | 'OpportunityShare';
  relatedProject?: mongoose.Types.ObjectId;
  relatedOpportunity?: mongoose.Types.ObjectId;
  likes: mongoose.Types.ObjectId[];
  comments: IComment[];
  createdAt: Date;
  updatedAt: Date;
}

const FeedPostSchema = new Schema<IFeedPost>(
  {
    author: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    content: {
      type: String,
      required: [true, 'Post content is required'],
      maxlength: 1000,
    },
    type: {
      type: String,
      enum: ['Post', 'ProjectUpdate', 'OpportunityShare'],
      default: 'Post',
    },
    relatedProject: {
      type: Schema.Types.ObjectId,
      ref: 'Project',
    },
    relatedOpportunity: {
      type: Schema.Types.ObjectId,
      ref: 'Opportunity',
    },
    likes: [
      {
        type: Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    comments: [
      {
        user: {
          type: Schema.Types.ObjectId,
          ref: 'User',
          required: true,
        },
        content: {
          type: String,
          required: true,
          maxlength: 500,
        },
        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Indexes
FeedPostSchema.index({ author: 1 });
FeedPostSchema.index({ createdAt: -1 });
FeedPostSchema.index({ type: 1 });

const FeedPost: Model<IFeedPost> = models.FeedPost || mongoose.model<IFeedPost>('FeedPost', FeedPostSchema);

export default FeedPost;
