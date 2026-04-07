'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function RecommendedProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await fetch('/api/projects/recommended');
      if (res.ok) {
        const data = await res.json();
        setProjects(data.projects || []);
      }
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Recommended Projects</h2>
      
      {loading ? (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
        </div>
      ) : projects.length === 0 ? (
        <div className="text-center py-8">
          <div className="text-3xl mb-2">🔍</div>
          <p className="text-sm text-gray-600">Complete your profile to get personalized recommendations</p>
          <Link href="/settings" className="mt-2 inline-block text-blue-600 hover:text-blue-700 font-semibold text-sm">
            Update Profile →
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {projects.slice(0, 5).map((project: any) => (
            <Link
              key={project._id}
              href={`/projects/${project._id}`}
              className="block p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all"
            >
              <h3 className="font-semibold text-gray-900 mb-1">{project.title}</h3>
              <p className="text-sm text-gray-600 mb-2 line-clamp-2">{project.description}</p>
              <div className="flex flex-wrap gap-1">
                {project.techStack?.slice(0, 3).map((tech: string, idx: number) => (
                  <span key={idx} className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded">
                    {tech}
                  </span>
                ))}
                {project.techStack?.length > 3 && (
                  <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">
                    +{project.techStack.length - 3}
                  </span>
                )}
              </div>
              {project.matchScore && (
                <p className="text-xs text-green-600 mt-2 font-medium">
                  {project.matchScore}% match with your skills
                </p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
