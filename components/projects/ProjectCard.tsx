'use client';

import Link from 'next/link';

export default function ProjectCard({ project }: { project: any }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Ideation': return 'bg-yellow-100 text-yellow-700';
      case 'InProgress': return 'bg-blue-100 text-blue-700';
      case 'Completed': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <Link href={`/projects/${project._id}`}>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 hover:shadow-md transition-all hover:border-blue-200 dark:hover:border-blue-500">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-900 flex-1">{project.title}</h3>
          {project.isRecruiting && (
            <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded">
              Recruiting
            </span>
          )}
        </div>

        <p className="text-gray-600 mb-4 line-clamp-3">{project.description}</p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.techStack?.slice(0, 4).map((tech: string, idx: number) => (
            <span key={idx} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded">
              {tech}
            </span>
          ))}
          {project.techStack?.length > 4 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
              {project.owner?.name?.[0]?.toUpperCase()}
            </div>
            <span className="text-sm text-gray-700">{project.owner?.name}</span>
          </div>
          <span className={`px-2 py-1 text-xs font-semibold rounded ${getStatusColor(project.status)}`}>
            {project.status}
          </span>
        </div>

        {/* Members Count */}
        <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
          <span>{project.members?.length || 1} member{project.members?.length !== 1 ? 's' : ''}</span>
        </div>
      </div>
    </Link>
  );
}
