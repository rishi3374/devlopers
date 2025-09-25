import React, { useState } from 'react';
import { TrendingUp, Eye, Heart, MessageCircle, Share2, Clock, Filter, Search } from 'lucide-react';

interface TrendingItem {
  id: string;
  title: string;
  description: string;
  category: string;
  author: {
    name: string;
    avatar: string;
  };
  publishedAt: Date;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  trendScore: number;
  type: 'post' | 'project' | 'article' | 'video';
}

const mockTrendingItems: TrendingItem[] = [
  {
    id: '1',
    title: 'Revolutionary AI Code Assistant Released',
    description: 'New AI tool that can write, debug, and optimize code in real-time with 95% accuracy',
    category: 'Technology',
    author: {
      name: 'Alex Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
    },
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    views: 15420,
    likes: 892,
    comments: 156,
    shares: 234,
    trendScore: 98.5,
    type: 'article'
  },
  {
    id: '2',
    title: 'Interactive WebGL 3D Portfolio',
    description: 'Stunning 3D portfolio website built with Three.js and WebGL shaders',
    category: 'Design',
    author: {
      name: 'Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face'
    },
    publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    views: 8930,
    likes: 567,
    comments: 89,
    shares: 145,
    trendScore: 87.2,
    type: 'project'
  },
  {
    id: '3',
    title: 'Building Scalable Microservices Architecture',
    description: 'Complete guide to designing and implementing microservices with Docker and Kubernetes',
    category: 'Backend',
    author: {
      name: 'Mike Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
    },
    publishedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    views: 12350,
    likes: 734,
    comments: 123,
    shares: 189,
    trendScore: 92.1,
    type: 'article'
  },
  {
    id: '4',
    title: 'Real-time Chat App with Socket.io',
    description: 'Full-stack chat application with real-time messaging, file sharing, and video calls',
    category: 'Full Stack',
    author: {
      name: 'Emily Davis',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
    },
    publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
    views: 6780,
    likes: 423,
    comments: 67,
    shares: 98,
    trendScore: 76.8,
    type: 'project'
  },
  {
    id: '5',
    title: 'CSS Grid vs Flexbox: The Ultimate Guide',
    description: 'Comprehensive comparison and best practices for modern CSS layout systems',
    category: 'Frontend',
    author: {
      name: 'David Kim',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face'
    },
    publishedAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
    views: 18920,
    likes: 1156,
    comments: 234,
    shares: 345,
    trendScore: 94.7,
    type: 'article'
  },
  {
    id: '6',
    title: 'Machine Learning Model Deployment Pipeline',
    description: 'Automated CI/CD pipeline for deploying ML models to production with monitoring',
    category: 'AI/ML',
    author: {
      name: 'Lisa Wang',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face'
    },
    publishedAt: new Date(Date.now() - 18 * 60 * 60 * 1000),
    views: 9870,
    likes: 612,
    comments: 98,
    shares: 156,
    trendScore: 83.4,
    type: 'project'
  }
];

const categories = ['All', 'Technology', 'Design', 'Backend', 'Frontend', 'Full Stack', 'AI/ML', 'Mobile'];

