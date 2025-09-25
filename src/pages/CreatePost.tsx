import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { Code, Image, Send } from 'lucide-react';
import { CodeBlock } from '../components/Post/CodeBlock';
import toast from 'react-hot-toast';
import { useAuthStore } from '../store/authStore';
import { usePostsStore } from '../store/postsStore';
import { Post } from '../types';

interface PostForm {
  content: string;
  code?: string;
  language?: string;
}

const programmingLanguages = [
  'javascript', 'typescript', 'python', 'java', 'cpp', 'csharp', 'php', 'ruby',
  'go', 'rust', 'swift', 'kotlin', 'html', 'css', 'sql', 'bash', 'json', 'yaml'
];

export const CreatePost: React.FC = () => {
  const [showCodeEditor, setShowCodeEditor] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { addPost } = usePostsStore();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<PostForm>();

  const watchedCode = watch('code');
  const watchedLanguage = watch('language');

  const onSubmit = async (data: PostForm) => {
    setIsLoading(true);
    try {
      // Create new post with current user data
      const newPost: Post = {
        _id: Math.random().toString(36).substr(2, 9),
        author: {
          _id: user?._id || '1',
          username: user?.username || 'user',
          email: user?.email || '',
          fullName: user?.fullName || 'User',
          bio: user?.bio || '',
          skills: user?.skills || [],
          followers: user?.followers || [],
          following: user?.following || [],
          createdAt: user?.createdAt || new Date().toISOString(),
        },
        content: data.content,
        codeSnippet: data.code && data.language ? {
          code: data.code,
          language: data.language,
        } : undefined,
        likes: [],
        comments: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      // Add to feed (you would typically save to a database here)
      console.log('Creating post:', newPost);
      addPost(newPost);
      toast.success('Post created successfully!');
      navigate('/feed');
    } catch (error) {
      toast.error('Failed to create post');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Create a Post</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Content */}
          <div>
            <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
              What's on your mind?
            </label>
            <textarea
              {...register('content', {
                required: 'Content is required',
                minLength: {
                  value: 10,
                  message: 'Content must be at least 10 characters',
                },
              })}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
              placeholder="Share your thoughts, ask a question, or start a discussion..."
            />
            {errors.content && (
              <p className="mt-1 text-sm text-red-600">{errors.content.message}</p>
            )}
          </div>

          {/* Code Editor Toggle */}
          <div className="flex items-center space-x-4">
            <button
              type="button"
              onClick={() => setShowCodeEditor(!showCodeEditor)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors ${
                showCodeEditor
                  ? 'bg-primary-50 border-primary-200 text-primary-700'
                  : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Code className="h-4 w-4" />
              <span>Add Code</span>
            </button>
            <button
              type="button"
              className="flex items-center space-x-2 px-4 py-2 rounded-lg border bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100 transition-colors"
            >
              <Image className="h-4 w-4" />
              <span>Add Image</span>
            </button>
          </div>

          {/* Code Editor */}
          {showCodeEditor && (
            <div className="space-y-4">
              <div>
                <label htmlFor="language" className="block text-sm font-medium text-gray-700 mb-2">
                  Programming Language
                </label>
                <select
                  {...register('language')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Select language...</option>
                  {programmingLanguages.map(lang => (
                    <option key={lang} value={lang}>
                      {lang.charAt(0).toUpperCase() + lang.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
              

              <div>
                <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-2">
                  Code Snippet
                </label>
                <textarea
                  {...register('code')}
                  rows={8}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent font-mono text-sm resize-none"
                  placeholder="Paste your code here..."
                />
              </div>

              {/* Code Preview */}
              {watchedCode && watchedLanguage && (
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Preview:</h3>
                  <CodeBlock code={watchedCode} language={watchedLanguage} />
                </div>
              )}
            </div>
          )}

          {/* Submit Button */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => navigate('/feed')}
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex items-center space-x-2 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="h-4 w-4" />
              <span>{isLoading ? 'Publishing...' : 'Publish Post'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};