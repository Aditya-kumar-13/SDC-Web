'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { formatRelativeTime } from '@/lib/utils';
import Link from 'next/link';

export default function FeedPost({ post }: { post: any }) {
  const { data: session } = useSession();
  const [liked, setLiked] = useState(post.likes?.includes(session?.user?.id));
  const [likesCount, setLikesCount] = useState(post.likes?.length || 0);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');

  const handleLike = async () => {
    try {
      const res = await fetch(`/api/feed/${post._id}/like`, {
        method: 'POST',
      });

      if (res.ok) {
        setLiked(!liked);
        setLikesCount(liked ? likesCount - 1 : likesCount + 1);
      }
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    try {
      const res = await fetch(`/api/feed/${post._id}/comment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: commentText }),
      });

      if (res.ok) {
        setCommentText('');
        // Refresh post to show new comment
      }
    } catch (error) {
      console.error('Error commenting:', error);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
      {/* Post Header */}
      <div className="flex items-start gap-3 mb-4">
        <Link href={`/profile/${post.author?.username}`}>
          <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-lg">
            {post.author?.name?.[0]?.toUpperCase()}
          </div>
        </Link>
        <div className="flex-1">
          <Link href={`/profile/${post.author?.username}`} className="font-semibold text-gray-900 hover:text-blue-600">
            {post.author?.name}
          </Link>
          <p className="text-sm text-gray-500">@{post.author?.username} · {formatRelativeTime(post.createdAt)}</p>
        </div>
      </div>

      {/* Post Content */}
      <p className="text-gray-800 mb-4 whitespace-pre-wrap">{post.content}</p>

      {/* Related Project/Opportunity */}
      {post.relatedProject && (
        <Link href={`/projects/${post.relatedProject._id}`} className="block mb-4 p-4 bg-blue-50 border border-blue-100 rounded-lg hover:bg-blue-100 transition-colors">
          <p className="text-sm text-blue-600 font-medium">Related Project</p>
          <p className="font-semibold text-gray-900">{post.relatedProject.title}</p>
        </Link>
      )}

      {/* Actions */}
      <div className="flex items-center gap-6 pt-4 border-t">
        <button
          onClick={handleLike}
          className={`flex items-center gap-2 transition-colors ${
            liked ? 'text-red-600' : 'text-gray-600 hover:text-red-600'
          }`}
        >
          <svg className="w-5 h-5" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <span>{likesCount}</span>
        </button>

        <button
          onClick={() => setShowComments(!showComments)}
          className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          <span>{post.comments?.length || 0}</span>
        </button>

        <button className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="mt-4 pt-4 border-t space-y-4">
          {post.comments?.map((comment: any, idx: number) => (
            <div key={idx} className="flex gap-3">
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-700 font-semibold text-sm flex-shrink-0">
                {comment.user?.name?.[0]?.toUpperCase()}
              </div>
              <div className="flex-1">
                <p className="text-sm">
                  <span className="font-semibold text-gray-900">{comment.user?.name}</span>
                  {' '}
                  <span className="text-gray-800">{comment.content}</span>
                </p>
                <p className="text-xs text-gray-500 mt-1">{formatRelativeTime(comment.createdAt)}</p>
              </div>
            </div>
          ))}

          <form onSubmit={handleComment} className="flex gap-3">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a comment..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              maxLength={500}
            />
            <button
              type="submit"
              disabled={!commentText.trim()}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold text-sm disabled:opacity-50"
            >
              Comment
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
