import React, { useState, useEffect } from 'react';
import { Plus, Search, Filter, Heart, MessageCircle, Share2, Bookmark, Edit, Trash2, Eye, Clock, Wifi, WifiOff } from 'lucide-react';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar: string;
  };
  publishedAt: Date;
  readTime: number;
  category: string;
  tags: string[];
  likes: number;
  comments: number;
  views: number;
  isBookmarked: boolean;
  isLiked: boolean;
}

const mockPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Getting Started with React Hooks',
    excerpt: 'Learn the fundamentals of React Hooks and how they can simplify your component logic.',
    content: 'React Hooks are a powerful feature that allows you to use state and other React features in functional components...',
    author: {
      name: 'Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face'
    },
    publishedAt: new Date(2024, 0, 10),
    readTime: 5,
    category: 'React',
    tags: ['react', 'hooks', 'javascript', 'frontend'],
    likes: 42,
    comments: 8,
    views: 156,
    isBookmarked: false,
    isLiked: false
  },
  {
    id: '2',
    title: 'Building Scalable APIs with Node.js',
    excerpt: 'Best practices for creating robust and scalable REST APIs using Node.js and Express.',
    content: 'When building APIs that need to handle thousands of requests, scalability becomes crucial...',
    author: {
      name: 'Mike Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
    },
    publishedAt: new Date(2024, 0, 8),
    readTime: 8,
    category: 'Backend',
    tags: ['nodejs', 'api', 'express', 'backend'],
    likes: 28,
    comments: 12,
    views: 203,
    isBookmarked: true,
    isLiked: true
  },
  {
    id: '3',
    title: 'CSS Grid vs Flexbox: When to Use What',
    excerpt: 'A comprehensive comparison of CSS Grid and Flexbox to help you choose the right layout method.',
    content: 'Both CSS Grid and Flexbox are powerful layout systems, but they serve different purposes...',
    author: {
      name: 'Emily Davis',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
    },
    publishedAt: new Date(2024, 0, 5),
    readTime: 6,
    category: 'CSS',
    tags: ['css', 'grid', 'flexbox', 'layout'],
    likes: 35,
    comments: 15,
    views: 189,
    isBookmarked: false,
    isLiked: false
  }
];

const categories = ['All', 'React', 'Backend', 'CSS', 'JavaScript', 'Python', 'Design', 'DevOps'];

