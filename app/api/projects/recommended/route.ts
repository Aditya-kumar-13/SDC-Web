import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import Project from '@/models/Project';
import User from '@/models/User';
import { calculateSkillMatch } from '@/lib/utils';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    // Get current user's skills
    const currentUser = await User.findById(session.user.id);
    
    if (!currentUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Find projects that are recruiting
    const recruitingProjects = await Project.find({ isRecruiting: true })
      .populate('owner', 'name username image')
      .limit(20);

    // Calculate match scores
    const projectsWithScores = recruitingProjects.map((project) => {
      const matchScore = calculateSkillMatch(
        currentUser.skills.concat(currentUser.techStack),
        project.techStack
      );

      return {
        ...project.toObject(),
        matchScore,
      };
    });

    // Sort by match score
    projectsWithScores.sort((a, b) => b.matchScore - a.matchScore);

    return NextResponse.json({ projects: projectsWithScores.slice(0, 10) });
  } catch (error: any) {
    console.error('Error fetching recommended projects:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
