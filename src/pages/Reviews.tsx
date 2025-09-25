import React, { useState } from 'react';
import { Star, ThumbsUp, ThumbsDown, Filter, Search, MessageCircle } from 'lucide-react';

interface Review {
  id: string;
  title: string;
  content: string;
  rating: number;
  author: {
    name: string;
    avatar: string;
    verified: boolean;
  };
  item: {
    name: string;
    type: 'product' | 'service' | 'course' | 'tool';
    image: string;
  };
  publishedAt: Date;
  helpful: number;
  comments: number;
  verified: boolean;
}

const mockReviews: Review[] = [
  {
    id: '1',
    title: 'Excellent React Course - Highly Recommended!',
    content: 'This course completely changed how I approach React development. The instructor explains complex concepts in simple terms and the projects are practical and engaging.',
    rating: 5,
    author: {
      name: 'Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      verified: true
    },
    item: {
      name: 'Complete React Developer Course',
      type: 'course',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=200&h=120&fit=crop'
    },
    publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    helpful: 23,
    comments: 5,
    verified: true
  },
  {
    id: '2',
    title: 'Great Design Tool with Room for Improvement',
    content: 'The interface is intuitive and the collaboration features are fantastic. However, the export options could be more flexible and the pricing is a bit steep for small teams.',
    rating: 4,
    author: {
      name: 'Mike Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      verified: false
    },
    item: {
      name: 'Figma Pro',
      type: 'tool',
      image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=200&h=120&fit=crop'
    },
    publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    helpful: 18,
    comments: 3,
    verified: false
  },
  {
    id: '3',
    title: 'Outstanding Customer Support',
    content: 'Had an issue with my subscription and their support team resolved it within minutes. The product itself is solid and the documentation is comprehensive.',
    rating: 5,
    author: {
      name: 'Emily Davis',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      verified: true
    },
    item: {
      name: 'Vercel Hosting',
      type: 'service',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=200&h=120&fit=crop'
    },
    publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    helpful: 31,
    comments: 8,
    verified: true
  }
];

export const Reviews: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  const filteredReviews = mockReviews.filter(review => {
    const matchesSearch = review.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         review.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || review.item.type === selectedType;
    return matchesSearch && matchesType;
  });

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 text-primary-800 dark:text-white">Reviews</h1>
        <p className="text-secondary-600 dark:text-secondary-300">Read and share honest reviews</p>
      </div>

      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search reviews..."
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
            <option value="product">Products</option>
            <option value="service">Services</option>
            <option value="course">Courses</option>
            <option value="tool">Tools</option>
          </select>
        </div>
      </div>

      <div className="space-y-6">
        {filteredReviews.map(review => (
          <div key={review.id} className="bg-white dark:bg-secondary-800 rounded-lg shadow-lg border border-secondary-200 dark:border-secondary-700 p-6">
            <div className="flex items-start space-x-4">
              <img
                src={review.item.image}
                alt={review.item.name}
                className="w-20 h-20 rounded-lg object-cover"
              />
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
                    {review.title}
                  </h3>
                  {review.verified && (
                    <span className="px-2 py-1 text-xs bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300 rounded-full">
                      Verified
                    </span>
                  )}
                </div>
                
                <div className="flex items-center space-x-2 mb-2">
                  <div className="flex items-center space-x-1">
                    {renderStars(review.rating)}
                  </div>
                  <span className="text-sm text-secondary-600 dark:text-secondary-300">
                    {review.item.name}
                  </span>
                </div>
                
                <p className="text-secondary-600 dark:text-secondary-300 mb-4">
                  {review.content}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <img
                        src={review.author.avatar}
                        alt={review.author.name}
                        className="w-6 h-6 rounded-full"
                      />
                      <span className="text-sm font-medium text-secondary-900 dark:text-white">
                        {review.author.name}
                      </span>
                      {review.author.verified && (
                        <span className="text-blue-500">✓</span>
                      )}
                    </div>
                    <span className="text-sm text-secondary-500 dark:text-secondary-400">
                      {review.publishedAt.toLocaleDateString()}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <button className="flex items-center space-x-1 px-3 py-1 text-secondary-500 hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-900/10 rounded-lg transition-colors">
                      <ThumbsUp className="h-4 w-4" />
                      <span>{review.helpful}</span>
                    </button>
                    <button className="flex items-center space-x-1 px-3 py-1 text-secondary-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/10 rounded-lg transition-colors">
                      <MessageCircle className="h-4 w-4" />
                      <span>{review.comments}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

