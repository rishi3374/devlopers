import React, { useState } from 'react';
import { Heart, MessageCircle, Share, Bookmark, MoreHorizontal } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { Post } from '../../types';
import { CodeBlock } from './CodeBlock';
import { Sandpack } from '@codesandbox/sandpack-react';

interface PostCardProps {
  post: Post;
  onLike?: (postId: string) => void;
  onComment?: (postId: string, comment: string) => void;
  currentUserId: string;
}

const CodePlayground: React.FC<{ open: boolean; onClose: () => void; }> = ({ open, onClose }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl w-full relative">
        <button onClick={onClose} className="absolute top-2 right-2 text-gray-500 hover:text-gray-700">✕</button>
        <h2 className="text-lg font-bold mb-4">Code Playground</h2>
        <Sandpack
          template="react"
          options={{ showLineNumbers: true, showTabs: true, wrapContent: true, editorHeight: 350 }}
        />
      </div>
    </div>
  );
};

export const PostCard: React.FC<PostCardProps> = ({ post, onLike, onComment, currentUserId }) => {
  const [isLiked, setIsLiked] = useState(post.likes.includes(currentUserId));
  const [showComments, setShowComments] = useState(false);
  const [likeAnim, setLikeAnim] = useState(false);
  const [commentInput, setCommentInput] = useState('');
  const [isPosting, setIsPosting] = useState(false);
  const [showPlayground, setShowPlayground] = useState(false);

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
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      {/* Post Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <img
            src={post.author.avatar || `https://ui-avatars.com/api/?name=${post.author.fullName}&background=3b82f6&color=fff`}
            alt={post.author.fullName}
            className="h-10 w-10 rounded-full"
          />
          <div>
            <h3 className="font-semibold text-gray-900">{post.author.fullName}</h3>
            <p className="text-sm text-gray-500">@{post.author.username}</p>
            <p className="text-xs text-gray-400">
              {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
            </p>
          </div>
        </div>
        <button className="p-2 hover:bg-gray-100 rounded-full">
          <MoreHorizontal className="h-5 w-5 text-gray-500" />
        </button>
      </div>

      {/* Post Content */}
      <div className="mb-4">
        <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">{post.content}</p>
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
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex items-center space-x-6">
          <button
            onClick={handleLike}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors relative overflow-hidden ${
              isLiked
                ? 'text-red-600 bg-red-50 hover:bg-red-100'
                : 'text-gray-600 hover:bg-gray-100'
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
            className="flex items-center space-x-2 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <MessageCircle className="h-5 w-5" />
            <span className="text-sm font-medium">{post.comments.length}</span>
          </button>
          <button className="flex items-center space-x-2 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
            <Share className="h-5 w-5" />
            <span className="text-sm font-medium">Share</span>
          </button>
        </div>
        <div className="flex items-center space-x-2">
          <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
            <Bookmark className="h-5 w-5" />
          </button>
          <button
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            onClick={() => setShowPlayground(true)}
            style={{ marginLeft: 0 }}
          >
            <span role="img" aria-label="Code Playground">🧑‍💻</span>
          </button>
          <CodePlayground open={showPlayground} onClose={() => setShowPlayground(false)} />
        </div>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="space-y-3">
            {post.comments.map((comment) => (
              <div key={comment._id} className="flex space-x-3">
                <img
                  src={comment.author.avatar || `https://ui-avatars.com/api/?name=${comment.author.fullName}&background=3b82f6&color=fff`}
                  alt={comment.author.fullName}
                  className="h-8 w-8 rounded-full"
                />
                <div className="flex-1">
                  <div className="bg-gray-50 rounded-lg px-3 py-2">
                    <p className="text-sm font-medium text-gray-900">{comment.author.fullName}</p>
                    <p className="text-sm text-gray-700">{comment.content}</p>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex space-x-3">
            <img
              src="https://ui-avatars.com/api/?name=You&background=3b82f6&color=fff"
              alt="You"
              className="h-8 w-8 rounded-full"
            />
            <div className="flex-1 flex items-center space-x-2">
              <input
                type="text"
                placeholder="Write a comment..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={commentInput}
                onChange={e => setCommentInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') handlePostComment(); }}
                />
              <button
                onClick={handlePostComment}
                disabled={isPosting || !commentInput.trim()}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50"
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