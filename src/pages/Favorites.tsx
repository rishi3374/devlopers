import React, { useState } from 'react';
import { Heart, Search, Filter, Bookmark, Share2, Eye, Calendar, Tag } from 'lucide-react';

interface FavoriteItem {
  id: string;
  title: string;
  description: string;
  type: 'article' | 'project' | 'tool' | 'course' | 'video';
  url: string;
  image: string;
  tags: string[];
  addedAt: Date;
  author: {
    name: string;
    avatar: string;
  };
  views: number;
  likes: number;
}

const mockFavorites: FavoriteItem[] = [
  {
    id: '1',
    title: 'Advanced React Patterns',
    description: 'Learn advanced React patterns including render props, higher-order components, and custom hooks',
    type: 'article',
    url: '#',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=200&h=120&fit=crop',
    tags: ['react', 'javascript', 'patterns'],
    addedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    author: {
      name: 'John Doe',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
    },
    views: 15420,
    likes: 892
  },
  {
    id: '2',
    title: 'Interactive Portfolio Website',
    description: 'Beautiful portfolio website with smooth animations and modern design',
    type: 'project',
    url: '#',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=200&h=120&fit=crop',
    tags: ['portfolio', 'design', 'animation'],
    addedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    author: {
      name: 'Sarah Wilson',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face'
    },
    views: 8930,
    likes: 567
  },
  {
    id: '3',
    title: 'VS Code Productivity Extensions',
    description: 'Essential VS Code extensions that will boost your productivity as a developer',
    type: 'tool',
    url: '#',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=200&h=120&fit=crop',
    tags: ['vscode', 'productivity', 'extensions'],
    addedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    author: {
      name: 'Mike Chen',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
    },
    views: 12350,
    likes: 734
  }
];

export const Favorites: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [view, setView] = useState<'grid' | 'list'>('grid');

  const filteredFavorites = mockFavorites.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesType = selectedType === 'all' || item.type === selectedType;
    return matchesSearch && matchesType;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'article': return '📝';
      case 'project': return '🚀';
      case 'tool': return '🛠️';
      case 'course': return '📚';
      case 'video': return '🎥';
      default: return '📄';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'article': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300';
      case 'project': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300';
      case 'tool': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300';
      case 'course': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300';
      case 'video': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300';
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-4">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2 text-primary-800 dark:text-white">Favorites</h1>
            <p className="text-secondary-600 dark:text-secondary-300">Your saved items and bookmarks</p>
          </div>
          <div className="flex items-center space-x-2">
            <Heart className="h-6 w-6 text-red-500" />
            <span className="text-sm font-medium text-red-600">{mockFavorites.length} items</span>
          </div>
        </div>
      </div>

      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search favorites..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-secondary-300 dark:border-secondary-600 rounded-lg bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent w-64"
            />
          </div>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-3 py-2 border border-secondary-300 dark:border-secondary-600 rounded-lg bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white"
          >
            <option value="all">All Types</option>
            <option value="article">Articles</option>
            <option value="project">Projects</option>
            <option value="tool">Tools</option>
            <option value="course">Courses</option>
            <option value="video">Videos</option>
          </select>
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

      {view === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFavorites.map(item => (
            <div key={item.id} className="bg-white dark:bg-secondary-800 rounded-lg shadow-lg border border-secondary-200 dark:border-secondary-700 overflow-hidden hover:shadow-xl transition-shadow">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(item.type)}`}>
                    {getTypeIcon(item.type)} {item.type}
                  </span>
                  <button className="p-1 text-red-500 hover:text-red-600 transition-colors">
                    <Heart className="h-4 w-4 fill-current" />
                  </button>
                </div>
                
                <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-2 line-clamp-2">
                  {item.title}
                </h3>
                
                <p className="text-secondary-600 dark:text-secondary-300 mb-4 line-clamp-3">
                  {item.description}
                </p>
                
                <div className="flex flex-wrap gap-1 mb-4">
                  {item.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 text-xs bg-secondary-100 dark:bg-secondary-700 text-secondary-600 dark:text-secondary-300 rounded">
                      #{tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center justify-between text-sm text-secondary-500 dark:text-secondary-400 mb-4">
                  <div className="flex items-center space-x-1">
                    <img
                      src={item.author.avatar}
                      alt={item.author.name}
                      className="w-5 h-5 rounded-full"
                    />
                    <span>{item.author.name}</span>
                  </div>
                  <span>{item.addedAt.toLocaleDateString()}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-secondary-500 dark:text-secondary-400">
                    <div className="flex items-center space-x-1">
                      <Eye className="h-4 w-4" />
                      <span>{item.views.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Heart className="h-4 w-4" />
                      <span>{item.likes}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button className="p-2 text-secondary-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/10 rounded-lg transition-colors">
                      <Share2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredFavorites.map(item => (
            <div key={item.id} className="bg-white dark:bg-secondary-800 rounded-lg shadow-lg border border-secondary-200 dark:border-secondary-700 p-6">
              <div className="flex items-start space-x-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-24 h-24 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(item.type)}`}>
                      {getTypeIcon(item.type)} {item.type}
                    </span>
                    <span className="text-sm text-secondary-500 dark:text-secondary-400">
                      {item.addedAt.toLocaleDateString()}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  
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
                        <Eye className="h-4 w-4" />
                        <span>{item.views.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Heart className="h-4 w-4" />
                        <span>{item.likes}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-secondary-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/10 rounded-lg transition-colors">
                        <Share2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {filteredFavorites.length === 0 && (
        <div className="text-center py-12">
          <div className="text-secondary-400 dark:text-secondary-500 mb-4">
            <Heart className="h-12 w-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-2">
            No favorites found
          </h3>
          <p className="text-secondary-600 dark:text-secondary-300">
            Start saving items you love by clicking the heart icon
          </p>
        </div>
      )}
    </div>
  );
};

