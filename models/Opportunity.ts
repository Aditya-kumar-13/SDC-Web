/**
 * Opportunity Model - Job postings, team recruitment, hackathons
 */

import mongoose, { Schema, models, Model, Document } from 'mongoose';

export interface IApplicant {
  user: mongoose.Types.ObjectId;
  message: string;
  appliedAt: Date;
  status: 'Pending' | 'Accepted' | 'Rejected';
}

export interface IOpportunity extends Document {
  title: string;
  description: string;
  postedBy: mongoose.Types.ObjectId;
  category: 'Teammates' | 'Hiring' | 'Hackathon';
  requiredSkills: string[];
  techStack: string[];
  location?: string;
  isRemote: boolean;
  applicants: IApplicant[];
  status: 'Open' | 'Closed';
  createdAt: Date;
  updatedAt: Date;
}

const OpportunitySchema = new Schema<IOpportunity>(
  {
    title: {
      type: String,
      required: [true, 'Opportunity title is required'],
      trim: true,
      maxlength: 150,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      maxlength: 2000,
    },
    postedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    category: {
      type: String,
      enum: ['Teammates', 'Hiring', 'Hackathon'],
      required: true,
    },
    requiredSkills: {
      type: [String],
      default: [],
    },
    techStack: {
      type: [String],
      default: [],
    },
    location: {
      type: String,
    },
    isRemote: {
      type: Boolean,
      default: false,
    },
    applicants: [
      {
        user: {
          type: Schema.Types.ObjectId,
          ref: 'User',
          required: true,
        },
        message: {
          type: String,
          maxlength: 500,
        },
        appliedAt: {
          type: Date,
          default: Date.now,
        },
        status: {
          type: String,
          enum: ['Pending', 'Accepted', 'Rejected'],
          default: 'Pending',
        },
      },
    ],
    status: {
      type: String,
      enum: ['Open', 'Closed'],
      default: 'Open',
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
OpportunitySchema.index({ postedBy: 1 });
OpportunitySchema.index({ category: 1 });
OpportunitySchema.index({ techStack: 1 });
OpportunitySchema.index({ status: 1 });
OpportunitySchema.index({ createdAt: -1 });

const Opportunity: Model<IOpportunity> =
  models.Opportunity || mongoose.model<IOpportunity>('Opportunity', OpportunitySchema);

export default Opportunity;
