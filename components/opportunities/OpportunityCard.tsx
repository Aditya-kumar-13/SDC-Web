'use client';

import Link from 'next/link';
import { formatRelativeTime } from '@/lib/utils';

export default function OpportunityCard({ opportunity }: { opportunity: any }) {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Teammates': return 'bg-purple-100 text-purple-700';
      case 'Hiring': return 'bg-green-100 text-green-700';
      case 'Hackathon': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 hover:shadow-md transition-all hover:border-blue-200 dark:hover:border-blue-500">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className={`px-2 py-1 text-xs font-semibold rounded ${getCategoryColor(opportunity.category)}`}>
              {opportunity.category}
            </span>
            {opportunity.isRemote && (
              <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded">
                Remote
              </span>
            )}
          </div>
          <h3 className="text-xl font-bold text-gray-900">{opportunity.title}</h3>
        </div>
      </div>

      <p className="text-gray-600 mb-4 line-clamp-3">{opportunity.description}</p>

      {/* Skills Required */}
      {opportunity.requiredSkills && opportunity.requiredSkills.length > 0 && (
        <div className="mb-4">
          <p className="text-sm font-medium text-gray-700 mb-2">Required Skills:</p>
          <div className="flex flex-wrap gap-2">
            {opportunity.requiredSkills.slice(0, 5).map((skill: string, idx: number) => (
              <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                {skill}
              </span>
            ))}
            {opportunity.requiredSkills.length > 5 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                +{opportunity.requiredSkills.length - 5} more
              </span>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
            {opportunity.postedBy?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">{opportunity.postedBy?.name}</p>
            <p className="text-xs text-gray-500">{formatRelativeTime(opportunity.createdAt)}</p>
          </div>
        </div>
        <Link
          href={`/opportunities/${opportunity._id}`}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-semibold"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