export const Trending: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'trend' | 'recent' | 'popular'>('trend');
  const [trendingItems, setTrendingItems] = useState<TrendingItem[]>(mockTrendingItems);
  const [isLive, setIsLive] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Real-time trending updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTrendingItems(prev => prev.map(item => {
        // Simulate trend score changes
        const trendChange = (Math.random() - 0.5) * 10; // -5 to +5
        const newTrendScore = Math.max(0, Math.min(100, item.trendScore + trendChange));
        
        // Simulate engagement updates
        const viewsIncrease = Math.floor(Math.random() * 50);
        const likesIncrease = Math.floor(Math.random() * 5);
        const commentsIncrease = Math.floor(Math.random() * 3);
        const sharesIncrease = Math.floor(Math.random() * 2);
        
        return {
          ...item,
          trendScore: newTrendScore,
          views: item.views + viewsIncrease,
          likes: item.likes + likesIncrease,
          comments: item.comments + commentsIncrease,
          shares: item.shares + sharesIncrease
        };
      }));
      
      setLastUpdate(new Date());
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const filteredItems = trendingItems
    .filter(item => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'trend':
          return b.trendScore - a.trendScore;
        case 'recent':
          return b.publishedAt.getTime() - a.publishedAt.getTime();
        case 'popular':
          return b.views - a.views;
        default:
          return 0;
      }
    });

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'article': return '📝';
      case 'project': return '🚀';
      case 'video': return '🎥';
      default: return '📄';
    }
  };

  const getTrendColor = (score: number) => {
    if (score >= 90) return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
    if (score >= 80) return 'text-orange-600 bg-orange-100 dark:bg-orange-900/20 dark:text-orange-400';
    if (score >= 70) return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
    return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-4">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <h1 className="text-3xl font-bold text-primary-800 dark:text-white">Trending</h1>
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1 text-red-600">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">LIVE</span>
                </div>
                <span className="text-xs text-secondary-500 dark:text-secondary-400">
                  Updated {lastUpdate.toLocaleTimeString()}
                </span>
              </div>
            </div>
            <p className="text-secondary-600 dark:text-secondary-300">Discover what's popular in the community</p>
          </div>
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-6 w-6 text-primary-600" />
            <span className="text-sm font-medium text-primary-600">Live Trends</span>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search trending content..."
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
          <span className="text-sm text-secondary-600 dark:text-secondary-300">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'trend' | 'recent' | 'popular')}
            className="px-3 py-2 border border-secondary-300 dark:border-secondary-600 rounded-lg bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white"
          >
            <option value="trend">Trending</option>
            <option value="recent">Recent</option>
            <option value="popular">Popular</option>
          </select>
        </div>
      </div>

      {/* Trending Items */}
      <div className="space-y-6">
        {filteredItems.map((item, index) => (
          <div
            key={item.id}
            className="bg-white dark:bg-secondary-800 rounded-lg shadow-lg border border-secondary-200 dark:border-secondary-700 p-6 hover:shadow-xl transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <span className="text-2xl">{getTypeIcon(item.type)}</span>
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-1 text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900/20 dark:text-primary-300 rounded-full">
                      #{index + 1} Trending
                    </span>
                    <span className="px-2 py-1 text-xs font-medium bg-secondary-100 text-secondary-800 dark:bg-secondary-700 dark:text-secondary-300 rounded-full">
                      {item.category}
                    </span>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTrendColor(item.trendScore)}`}>
                      {item.trendScore}% hot
                    </span>
                  </div>
                </div>
                
                <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-2">
                  {item.title}
                </h2>
                
                <p className="text-secondary-600 dark:text-secondary-300 mb-4">
                  {item.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-secondary-500 dark:text-secondary-400">
                    <div className="flex items-center space-x-1">
                      <img
                        src={item.author.avatar}
                        alt={item.author.name}
                        className="w-5 h-5 rounded-full"
                      />
                      <span>{item.author.name}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{formatTimeAgo(item.publishedAt)}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1 text-secondary-500 dark:text-secondary-400">
                      <Eye className="h-4 w-4" />
                      <span>{item.views.toLocaleString()}</span>
                    </div>
                    <button className="flex items-center space-x-1 px-3 py-1 text-secondary-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-colors">
                      <Heart className="h-4 w-4" />
                      <span>{item.likes}</span>
                    </button>
                    <button className="flex items-center space-x-1 px-3 py-1 text-secondary-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/10 rounded-lg transition-colors">
                      <MessageCircle className="h-4 w-4" />
                      <span>{item.comments}</span>
                    </button>
                    <button className="flex items-center space-x-1 px-3 py-1 text-secondary-500 hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-900/10 rounded-lg transition-colors">
                      <Share2 className="h-4 w-4" />
                      <span>{item.shares}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <div className="text-secondary-400 dark:text-secondary-500 mb-4">
            <TrendingUp className="h-12 w-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-2">
            No trending content found
          </h3>
          <p className="text-secondary-600 dark:text-secondary-300">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}
    </div>
  );
};
