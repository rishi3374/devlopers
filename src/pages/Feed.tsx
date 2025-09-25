import React, { useEffect, useState, useMemo } from 'react';
import { PostCard } from '../components/Post/PostCard';
import { Post } from '../types';
import { usePostsStore } from '../store/postsStore';

export const Feed: React.FC = () => {
  // Use posts store instead of mock data
  const { posts, updatePost, populateWithRandomPosts, addRandomPost, clearPosts } = usePostsStore();
  
  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFilters, setSearchFilters] = useState({
    content: true,
    author: true,
    skills: true,
    code: true,
  });

  // Mock current user id and user info
  const currentUserId = '1';
  const currentUser = {
    _id: currentUserId,
    username: 'johndoe',
    email: 'john@example.com',
    fullName: 'John Doe',
    bio: 'Full-stack developer',
    skills: ['React', 'Node.js'],
    followers: [],
    following: [],
    createdAt: '2024-01-01',
  };

  // Initialize with random posts if none exist
  useEffect(() => {
    if (posts.length === 0) {
      const randomCount = Math.floor(Math.random() * 11) + 30; // Random number between 30-40
      populateWithRandomPosts(randomCount);
    }
  }, [posts.length, populateWithRandomPosts]);

  // Filter posts based on search query
  const filteredPosts = useMemo(() => {
    if (!searchQuery.trim()) return posts;

    const query = searchQuery.toLowerCase().trim();
    
    return posts.filter(post => {
      // Search in content
      if (searchFilters.content && post.content.toLowerCase().includes(query)) {
        return true;
      }
      
      // Search in author name and username
      if (searchFilters.author && (
        post.author.fullName.toLowerCase().includes(query) ||
        post.author.username.toLowerCase().includes(query) ||
        post.author.bio?.toLowerCase().includes(query)
      )) {
        return true;
      }
      
      // Search in skills
      if (searchFilters.skills && post.author.skills.some(skill => 
        skill.toLowerCase().includes(query)
      )) {
        return true;
      }
      
      // Search in code snippets
      if (searchFilters.code && post.codeSnippet && (
        post.codeSnippet.code.toLowerCase().includes(query) ||
        post.codeSnippet.language.toLowerCase().includes(query)
      )) {
        return true;
      }
      
      // Search in comments
      if (post.comments.some(comment => 
        comment.content.toLowerCase().includes(query) ||
        comment.author.fullName.toLowerCase().includes(query) ||
        comment.author.username.toLowerCase().includes(query)
      )) {
        return true;
      }
      
      return false;
    });
  }, [posts, searchQuery, searchFilters]);

  // Like handler
  const handleLike = (postId: string) => {
    const post = posts.find(p => p._id === postId);
    if (post) {
      const hasLiked = post.likes.includes(currentUserId);
      updatePost(postId, {
        likes: hasLiked
          ? post.likes.filter((id) => id !== currentUserId)
          : [...post.likes, currentUserId],
      });
    }
  };

  // Comment handler
  const handleComment = (postId: string, comment: string) => {
    const post = posts.find(p => p._id === postId);
    if (post) {
      const newComment = {
        _id: Math.random().toString(36).substr(2, 9),
        author: currentUser,
        content: comment,
        createdAt: new Date().toISOString(),
      };
      updatePost(postId, {
        comments: [...post.comments, newComment],
      });
    }
  };

  // Generate more random posts
  const handleGenerateMore = () => {
    populateWithRandomPosts(10);
  };

  // Add a single random post
  const handleAddRandomPost = () => {
    addRandomPost();
  };

  // Clear all posts
  const handleClearPosts = () => {
    clearPosts();
  };

  // Clear search
  const handleClearSearch = () => {
    setSearchQuery('');
  };

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-primary-800 dark:text-white mb-2">Your Feed</h1>
        <p className="text-secondary-600 dark:text-secondary-300">Stay updated with the latest from developers you follow</p>
        
        {/* Search Section */}
        <div className="mt-6 mb-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search posts, authors, skills, or code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 pl-10 pr-20 border border-secondary-300 dark:border-secondary-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white"
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-secondary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            {searchQuery && (
              <button
                onClick={handleClearSearch}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-secondary-400 hover:text-secondary-600"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
          
          {/* Search Filters */}
          <div className="mt-3 flex flex-wrap gap-3">
            <label className="flex items-center space-x-2 text-sm text-secondary-700 dark:text-secondary-300">
              <input
                type="checkbox"
                checked={searchFilters.content}
                onChange={(e) => setSearchFilters(prev => ({ ...prev, content: e.target.checked }))}
                className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
              />
              <span>Content</span>
            </label>
            <label className="flex items-center space-x-2 text-sm text-secondary-700 dark:text-secondary-300">
              <input
                type="checkbox"
                checked={searchFilters.author}
                onChange={(e) => setSearchFilters(prev => ({ ...prev, author: e.target.checked }))}
                className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
              />
              <span>Author</span>
            </label>
            <label className="flex items-center space-x-2 text-sm text-secondary-700 dark:text-secondary-300">
              <input
                type="checkbox"
                checked={searchFilters.skills}
                onChange={(e) => setSearchFilters(prev => ({ ...prev, skills: e.target.checked }))}
                className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
              />
              <span>Skills</span>
            </label>
            <label className="flex items-center space-x-2 text-sm text-secondary-700 dark:text-secondary-300">
              <input
                type="checkbox"
                checked={searchFilters.code}
                onChange={(e) => setSearchFilters(prev => ({ ...prev, code: e.target.checked }))}
                className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
              />
              <span>Code</span>
            </label>
          </div>
          
          {/* Search Results Info */}
          {searchQuery && (
            <div className="mt-2 text-sm text-secondary-600 dark:text-secondary-400">
              Found {filteredPosts.length} post{filteredPosts.length !== 1 ? 's' : ''} matching "{searchQuery}"
            </div>
          )}
        </div>
        
        <div className="mt-4 text-sm text-secondary-500 dark:text-secondary-400">
          {filteredPosts.length} posts from your network
        </div>
        
        {/* Action buttons */}
        <div className="mt-6 flex gap-3 flex-wrap">
          <button
            onClick={handleAddRandomPost}
            className="px-4 py-2 bg-accent-600 text-white rounded-lg hover:bg-accent-700 transition-colors shadow-sm"
          >
            Add Random Post
          </button>
          <button
            onClick={handleGenerateMore}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors shadow-sm"
          >
            Generate More Posts
          </button>
          <button
            onClick={handleClearPosts}
            className="px-4 py-2 bg-neutral-600 text-white rounded-lg hover:bg-neutral-700 transition-colors shadow-sm"
          >
            Clear All Posts
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {filteredPosts.map((post) => (
          <PostCard
            key={post._id}
            post={post}
            onLike={handleLike}
            onComment={handleComment}
            currentUserId={currentUserId}
          />
        ))}
      </div>

      {filteredPosts.length === 0 && searchQuery && (
        <div className="text-center py-12">
          <p className="text-secondary-500 dark:text-secondary-400 text-lg">No posts found matching "{searchQuery}"</p>
          <p className="text-secondary-400 dark:text-secondary-500 text-sm mt-2">Try adjusting your search terms or filters</p>
        </div>
      )}

      {filteredPosts.length === 0 && !searchQuery && (
        <div className="text-center py-12">
          <p className="text-secondary-500 dark:text-secondary-400 text-lg">No posts yet. Click "Generate More Posts" to get started!</p>
        </div>
      )}
    </div>
  );
};