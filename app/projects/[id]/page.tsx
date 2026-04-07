'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import DashboardNav from '@/components/dashboard/DashboardNav';
import Link from 'next/link';

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { data: session } = useSession();
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [pendingRequests, setPendingRequests] = useState<any[]>([]);

  useEffect(() => {
    fetchProject();
    if (session?.user?.id) {
      fetchPendingRequests();
    }
  }, [params.id, session]);

  const fetchProject = async () => {
    try {
      const res = await fetch(`/api/projects/${params.id}`);
      if (res.ok) {
        const data = await res.json();
        setProject(data.project);
      }
    } catch (error) {
      console.error('Error fetching project:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchPendingRequests = async () => {
    try {
      const res = await fetch(`/api/projects/${params.id}/requests`);
      if (res.ok) {
        const data = await res.json();
        setPendingRequests(data.requests || []);
      }
    } catch (error) {
      // Not owner or no requests - ignore error
    }
  };

  const handleJoinProject = async () => {
    const message = prompt('Why would you like to join this project? (Optional)');
    if (message === null) return; // User cancelled

    try {
      const res = await fetch(`/api/projects/${params.id}/join`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });
      
      if (res.ok) {
        alert('Join request sent! The project owner will review your request.');
        fetchProject();
      } else {
        const data = await res.json();
        alert(data.error || 'Failed to send request');
      }
    } catch (error) {
      console.error('Error sending join request:', error);
      alert('Failed to send request');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <DashboardNav />
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-50">
        <DashboardNav />
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <h2 className="text-2xl font-bold text-gray-900">Project not found</h2>
        </div>
      </div>
    );
  }

  const isOwner = session?.user?.id === project.owner?._id?.toString();
  const isMember = project.members?.some((m: any) => m.user?._id?.toString() === session?.user?.id);

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardNav />
      
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
          {/* Header */}
          <div className="flex justify-between items-start mb-6">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{project.title}</h1>
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 text-sm font-semibold rounded ${
                  project.status === 'Ideation' ? 'bg-yellow-100 text-yellow-700' :
                  project.status === 'InProgress' ? 'bg-blue-100 text-blue-700' :
                  'bg-green-100 text-green-700'
                }`}>
                  {project.status}
                </span>
                {project.isRecruiting && (
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-semibold rounded">
                    🔥 Recruiting
                  </span>
                )}
              </div>
            </div>
            {!isMember && project.isRecruiting && (
              <button
                onClick={handleJoinProject}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                Request to Join
              </button>
            )}
          </div>

          {/* Description */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">About This Project</h2>
            <p className="text-gray-700 whitespace-pre-wrap">{project.description}</p>
          </div>

          {/* Tech Stack */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {project.techStack?.map((tech: string, idx: number) => (
                <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Looking for Roles */}
          {project.isRecruiting && project.lookingForRoles?.length > 0 && (
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Looking For</h2>
              <div className="flex flex-wrap gap-2">
                {project.lookingForRoles.map((role: string, idx: number) => (
                  <span key={idx} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                    {role}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Links */}
          {(project.githubRepo || project.liveUrl) && (
            <div className="mb-6 flex gap-4">
              {project.githubRepo && (
                <a
                  href={project.githubRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                  View Repository
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Live Demo
                </a>
              )}
            </div>
          )}

          {/* Pending Join Requests (Owner Only) */}
          {isOwner && pendingRequests.length > 0 && (
            <div className="mb-6 pb-6 border-b">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Pending Join Requests ({pendingRequests.length})
                </h2>
                <Link
                  href={`/projects/${params.id}/requests`}
                  className="text-blue-600 hover:text-blue-700 font-semibold text-sm"
                >
                  View All →
                </Link>
              </div>
              <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                <p className="text-sm text-yellow-800 dark:text-yellow-200">
                  💡 You have {pendingRequests.length} pending join request{pendingRequests.length > 1 ? 's' : ''}. 
                  <Link href={`/projects/${params.id}/requests`} className="underline ml-1">
                    Review them now
                  </Link>
                </p>
              </div>
            </div>
          )}

          {/* Team Members */}
          <div className="pt-6 border-t">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Team Members ({project.members?.length || 0})</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {project.members?.map((member: any, idx: number) => (
                <div key={idx} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {member.user?.name?.[0]?.toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <Link href={`/profile/${member.user?.username}`} className="font-semibold text-gray-900 hover:text-blue-600">
                      {member.user?.name}
                    </Link>
                    <p className="text-sm text-gray-600">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
