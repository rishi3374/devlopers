import React from 'react';
import { PostCard } from '../components/Post/PostCard';
import { Bookmark, Filter } from 'lucide-react';
import { Post } from '../types';

// Mock bookmarked posts data
const mockBookmarkedPosts: Post[] = [
  {
    _id: '1',
    author: {
      _id: '1',
      username: 'johndoe',
      email: 'john@example.com',
      fullName: 'John Doe',
      bio: 'Full-stack developer',
      skills: ['React', 'Node.js'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    content: 'Just built an amazing React component with TypeScript! Here\'s a clean way to handle form validation:',
    codeSnippet: {
      code: `const useFormValidation = (initialState: any, validate: (values: any) => any) => {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
  };
  
  const handleSubmit = (callback: () => void) => (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    
    if (Object.keys(validationErrors).length === 0) {
      callback();
    }
  };
  
  return { values, errors, handleChange, handleSubmit };
};`,
      language: 'typescript',
    },
    likes: ['2', '3', '5', '8'],
    comments: [
      {
        _id: '1',
        author: {
          _id: '2',
          username: 'janedoe',
          email: 'jane@example.com',
          fullName: 'Jane Doe',
          bio: 'Frontend developer',
          skills: ['React'],
          followers: [],
          following: [],
          createdAt: '2024-01-01',
        },
        content: 'This is really clean! I love how you handled the validation logic.',
        createdAt: '2024-01-15T10:30:00Z',
      },
    ],
    createdAt: '2024-01-15T09:00:00Z',
    updatedAt: '2024-01-15T09:00:00Z',
  },
  {
    _id: '3',
    author: {
      _id: '6',
      username: 'emilydavis',
      email: 'emily@example.com',
      fullName: 'Emily Davis',
      bio: 'Data scientist and machine learning engineer',
      skills: ['Python', 'TensorFlow', 'PyTorch'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    content: 'Excited to share my latest machine learning model for image classification! Achieved 94% accuracy on the test dataset. Here\'s the neural network architecture:',
    codeSnippet: {
      code: `import tensorflow as tf
from tensorflow.keras import layers, models

def create_cnn_model(input_shape, num_classes):
    model = models.Sequential([
        layers.Conv2D(32, (3, 3), activation='relu', input_shape=input_shape),
        layers.MaxPooling2D((2, 2)),
        layers.Conv2D(64, (3, 3), activation='relu'),
        layers.MaxPooling2D((2, 2)),
        layers.Conv2D(128, (3, 3), activation='relu'),
        layers.MaxPooling2D((2, 2)),
        layers.Flatten(),
        layers.Dropout(0.5),
        layers.Dense(512, activation='relu'),
        layers.Dense(num_classes, activation='softmax')
    ])
    
    model.compile(
        optimizer='adam',
        loss='categorical_crossentropy',
        metrics=['accuracy']
    )
    
    return model`,
      language: 'python',
    },
    likes: ['2', '7', '13', '20'],
    comments: [],
    createdAt: '2024-01-13T10:15:00Z',
    updatedAt: '2024-01-13T10:15:00Z',
  },
  {
    _id: '8',
    author: {
      _id: '8',
      username: 'mariagonzalez',
      email: 'maria@example.com',
      fullName: 'Maria Gonzalez',
      bio: 'Cybersecurity specialist and ethical hacker',
      skills: ['Cybersecurity', 'Penetration Testing', 'Python'],
      followers: [],
      following: [],
      createdAt: '2024-01-01',
    },
    content: 'Security tip of the day! 🔒 Always validate and sanitize user input. Here\'s a Python function to safely handle user data and prevent injection attacks:',
    codeSnippet: {
      code: `import re
import html
from typing import Optional

def sanitize_user_input(
    user_input: str, 
    max_length: int = 1000,
    allow_html: bool = False
) -> Optional[str]:
    """
    Sanitize user input to prevent XSS and injection attacks
    """
    if not user_input or not isinstance(user_input, str):
        return None
    
    # Remove null bytes and control characters
    sanitized = re.sub(r'[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]', '', user_input)
    
    # Limit length
    if len(sanitized) > max_length:
        sanitized = sanitized[:max_length]
    
    # HTML escape if HTML not allowed
    if not allow_html:
        sanitized = html.escape(sanitized)
    
    # Remove potentially dangerous patterns
    dangerous_patterns = [
        r'javascript:',
        r'vbscript:',
        r'onload=',
        r'onerror=',
        r'<script',
        r'</script>'
    ]
    
    for pattern in dangerous_patterns:
        sanitized = re.sub(pattern, '', sanitized, flags=re.IGNORECASE)
    
    return sanitized.strip()`,
      language: 'python',
    },
    likes: ['1', '5', '10', '12', '19'],
    comments: [],
    createdAt: '2024-01-08T14:30:00Z',
    updatedAt: '2024-01-08T14:30:00Z',
  },
];

export const Bookmarks: React.FC = () => {
  const [filter, setFilter] = React.useState<'all' | 'code' | 'discussions'>('all');

  const filteredPosts = mockBookmarkedPosts.filter(post => {
    if (filter === 'code') {
      return post.codeSnippet;
    }
    if (filter === 'discussions') {
      return !post.codeSnippet;
    }
    return true;
  });

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <div className="mb-8">
        <div className="flex items-center space-x-2 mb-2">
          <Bookmark className="h-6 w-6 text-primary-600" />
          <h1 className="text-2xl font-bold text-gray-900">Your Bookmarks</h1>
        </div>
        <p className="text-gray-600">Posts you've saved for later</p>
        <div className="mt-4 text-sm text-gray-500">
          {filteredPosts.length} bookmarked posts
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="mb-6">
        <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              filter === 'all'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            All ({mockBookmarkedPosts.length})
          </button>
          <button
            onClick={() => setFilter('code')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              filter === 'code'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Code Snippets ({mockBookmarkedPosts.filter(p => p.codeSnippet).length})
          </button>
          <button
            onClick={() => setFilter('discussions')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              filter === 'discussions'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Discussions ({mockBookmarkedPosts.filter(p => !p.codeSnippet).length})
          </button>
        </div>
      </div>

      {/* Bookmarked Posts */}
      <div className="space-y-6">
        {filteredPosts.map((post) => (
          <PostCard key={post._id} post={post} />
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <div className="text-center py-12">
          <Bookmark className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg mb-2">
            {filter === 'all' 
              ? 'No bookmarks yet' 
              : `No ${filter === 'code' ? 'code snippets' : 'discussions'} bookmarked`
            }
          </p>
          <p className="text-gray-400">
            {filter === 'all'
              ? 'Start bookmarking posts to save them for later'
              : 'Try switching to a different filter'
            }
          </p>
        </div>
      )}
    </div>
  );
};