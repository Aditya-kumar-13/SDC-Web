/**
 * ProjectRequest Model - Join requests for projects
 */

import mongoose, { Schema, models, Model, Document } from 'mongoose';

export interface IProjectRequest extends Document {
  project: mongoose.Types.ObjectId;
  user: mongoose.Types.ObjectId;
  message: string;
  status: 'Pending' | 'Accepted' | 'Rejected';
  createdAt: Date;
  updatedAt: Date;
}

const ProjectRequestSchema = new Schema<IProjectRequest>(
  {
    project: {
      type: Schema.Types.ObjectId,
      ref: 'Project',
      required: true,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    message: {
      type: String,
      maxlength: 500,
    },
    status: {
      type: String,
      enum: ['Pending', 'Accepted', 'Rejected'],
      default: 'Pending',
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
ProjectRequestSchema.index({ project: 1, status: 1 });
ProjectRequestSchema.index({ user: 1 });

const ProjectRequest: Model<IProjectRequest> =
  models.ProjectRequest || mongoose.model<IProjectRequest>('ProjectRequest', ProjectRequestSchema);

export default ProjectRequest;
