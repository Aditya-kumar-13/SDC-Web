/**
 * Project Model - Team projects with collaboration features
 */

import mongoose, { Schema, models, Model, Document } from 'mongoose';

export interface IProjectMember {
  user: mongoose.Types.ObjectId;
  role: string;
  joinedAt: Date;
}

export interface IProject extends Document {
  title: string;
  description: string;
  owner: mongoose.Types.ObjectId;
  members: IProjectMember[];
  techStack: string[];
  status: 'Ideation' | 'InProgress' | 'Completed';
  lookingForRoles: string[];
  isRecruiting: boolean;
  githubRepo?: string;
  liveUrl?: string;
  tags: string[];
  likes: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      maxlength: 100,
    },
    description: {
      type: String,
      required: [true, 'Project description is required'],
      maxlength: 2000,
    },
    owner: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    members: [
      {
        user: {
          type: Schema.Types.ObjectId,
          ref: 'User',
          required: true,
        },
        role: {
          type: String,
          required: true,
        },
        joinedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    techStack: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      enum: ['Ideation', 'InProgress', 'Completed'],
      default: 'Ideation',
    },
    lookingForRoles: {
      type: [String],
      default: [],
    },
    isRecruiting: {
      type: Boolean,
      default: false,
    },
    githubRepo: {
      type: String,
    },
    liveUrl: {
      type: String,
    },
    tags: {
      type: [String],
      default: [],
    },
    likes: [
      {
        type: Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Indexes
ProjectSchema.index({ owner: 1 });
ProjectSchema.index({ techStack: 1 });
ProjectSchema.index({ status: 1 });
ProjectSchema.index({ isRecruiting: 1 });
ProjectSchema.index({ createdAt: -1 });

const Project: Model<IProject> = models.Project || mongoose.model<IProject>('Project', ProjectSchema);

export default Project;
