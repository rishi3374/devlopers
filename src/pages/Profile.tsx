import React from 'react';
import { useParams } from 'react-router-dom';
import { Calendar, MapPin, Link as LinkIcon, Github, Linkedin, Globe, Users, Heart, MessageCircle } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { usePostsStore } from '../store/postsStore';
import { PostCard } from '../components/Post/PostCard';
import { Post, User } from '../types';

// Mock user data
const mockUser: User = {
  _id: '1',
  username: 'johndoe',
  email: 'john@example.com',
  fullName: 'John Doe',
  bio: 'Full-stack developer with 5+ years of experience. Passionate about React, Node.js, and building scalable applications. Always learning new technologies and sharing knowledge with the community.',
  skills: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'AWS', 'Docker', 'GraphQL'],
  githubUrl: 'https://github.com/johndoe',
  linkedinUrl: 'https://linkedin.com/in/johndoe',
  portfolioUrl: 'https://johndoe.dev',
  followers: ['2', '3', '8', '12', '15'],
  following: ['2', '5', '9', '14'],
  createdAt: '2023-06-15',
};

// Mock user posts
const mockUserPosts: Post[] = [
  {
    _id: '1',
    author: mockUser,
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
];

export const Profile: React.FC = () => {
  const { username } = useParams<{ username: string }>();
  const { user: currentUser } = useAuthStore();
  const { getPostsByUser } = usePostsStore();
  const [activeTab, setActiveTab] = React.useState<'posts' | 'about'>('posts');
  const [isFollowing, setIsFollowing] = React.useState(false);

  const isOwnProfile = currentUser?.username === username;
  // Use current user data if it's their own profile, otherwise use mock data
  const profileUser = isOwnProfile ? currentUser : mockUser;
  // Get user's actual posts
  const userPosts = getPostsByUser(profileUser?._id || '');

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      {/* Profile Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
          {/* Avatar */}
          <img
            src={profileUser?.avatar || `https://ui-avatars.com/api/?name=${profileUser?.fullName}&background=3b82f6&color=fff&size=128`}
            alt={profileUser?.fullName}
            className="h-24 w-24 rounded-full"
          />

          {/* User Info */}
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{profileUser?.fullName}</h1>
                <p className="text-gray-600">@{profileUser?.username}</p>
              </div>
              
              {!isOwnProfile && (
                <button
                  onClick={handleFollow}
                  className={`mt-4 sm:mt-0 px-6 py-2 rounded-lg font-medium transition-colors ${
                    isFollowing
                      ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      : 'bg-primary-600 text-white hover:bg-primary-700'
                  }`}
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </button>
              )}
            </div>

            {/* Bio */}
            {profileUser?.bio && (
              <p className="text-gray-700 mt-3">{profileUser.bio}</p>
            )}

            {/* Stats */}
            <div className="flex items-center space-x-6 mt-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Users className="h-4 w-4" />
                <span>{profileUser?.followers.length} followers</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="h-4 w-4" />
                <span>{profileUser?.following.length} following</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>Joined {new Date(profileUser?.createdAt || '').toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4 mt-4">
              {profileUser?.githubUrl && (
                <a
                  href={profileUser.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <Github className="h-5 w-5" />
                </a>
              )}
              {profileUser?.linkedinUrl && (
                <a
                  href={profileUser.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              )}
              {profileUser?.portfolioUrl && (
                <a
                  href={profileUser.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <Globe className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('posts')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'posts'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Posts ({userPosts.length})
            </button>
            <button
              onClick={() => setActiveTab('about')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'about'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              About
            </button>
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'posts' && (
        <div className="space-y-6">
          {userPosts.length > 0 ? (
            userPosts.map((post) => (
              <PostCard key={post._id} post={post} currentUserId={currentUser?._id || '1'} />
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No posts yet. Start sharing your thoughts!</p>
            </div>
          )}
          
          {mockUserPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No posts yet.</p>
              {isOwnProfile && (
                <p className="text-gray-400 mt-2">Share your first post to get started!</p>
              )}
            </div>
          )}
        </div>
      )}

      {activeTab === 'about' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">About</h2>
          
          {/* Skills */}
          <div className="mb-6">
            <h3 className="text-lg font-medium text-gray-900 mb-3">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {profileUser?.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-primary-50 text-primary-700 text-sm rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Bio */}
          {profileUser?.bio && (
            <div className="mb-6">
              <h3 className="text-lg font-medium text-gray-900 mb-3">Bio</h3>
              <p className="text-gray-700 leading-relaxed">{profileUser.bio}</p>
            </div>
          )}

          {/* Links */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-3">Links</h3>
            <div className="space-y-2">
              {profileUser?.githubUrl && (
                <a
                  href={profileUser.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              )}
              {profileUser?.linkedinUrl && (
                <a
                  href={profileUser.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              )}
              {profileUser?.portfolioUrl && (
                <a
                  href={profileUser.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <Globe className="h-4 w-4" />
                  <span>Portfolio</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};