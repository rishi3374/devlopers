import React, { useState, useEffect } from 'react';
import { Newspaper, Clock, Eye, Heart, Share2, Search, Filter, Wifi, WifiOff, X } from 'lucide-react';

interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  author: string;
  publishedAt: Date;
  category: string;
  image: string;
  views: number;
  likes: number;
  shares: number;
  isBreaking: boolean;
  isLive: boolean;
}

const mockNews: NewsArticle[] = [
  {
    id: '1',
    title: 'Revolutionary AI Breakthrough in Medical Diagnosis',
    summary: 'New AI system achieves 99.7% accuracy in detecting early-stage cancer',
    content: 'A groundbreaking AI system has been developed that can detect early-stage cancer with unprecedented accuracy...',
    author: 'Dr. Sarah Chen',
    publishedAt: new Date(Date.now() - 30 * 60 * 1000),
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=200&fit=crop',
    views: 15420,
    likes: 892,
    shares: 234,
    isBreaking: true,
    isLive: true
  },
  {
    id: '2',
    title: 'Global Tech Summit 2024: Key Announcements',
    summary: 'Major tech companies unveil new products and partnerships',
    content: 'The annual Global Tech Summit concluded with several major announcements from leading technology companies...',
    author: 'Tech Reporter',
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    category: 'Business',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=200&fit=crop',
    views: 8930,
    likes: 567,
    shares: 145,
    isBreaking: false,
    isLive: false
  },
  {
    id: '3',
    title: 'Climate Change: New Renewable Energy Milestone',
    summary: 'Solar and wind power now account for 50% of global electricity generation',
    content: 'A major milestone has been reached in the global transition to renewable energy sources...',
    author: 'Environmental Correspondent',
    publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    category: 'Environment',
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=400&h=200&fit=crop',
    views: 12350,
    likes: 734,
    shares: 189,
    isBreaking: false,
    isLive: false
  }
];

const categories = ['All', 'Technology', 'Business', 'Environment', 'Health', 'Science', 'Politics', 'Sports'];

