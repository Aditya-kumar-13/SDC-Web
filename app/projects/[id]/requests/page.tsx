'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import DashboardNav from '@/components/dashboard/DashboardNav';
import Link from 'next/link';

export default function ProjectRequestsPage() {
  const params = useParams();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, [params.id]);

  const fetchRequests = async () => {
    try {
      const res = await fetch(`/api/projects/${params.id}/requests`);
      if (res.ok) {
        const data = await res.json();
        setRequests(data.requests || []);
      }
    } catch (error) {
      console.error('Error fetching requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRequest = async (requestId: string, action: 'accept' | 'reject') => {
    try {
      const res = await fetch(`/api/projects/${params.id}/requests/${requestId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      });

      if (res.ok) {
        fetchRequests();
        alert(`Request ${action}ed successfully!`);
      }
    } catch (error) {
      console.error('Error handling request:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <DashboardNav />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Link href={`/projects/${params.id}`} className="text-blue-600 hover:text-blue-700 font-semibold text-sm">
            ← Back to Project
          </Link>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Join Requests</h1>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          </div>
        ) : requests.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-12 text-center">
            <div className="text-4xl mb-4">📬</div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No pending requests</h3>
            <p className="text-gray-600 dark:text-gray-400">You'll see join requests here when developers apply</p>
          </div>
        ) : (
          <div className="space-y-4">
            {requests.map((request: any) => (
              <div key={request._id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
                <div className="flex items-start gap-4">
                  <Link href={`/profile/${request.user?.username}`}>
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl cursor-pointer hover:opacity-90">
                      {request.user?.name?.[0]?.toUpperCase()}
                    </div>
                  </Link>
                  
                  <div className="flex-1">
                    <Link href={`/profile/${request.user?.username}`}>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white hover:text-blue-600">
                        {request.user?.name}
                      </h3>
                    </Link>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">@{request.user?.username}</p>
                    
                    {request.message && (
                      <div className="mb-3">
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Message:</p>
                        <p className="text-gray-700 dark:text-gray-300 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          "{request.message}"
                        </p>
                      </div>
                    )}

                    {/* Skills */}
                    {request.user?.skills && request.user.skills.length > 0 && (
                      <div className="mb-3">
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Skills:</p>
                        <div className="flex flex-wrap gap-1">
                          {request.user.skills.slice(0, 5).map((skill: string, idx: number) => (
                            <span key={idx} className="px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 text-xs rounded">
                              {skill}
                            </span>
                          ))}
                          {request.user.skills.length > 5 && (
                            <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded">
                              +{request.user.skills.length - 5} more
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Tech Stack */}
                    {request.user?.techStack && request.user.techStack.length > 0 && (
                      <div className="mb-4">
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Tech Stack:</p>
                        <div className="flex flex-wrap gap-1">
                          {request.user.techStack.slice(0, 5).map((tech: string, idx: number) => (
                            <span key={idx} className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-xs rounded">
                              {tech}
                            </span>
                          ))}
                          {request.user.techStack.length > 5 && (
                            <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded">
                              +{request.user.techStack.length - 5} more
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="flex gap-3 mt-4">
                      <button
                        onClick={() => handleRequest(request._id, 'accept')}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
                      >
                        ✓ Accept
                      </button>
                      <button
                        onClick={() => handleRequest(request._id, 'reject')}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold"
                      >
                        ✗ Reject
                      </button>
                      <Link
                        href={`/profile/${request.user?.username}`}
                        className="px-4 py-2 border border-gray-300 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-semibold"
                      >
                        View Profile
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
