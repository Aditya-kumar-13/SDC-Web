'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useSession } from 'next-auth/react';
import DashboardNav from '@/components/dashboard/DashboardNav';
import { formatRelativeTime } from '@/lib/utils';

export default function OpportunityDetailPage() {
  const params = useParams();
  const { data: session } = useSession();
  const [opportunity, setOpportunity] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [showApplicants, setShowApplicants] = useState(false);

  useEffect(() => {
    fetchOpportunity();
  }, [params.id]);

  const fetchOpportunity = async () => {
    try {
      const res = await fetch(`/api/opportunities/${params.id}`);
      if (res.ok) {
        const data = await res.json();
        setOpportunity(data.opportunity);
      }
    } catch (error) {
      console.error('Error fetching opportunity:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async () => {
    setApplying(true);
    try {
      const res = await fetch(`/api/opportunities/${params.id}/apply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: 'I would love to join!' }),
      });

      if (res.ok) {
        fetchOpportunity();
      }
    } catch (error) {
      console.error('Error applying:', error);
    } finally {
      setApplying(false);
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

  if (!opportunity) {
    return (
      <div className="min-h-screen bg-gray-50">
        <DashboardNav />
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <h2 className="text-2xl font-bold text-gray-900">Opportunity not found</h2>
        </div>
      </div>
    );
  }

  const hasApplied = opportunity.applicants?.some((a: any) => a.user === session?.user?.id);
  const isOwner = opportunity.postedBy?._id?.toString() === session?.user?.id;
  const pendingApplicants = opportunity.applicants?.filter((a: any) => a.status === 'Pending') || [];

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardNav />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
          {/* Header */}
          <div className="flex justify-between items-start mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <span className={`px-3 py-1 text-sm font-semibold rounded ${
                  opportunity.category === 'Teammates' ? 'bg-purple-100 text-purple-700' :
                  opportunity.category === 'Hiring' ? 'bg-green-100 text-green-700' :
                  'bg-orange-100 text-orange-700'
                }`}>
                  {opportunity.category}
                </span>
                {opportunity.isRemote && (
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-semibold rounded">
                    Remote
                  </span>
                )}
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{opportunity.title}</h1>
              {opportunity.location && (
                <p className="text-gray-600">📍 {opportunity.location}</p>
              )}
            </div>
            {!hasApplied && opportunity.postedBy?._id !== session?.user?.id && (
              <button
                onClick={handleApply}
                disabled={applying}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold disabled:opacity-50"
              >
                {applying ? 'Applying...' : 'Apply Now'}
              </button>
            )}
            {hasApplied && (
              <span className="px-6 py-2 bg-green-100 text-green-700 rounded-lg font-semibold">
                ✓ Applied
              </span>
            )}
          </div>

          {/* Description */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Description</h2>
            <p className="text-gray-700 whitespace-pre-wrap">{opportunity.description}</p>
          </div>

          {/* Required Skills */}
          {opportunity.requiredSkills && opportunity.requiredSkills.length > 0 && (
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Required Skills</h2>
              <div className="flex flex-wrap gap-2">
                {opportunity.requiredSkills.map((skill: string, idx: number) => (
                  <span key={idx} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack */}
          {opportunity.techStack && opportunity.techStack.length > 0 && (
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Tech Stack</h2>
              <div className="flex flex-wrap gap-2">
                {opportunity.techStack.map((tech: string, idx: number) => (
                  <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Applicants (Owner Only) */}
          {isOwner && opportunity.applicants && opportunity.applicants.length > 0 && (
            <div className="mb-6 pb-6 border-b">
              <button
                onClick={() => setShowApplicants(!showApplicants)}
                className="w-full flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
              >
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white text-left">
                    Applications Received ({opportunity.applicants.length})
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400 text-left">
                    {pendingApplicants.length} pending review
                  </p>
                </div>
                <svg className={`w-5 h-5 transition-transform ${showApplicants ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {showApplicants && (
                <div className="mt-4 space-y-3">
                  {opportunity.applicants.map((applicant: any, idx: number) => (
                    <div key={idx} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                          {applicant.user?.name?.[0]?.toUpperCase() || 'U'}
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900 dark:text-white">{applicant.user?.name || `Applicant #${idx + 1}`}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">@{applicant.user?.username || 'user'}</p>
                          
                          {applicant.message && (
                            <p className="text-sm text-gray-700 dark:text-gray-300 mt-2 p-2 bg-gray-50 dark:bg-gray-700 rounded">
                              {applicant.message}
                            </p>
                          )}
                          
                          {/* Skills */}
                          {applicant.user?.skills && applicant.user.skills.length > 0 && (
                            <div className="mt-2">
                              <div className="flex flex-wrap gap-1">
                                {applicant.user.skills.slice(0, 3).map((skill: string, sidx: number) => (
                                  <span key={sidx} className="px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 text-xs rounded">
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                          
                          <div className="flex items-center gap-2 mt-3">
                            <span className={`text-xs px-2 py-1 rounded ${
                              applicant.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                              applicant.status === 'Accepted' ? 'bg-green-100 text-green-700' :
                              'bg-red-100 text-red-700'
                            }`}>
                              {applicant.status}
                            </span>
                            <span className="text-xs text-gray-500">
                              Applied {new Date(applicant.appliedAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Posted By */}
          <div className="pt-6 border-t">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Posted By</h2>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                {opportunity.postedBy?.name?.[0]?.toUpperCase()}
              </div>
              <div>
                <p className="font-semibold text-gray-900">{opportunity.postedBy?.name}</p>
                <p className="text-sm text-gray-600">Posted {formatRelativeTime(opportunity.createdAt)}</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