export const News: React.FC = () => {
  const [articles, setArticles] = useState<NewsArticle[]>(mockNews);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isOnline, setIsOnline] = useState(true);
  const [liveStats, setLiveStats] = useState({
    totalViews: 0,
    breakingNews: 0,
    liveUpdates: 0
  });
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  // Random news helpers
  const getRandomInt = (min: number, max: number) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  };

  const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

  const titles = [
    'Breakthrough in Quantum Computing Achieved',
    'Startup Raises Series B to Disrupt FinTech',
    'Researchers Discover Promising Cancer Treatment',
    'Major Security Vulnerability Patched Across Devices',
    'Space Agency Announces New Lunar Mission',
    'AI Model Sets New Benchmark in NLP',
    'Global Markets Rally Amid Tech Gains',
    'Historic Climate Accord Reached by Nations',
    'Athlete Shatters World Record in 100m',
    'Revolutionary Battery Technology Unveiled',
    'Self-Driving Cars Enter New Test Phase',
    'Breakthrough Fusion Experiment Sustains Reaction',
  ];

  const summaries = [
    'Experts call it a milestone that could redefine entire industries.',
    'Analysts say the move could accelerate innovation worldwide.',
    'Early trials show significant efficacy with minimal side effects.',
    'Users are urged to update immediately to ensure protection.',
    'The mission aims to establish sustainable presence beyond Earth.',
    'The model demonstrates unprecedented accuracy in benchmark tests.',
    'Investors remain optimistic despite macroeconomic headwinds.',
    'Leaders commit to aggressive emissions targets for the next decade.',
    'Fans celebrate as records fall in spectacular fashion.',
    'This advancement promises faster charging and longer lifespans.',
    'Engineers highlight safety milestones and regulatory progress.',
    'Physicists report record energy gain and improved stability.'
  ];

  const authors = [
    'Alex Parker',
    'Jamie Rivera',
    'Taylor Brooks',
    'Morgan Lee',
    'Riley Kim',
    'Jordan Singh',
    'Casey Morgan',
    'Drew Alvarez',
    'Priya Shah',
    'Noah Bennett'
  ];

  const imageQueries = ['tech', 'business', 'science', 'health', 'nature', 'city', 'space', 'sports'];

  const generateId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;

  const buildArticle = (): NewsArticle => {
    const category = pick(categories.filter(c => c !== 'All'));
    const hoursAgo = getRandomInt(1, 72);
    return {
      id: generateId(),
      title: pick(titles),
      summary: pick(summaries),
      content: 'Details emerging as the story develops. Stay tuned for more updates as we gather verified information from multiple sources.',
      author: pick(authors),
      publishedAt: new Date(Date.now() - hoursAgo * 60 * 60 * 1000),
      category,
      image: `https://picsum.photos/seed/${encodeURIComponent(pick(imageQueries))}-${getRandomInt(1, 1000000)}/800/400`,
      views: getRandomInt(500, 25000),
      likes: getRandomInt(10, 1500),
      shares: getRandomInt(0, 500),
      isBreaking: Math.random() < 0.15,
      isLive: Math.random() < 0.1
    };
  };

  const generateRandomNews = (count: number): NewsArticle[] => {
    const list: NewsArticle[] = [];
    for (let i = 0; i < count; i++) list.push(buildArticle());
    return list.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
  };

  // Generate random news on initial mount
  useEffect(() => {
    const getRandomInt = (min: number, max: number) => {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    };

    const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

    const titles = [
      'Breakthrough in Quantum Computing Achieved',
      'Startup Raises Series B to Disrupt FinTech',
      'Researchers Discover Promising Cancer Treatment',
      'Major Security Vulnerability Patched Across Devices',
      'Space Agency Announces New Lunar Mission',
      'AI Model Sets New Benchmark in NLP',
      'Global Markets Rally Amid Tech Gains',
      'Historic Climate Accord Reached by Nations',
      'Athlete Shatters World Record in 100m',
      'Revolutionary Battery Technology Unveiled'
    ];

    const summaries = [
      'Experts call it a milestone that could redefine entire industries.',
      'Analysts say the move could accelerate innovation worldwide.',
      'Early trials show significant efficacy with minimal side effects.',
      'Users are urged to update immediately to ensure protection.',
      'The mission aims to establish sustainable presence beyond Earth.',
      'The model demonstrates unprecedented accuracy in benchmark tests.',
      'Investors remain optimistic despite macroeconomic headwinds.',
      'Leaders commit to aggressive emissions targets for the next decade.',
      'Fans celebrate as records fall in spectacular fashion.',
      'This advancement promises faster charging and longer lifespans.'
    ];

    const authors = [
      'Alex Parker',
      'Jamie Rivera',
      'Taylor Brooks',
      'Morgan Lee',
      'Riley Kim',
      'Jordan Singh',
      'Casey Morgan',
      'Drew Alvarez'
    ];

    const imageQueries = ['tech', 'business', 'science', 'health', 'nature', 'city', 'space', 'sports'];

    const buildArticle = (idNum: number): NewsArticle => {
      const category = pick(categories.filter(c => c !== 'All'));
      const hoursAgo = getRandomInt(1, 72);
      return {
        id: String(idNum),
        title: pick(titles),
        summary: pick(summaries),
        content: 'Details emerging as the story develops. Stay tuned for more updates as we gather verified information from multiple sources.',
        author: pick(authors),
        publishedAt: new Date(Date.now() - hoursAgo * 60 * 60 * 1000),
        category,
        image: `https://picsum.photos/seed/${encodeURIComponent(pick(imageQueries))}-${idNum}-${getRandomInt(1, 1000000)}/800/400`,
        views: getRandomInt(500, 25000),
        likes: getRandomInt(10, 1500),
        shares: getRandomInt(0, 500),
        isBreaking: Math.random() < 0.15,
        isLive: Math.random() < 0.1
      };
    };

    const generateRandomNews = (): NewsArticle[] => {
      const count = getRandomInt(6, 12);
      const list: NewsArticle[] = [];
      for (let i = 1; i <= count; i++) list.push(buildArticle(i));
      // sort newest first
      return list.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
    };

    setArticles(generateRandomNews());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Real-time updates simulation
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate live stats updates
      setLiveStats(prev => ({
        totalViews: prev.totalViews + Math.floor(Math.random() * 10),
        breakingNews: Math.floor(Math.random() * 3),
        liveUpdates: Math.floor(Math.random() * 5)
      }));

      // Simulate article updates
      setArticles(prev => prev.map(article => {
        if (Math.random() < 0.15) { // 15% chance to update
          return {
            ...article,
            views: article.views + Math.floor(Math.random() * 5),
            likes: article.likes + (Math.random() < 0.1 ? 1 : 0),
            shares: article.shares + (Math.random() < 0.05 ? 1 : 0)
          };
        }
        return article;
      }));
    }, 4000); // Update every 4 seconds

    return () => clearInterval(interval);
  }, []);

  // Online status simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setIsOnline(Math.random() > 0.03); // 97% uptime
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  // Generate random news on initial mount (larger batch)
  useEffect(() => {
    setArticles(generateRandomNews(18));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLoadMore = () => {
    setIsLoadingMore(true);
    // Simulate small delay
    setTimeout(() => {
      const more = generateRandomNews(10);
      setArticles(prev => [...prev, ...more]);
      setIsLoadingMore(false);
    }, 400);
  };

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-4">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <h1 className="text-3xl font-bold text-primary-800 dark:text-white">News</h1>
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
            <p className="text-secondary-600 dark:text-secondary-300">Stay updated with the latest news and developments</p>
          </div>
        </div>

        {/* Live Stats */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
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
            <div className="mt-2 text-xs text-green-600">+{Math.floor(Math.random() * 8)} in last minute</div>
          </div>
          
          <div className="bg-white dark:bg-secondary-800 rounded-lg p-4 border border-secondary-200 dark:border-secondary-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-secondary-600 dark:text-secondary-300">Breaking News</p>
                <p className="text-2xl font-bold text-red-600">
                  {liveStats.breakingNews}
                </p>
              </div>
              <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
              </div>
            </div>
            <div className="mt-2 text-xs text-red-600">Live updates</div>
          </div>
          
          <div className="bg-white dark:bg-secondary-800 rounded-lg p-4 border border-secondary-200 dark:border-secondary-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-secondary-600 dark:text-secondary-300">Live Updates</p>
                <p className="text-2xl font-bold text-green-600">
                  {liveStats.liveUpdates}
                </p>
              </div>
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
              </div>
            </div>
            <div className="mt-2 text-xs text-green-600">Active now</div>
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
              placeholder="Search news..."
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
      </div>

      {/* News Articles */}
      <div className="space-y-6">
        {filteredArticles.map((article, index) => (
          <article
            key={article.id}
            className="bg-white dark:bg-secondary-800 rounded-lg shadow-lg border border-secondary-200 dark:border-secondary-700 overflow-hidden hover:shadow-xl transition-shadow"
          >
            <div className="md:flex">
              <div className="md:w-1/3">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-48 md:h-full object-cover"
                />
              </div>
              <div className="md:w-2/3 p-6">
                <div className="flex items-center space-x-3 mb-3">
                  {article.isBreaking && (
                    <span className="px-2 py-1 text-xs font-bold bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300 rounded-full animate-pulse">
                      BREAKING
                    </span>
                  )}
                  {article.isLive && (
                    <span className="px-2 py-1 text-xs font-bold bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300 rounded-full">
                      LIVE
                    </span>
                  )}
                  <span className="px-2 py-1 text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900/20 dark:text-primary-300 rounded-full">
                    {article.category}
                  </span>
                </div>
                
                <h2 className="text-xl font-bold text-secondary-900 dark:text-white mb-2 line-clamp-2">
                  {article.title}
                </h2>
                
                <p className="text-secondary-600 dark:text-secondary-300 mb-4 line-clamp-3">
                  {article.summary}
                </p>
                
                <div className="flex items-center justify-between text-sm text-secondary-500 dark:text-secondary-400 mb-4">
                  <div className="flex items-center space-x-4">
                    <span>{article.author}</span>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{formatTimeAgo(article.publishedAt)}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-secondary-500 dark:text-secondary-400">
                    <div className="flex items-center space-x-1">
                      <Eye className="h-4 w-4" />
                      <span>{article.views.toLocaleString()}</span>
                    </div>
                    <button className="flex items-center space-x-1 px-3 py-1 text-secondary-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-colors">
                      <Heart className="h-4 w-4" />
                      <span>{article.likes}</span>
                    </button>
                    <button className="flex items-center space-x-1 px-3 py-1 text-secondary-500 hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-900/10 rounded-lg transition-colors">
                      <Share2 className="h-4 w-4" />
                      <span>{article.shares}</span>
                    </button>
                  </div>
                  
                  <button onClick={() => setSelectedArticle(article)} className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                    Read More
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Load more */}
      <div className="mt-8 flex justify-center">
        <button
          onClick={handleLoadMore}
          disabled={isLoadingMore}
          className={`px-5 py-2.5 rounded-lg border border-secondary-300 dark:border-secondary-600 bg-white dark:bg-secondary-800 text-secondary-900 dark:text-white hover:bg-secondary-50 dark:hover:bg-secondary-700 transition-colors ${isLoadingMore ? 'opacity-60 cursor-not-allowed' : ''}`}
        >
          {isLoadingMore ? 'Loading…' : 'Load more news'}
        </button>
      </div>

      {filteredArticles.length === 0 && (
        <div className="text-center py-12">
          <div className="text-secondary-400 dark:text-secondary-500 mb-4">
            <Newspaper className="h-12 w-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-2">
            No news articles found
          </h3>
          <p className="text-secondary-600 dark:text-secondary-300">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}

      {/* Detail Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSelectedArticle(null)}></div>
          <div className="relative w-full max-w-3xl bg-white dark:bg-secondary-800 rounded-xl shadow-xl border border-secondary-200 dark:border-secondary-700 overflow-hidden">
            <button
              aria-label="Close"
              onClick={() => setSelectedArticle(null)}
              className="absolute right-3 top-3 p-2 text-secondary-500 hover:text-secondary-900 dark:hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <img src={selectedArticle.image} alt={selectedArticle.title} className="w-full h-56 object-cover" />
            <div className="p-6">
              <div className="flex items-center gap-2 mb-3">
                {selectedArticle.isBreaking && (
                  <span className="px-2 py-1 text-xs font-bold bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300 rounded-full">BREAKING</span>
                )}
                {selectedArticle.isLive && (
                  <span className="px-2 py-1 text-xs font-bold bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300 rounded-full">LIVE</span>
                )}
                <span className="px-2 py-1 text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900/20 dark:text-primary-300 rounded-full">{selectedArticle.category}</span>
              </div>
              <h2 className="text-2xl font-bold text-secondary-900 dark:text-white mb-2">{selectedArticle.title}</h2>
              <div className="flex items-center gap-4 text-sm text-secondary-500 dark:text-secondary-400 mb-4">
                <span>{selectedArticle.author}</span>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{selectedArticle.publishedAt.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  <span>{selectedArticle.views.toLocaleString()}</span>
                </div>
              </div>
              <p className="text-secondary-700 dark:text-secondary-200 mb-4">{selectedArticle.summary}</p>
              <p className="text-secondary-700 dark:text-secondary-200 leading-relaxed">
                {selectedArticle.content}
              </p>
              <div className="mt-6 flex items-center gap-3 text-secondary-500 dark:text-secondary-400">
                <div className="flex items-center gap-1">
                  <Heart className="h-4 w-4" />
                  <span>{selectedArticle.likes}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Share2 className="h-4 w-4" />
                  <span>{selectedArticle.shares}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
