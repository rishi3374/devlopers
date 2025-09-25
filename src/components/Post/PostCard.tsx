import React, { useState } from 'react';
import { Heart, MessageCircle, Share, Bookmark, MoreHorizontal } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { Post } from '../../types';
import { CodeBlock } from './CodeBlock';

interface PostCardProps {
  post: Post;
  onLike?: (postId: string) => void;
  onComment?: (postId: string, comment: string) => void;
  currentUserId: string;
}

// Temporarily removed Sandpack-based CodePlayground to unblock dev server

export const PostCard: React.FC<PostCardProps> = ({ post, onLike, onComment, currentUserId }) => {
  const [isLiked, setIsLiked] = useState(post.likes.includes(currentUserId));
  const [showComments, setShowComments] = useState(false);
  const [likeAnim, setLikeAnim] = useState(false);
  const [commentInput, setCommentInput] = useState('');
  const [isPosting, setIsPosting] = useState(false);
  // const [showPlayground, setShowPlayground] = useState(false);

  const handleLike = () => {
    setIsLiked((prev) => !prev);
    setLikeAnim(true);
    onLike?.(post._id);
    setTimeout(() => setLikeAnim(false), 400);
  };

  const handlePostComment = async () => {
    if (!commentInput.trim()) return;
    setIsPosting(true);
    await onComment?.(post._id, commentInput.trim());
    setCommentInput('');
    setIsPosting(false);
  };

  return (
    <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm border border-secondary-200 dark:border-secondary-700 p-6 mb-6 transition-colors">
      {/* Post Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <img
            src={post.author.avatar || `https://ui-avatars.com/api/?name=${post.author.fullName}&background=627d98&color=fff`}
            alt={post.author.fullName}
            className="h-10 w-10 rounded-full"
          />
          <div>
            <h3 className="font-semibold text-secondary-900 dark:text-white">{post.author.fullName}</h3>
            <p className="text-sm text-secondary-500 dark:text-secondary-400">@{post.author.username}</p>
            <p className="text-xs text-secondary-400 dark:text-secondary-500">
              {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
            </p>
          </div>
        </div>
        <button className="p-2 hover:bg-secondary-100 dark:hover:bg-secondary-700 rounded-full transition-colors">
          <MoreHorizontal className="h-5 w-5 text-secondary-500 dark:text-secondary-400" />
        </button>
      </div>

      {/* Post Content */}
      <div className="mb-4">
        <p className="text-secondary-800 dark:text-secondary-200 leading-relaxed whitespace-pre-wrap">{post.content}</p>
      </div>

      {/* Code Snippet */}
      {post.codeSnippet && (
        <div className="mb-4">
          <CodeBlock
            code={post.codeSnippet.code}
            language={post.codeSnippet.language}
          />
        </div>
      )}

      {/* Post Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-secondary-100 dark:border-secondary-700">
        <div className="flex items-center space-x-6">
          <button
            onClick={handleLike}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors relative overflow-hidden ${
              isLiked
                ? 'text-red-600 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30'
                : 'text-secondary-600 dark:text-secondary-400 hover:bg-secondary-100 dark:hover:bg-secondary-700'
            }`}
          >
            <span
              className={`inline-block transition-transform duration-300 ${likeAnim ? 'scale-125' : 'scale-100'}`}
            >
              <Heart className={`h-5 w-5 transition-colors duration-300 ${isLiked ? 'fill-current text-red-600' : ''}`} />
            </span>
            <span className="text-sm font-medium">{post.likes.length + (isLiked && !post.likes.includes(currentUserId) ? 1 : 0) - (!isLiked && post.likes.includes(currentUserId) ? 1 : 0)}</span>
          </button>
          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center space-x-2 px-3 py-2 rounded-lg text-secondary-600 dark:text-secondary-400 hover:bg-secondary-100 dark:hover:bg-secondary-700 transition-colors"
          >
            <MessageCircle className="h-5 w-5" />
            <span className="text-sm font-medium">{post.comments.length}</span>
          </button>
          <button className="flex items-center space-x-2 px-3 py-2 rounded-lg text-secondary-600 dark:text-secondary-400 hover:bg-secondary-100 dark:hover:bg-secondary-700 transition-colors">
            <Share className="h-5 w-5" />
            <span className="text-sm font-medium">Share</span>
          </button>
        </div>
        <div className="flex items-center space-x-2">
          <button className="p-2 text-secondary-600 dark:text-secondary-400 hover:bg-secondary-100 dark:hover:bg-secondary-700 rounded-lg transition-colors">
            <Bookmark className="h-5 w-5" />
          </button>
          <button
            className="p-2 text-secondary-400 dark:text-secondary-500 rounded-lg transition-colors cursor-not-allowed"
            disabled
            title="Code Playground temporarily disabled"
            style={{ marginLeft: 0 }}
          >
            <span role="img" aria-label="Code Playground">🧑‍💻</span>
          </button>
        </div>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="mt-4 pt-4 border-t border-secondary-100 dark:border-secondary-700">
          <div className="space-y-3">
            {post.comments.map((comment) => (
              <div key={comment._id} className="flex space-x-3">
                <img
                  src={comment.author.avatar || `https://ui-avatars.com/api/?name=${comment.author.fullName}&background=627d98&color=fff`}
                  alt={comment.author.fullName}
                  className="h-8 w-8 rounded-full"
                />
                <div className="flex-1">
                  <div className="bg-secondary-50 dark:bg-secondary-700 rounded-lg px-3 py-2">
                    <p className="text-sm font-medium text-secondary-900 dark:text-white">{comment.author.fullName}</p>
                    <p className="text-sm text-secondary-700 dark:text-secondary-300">{comment.content}</p>
                  </div>
                  <p className="text-xs text-secondary-500 dark:text-secondary-400 mt-1">
                    {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex space-x-3">
            <img
              src="https://ui-avatars.com/api/?name=You&background=627d98&color=fff"
              alt="You"
              className="h-8 w-8 rounded-full"
            />
            <div className="flex-1 flex items-center space-x-2">
              <input
                type="text"
                placeholder="Write a comment..."
                className="w-full px-3 py-2 border border-secondary-300 dark:border-secondary-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white"
                value={commentInput}
                onChange={e => setCommentInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') handlePostComment(); }}
                />
              <button
                onClick={handlePostComment}
                disabled={isPosting || !commentInput.trim()}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 shadow-sm"
              >
                {isPosting ? 'Posting...' : 'Post'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};