export const Blog: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>(mockPosts);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [isOnline, setIsOnline] = useState(true);
  const [liveStats, setLiveStats] = useState({
    totalViews: 0,
    totalLikes: 0,
    totalComments: 0,
    activeUsers: 0
  });

  // Real-time updates simulation
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate live stats updates
      setLiveStats(prev => ({
        totalViews: prev.totalViews + Math.floor(Math.random() * 5),
        totalLikes: prev.totalLikes + Math.floor(Math.random() * 2),
        totalComments: prev.totalComments + Math.floor(Math.random() * 1),
        activeUsers: Math.floor(Math.random() * 50) + 20
      }));

      // Simulate random post updates
      setPosts(prev => prev.map(post => {
        if (Math.random() < 0.1) { // 10% chance to update a post
          return {
            ...post,
            views: post.views + Math.floor(Math.random() * 3),
            likes: post.likes + (Math.random() < 0.05 ? 1 : 0),
            comments: post.comments + (Math.random() < 0.02 ? 1 : 0)
          };
        }
        return post;
      }));
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, []);

  // Online status simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setIsOnline(Math.random() > 0.05); // 95% uptime
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleLike = (postId: string) => {
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            isLiked: !post.isLiked, 
            likes: post.isLiked ? post.likes - 1 : post.likes + 1 
          }
        : post
    ));
  };

  const handleBookmark = (postId: string) => {
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { ...post, isBookmarked: !post.isBookmarked }
        : post
    ));
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-4">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <h1 className="text-3xl font-bold text-primary-800 dark:text-white">Blog</h1>
              <div className="flex items-center space-x-2">
                {isOnline ? (
                  <div className="flex items-center space-x-1 text-green-600">
                    <Wifi className="h-4 w-4" />
                    <span className="text-sm font-medium">Live</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-1 text-red-600">
                    <WifiOff className="h-4 w-4" />
                    <span className="text-sm font-medium">Offline</span>
                  </div>
                )}
              </div>
            </div>
            <p className="text-secondary-600 dark:text-secondary-300">Share knowledge and learn from the community</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            <Plus className="h-5 w-5" />
            <span>Write Article</span>
          </button>
        </div>

        {/* Live Stats */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-secondary-800 rounded-lg p-4 border border-secondary-200 dark:border-secondary-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-secondary-600 dark:text-secondary-300">Total Views</p>
                <p className="text-2xl font-bold text-secondary-900 dark:text-white">
                  {liveStats.totalViews.toLocaleString()}
                </p>
              </div>
              <Eye className="h-8 w-8 text-blue-500" />
            </div>
            <div className="mt-2 text-xs text-green-600">+{Math.floor(Math.random() * 5)} in last minute</div>
          </div>
          
          <div className="bg-white dark:bg-secondary-800 rounded-lg p-4 border border-secondary-200 dark:border-secondary-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-secondary-600 dark:text-secondary-300">Total Likes</p>
                <p className="text-2xl font-bold text-secondary-900 dark:text-white">
                  {liveStats.totalLikes.toLocaleString()}
                </p>
              </div>
              <Heart className="h-8 w-8 text-red-500" />
            </div>
            <div className="mt-2 text-xs text-green-600">+{Math.floor(Math.random() * 3)} in last minute</div>
          </div>
          
          <div className="bg-white dark:bg-secondary-800 rounded-lg p-4 border border-secondary-200 dark:border-secondary-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-secondary-600 dark:text-secondary-300">Comments</p>
                <p className="text-2xl font-bold text-secondary-900 dark:text-white">
                  {liveStats.totalComments.toLocaleString()}
                </p>
              </div>
              <MessageCircle className="h-8 w-8 text-purple-500" />
            </div>
            <div className="mt-2 text-xs text-green-600">+{Math.floor(Math.random() * 2)} in last minute</div>
          </div>
          
          <div className="bg-white dark:bg-secondary-800 rounded-lg p-4 border border-secondary-200 dark:border-secondary-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-secondary-600 dark:text-secondary-300">Active Users</p>
                <p className="text-2xl font-bold text-secondary-900 dark:text-white">
                  {liveStats.activeUsers}
                </p>
              </div>
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
              </div>
            </div>
            <div className="mt-2 text-xs text-green-600">Online now</div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-secondary-300 dark:border-secondary-600 rounded-lg bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent w-64"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-secondary-500" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-secondary-300 dark:border-secondary-600 rounded-lg bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setView('grid')}
            className={`px-3 py-2 rounded-lg transition-colors ${
              view === 'grid'
                ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300'
                : 'text-secondary-600 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-700'
            }`}
          >
            Grid
          </button>
          <button
            onClick={() => setView('list')}
            className={`px-3 py-2 rounded-lg transition-colors ${
              view === 'list'
                ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/20 dark:text-primary-300'
                : 'text-secondary-600 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-700'
            }`}
          >
            List
          </button>
        </div>
      </div>

      {/* Posts */}
      {view === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map(post => (
            <article
              key={post.id}
              className="bg-white dark:bg-secondary-800 rounded-lg shadow-lg border border-secondary-200 dark:border-secondary-700 overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2 py-1 text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900/20 dark:text-primary-300 rounded-full">
                    {post.category}
                  </span>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleBookmark(post.id)}
                      className={`p-1 rounded transition-colors ${
                        post.isBookmarked
                          ? 'text-primary-600 hover:text-primary-700'
                          : 'text-secondary-400 hover:text-primary-600'
                      }`}
                    >
                      <Bookmark className={`h-4 w-4 ${post.isBookmarked ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>
                
                <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-2 line-clamp-2">
                  {post.title}
                </h2>
                
                <p className="text-secondary-600 dark:text-secondary-300 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="flex flex-wrap gap-1 mb-4">
                  {post.tags.slice(0, 3).map(tag => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs bg-secondary-100 dark:bg-secondary-700 text-secondary-600 dark:text-secondary-300 rounded"
                    >
                      #{tag}
                    </span>
                  ))}
                  {post.tags.length > 3 && (
                    <span className="px-2 py-1 text-xs text-secondary-500 dark:text-secondary-400">
                      +{post.tags.length - 3}
                    </span>
                  )}
                </div>
                
                <div className="flex items-center justify-between text-sm text-secondary-500 dark:text-secondary-400 mb-4">
                  <div className="flex items-center space-x-1">
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                      className="w-5 h-5 rounded-full"
                    />
                    <span>{post.author.name}</span>
                  </div>
                  <span>{formatDate(post.publishedAt)}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-secondary-500 dark:text-secondary-400">
                    <div className="flex items-center space-x-1">
                      <Eye className="h-4 w-4" />
                      <span>{post.views}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{post.readTime} min</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleLike(post.id)}
                      className={`flex items-center space-x-1 px-3 py-1 rounded-lg transition-colors ${
                        post.isLiked
                          ? 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400'
                          : 'text-secondary-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10'
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${post.isLiked ? 'fill-current' : ''}`} />
                      <span>{post.likes}</span>
                    </button>
                    <button className="flex items-center space-x-1 px-3 py-1 text-secondary-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/10 rounded-lg transition-colors">
                      <MessageCircle className="h-4 w-4" />
                      <span>{post.comments}</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredPosts.map(post => (
            <article
              key={post.id}
              className="bg-white dark:bg-secondary-800 rounded-lg shadow-lg border border-secondary-200 dark:border-secondary-700 p-6"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="px-2 py-1 text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900/20 dark:text-primary-300 rounded-full">
                      {post.category}
                    </span>
                    <span className="text-sm text-secondary-500 dark:text-secondary-400">
                      {formatDate(post.publishedAt)}
                    </span>
                  </div>
                  
                  <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-2">
                    {post.title}
                  </h2>
                  
                  <p className="text-secondary-600 dark:text-secondary-300 mb-4">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-secondary-500 dark:text-secondary-400">
                      <div className="flex items-center space-x-1">
                        <img
                          src={post.author.avatar}
                          alt={post.author.name}
                          className="w-5 h-5 rounded-full"
                        />
                        <span>{post.author.name}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Eye className="h-4 w-4" />
                        <span>{post.views}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{post.readTime} min read</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleLike(post.id)}
                        className={`flex items-center space-x-1 px-3 py-1 rounded-lg transition-colors ${
                          post.isLiked
                            ? 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400'
                            : 'text-secondary-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10'
                        }`}
                      >
                        <Heart className={`h-4 w-4 ${post.isLiked ? 'fill-current' : ''}`} />
                        <span>{post.likes}</span>
                      </button>
                      <button className="flex items-center space-x-1 px-3 py-1 text-secondary-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/10 rounded-lg transition-colors">
                        <MessageCircle className="h-4 w-4" />
                        <span>{post.comments}</span>
                      </button>
                      <button className="p-2 text-secondary-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/10 rounded-lg transition-colors">
                        <Share2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {filteredPosts.length === 0 && (
        <div className="text-center py-12">
          <div className="text-secondary-400 dark:text-secondary-500 mb-4">
            <Search className="h-12 w-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-2">
            No articles found
          </h3>
          <p className="text-secondary-600 dark:text-secondary-300">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}
    </div>
  );
};
