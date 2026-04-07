'use client';

import Link from 'next/link';

export default function DeveloperCard({ developer }: { developer: any }) {
  return (
    <Link href={`/profile/${developer.username}`}>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 hover:shadow-md transition-all hover:border-blue-200 dark:hover:border-blue-500">
        <div className="flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-2xl mb-4">
            {developer.name?.[0]?.toUpperCase()}
          </div>
          
          <h3 className="text-lg font-bold text-gray-900">{developer.name}</h3>
          <p className="text-sm text-gray-600 mb-4">@{developer.username}</p>

          {developer.bio && (
            <p className="text-sm text-gray-700 mb-4 line-clamp-2">{developer.bio}</p>
          )}

          {/* Skills */}
          {developer.skills && developer.skills.length > 0 && (
            <div className="w-full">
              <div className="flex flex-wrap gap-1 justify-center">
                {developer.skills.slice(0, 3).map((skill: string, idx: number) => (
                  <span key={idx} className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded">
                    {skill}
                  </span>
                ))}
                {developer.skills.length > 3 && (
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                    +{developer.skills.length - 3}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Tech Stack */}
          {developer.techStack && developer.techStack.length > 0 && (
            <div className="w-full mt-2">
              <div className="flex flex-wrap gap-1 justify-center">
                {developer.techStack.slice(0, 3).map((tech: string, idx: number) => (
                  <span key={idx} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                    {tech}
                  </span>
                ))}
                {developer.techStack.length > 3 && (
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                    +{developer.techStack.length - 3}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
