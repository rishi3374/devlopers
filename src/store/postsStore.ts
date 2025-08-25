import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Post } from '../types';
import { generateRandomPosts, generateRandomPost } from '../utils/randomData';

interface PostsState {
  posts: Post[];
  addPost: (post: Post) => void;
  updatePost: (postId: string, updates: Partial<Post>) => void;
  deletePost: (postId: string) => void;
  getPostsByUser: (userId: string) => Post[];
  populateWithRandomPosts: (count?: number) => void;
  addRandomPost: () => void;
  clearPosts: () => void;
}

export const usePostsStore = create<PostsState>()(
  persist(
    (set, get) => ({
      posts: [],
      addPost: (post: Post) => {
        set((state) => ({
          posts: [post, ...state.posts],
        }));
      },
      updatePost: (postId: string, updates: Partial<Post>) => {
        set((state) => ({
          posts: state.posts.map((post) =>
            post._id === postId ? { ...post, ...updates } : post
          ),
        }));
      },
      deletePost: (postId: string) => {
        set((state) => ({
          posts: state.posts.filter((post) => post._id !== postId),
        }));
      },
      getPostsByUser: (userId: string) => {
        return get().posts.filter((post) => post.author._id === userId);
      },
      populateWithRandomPosts: (count: number = 20) => {
        const randomPosts = generateRandomPosts(count);
        set({ posts: randomPosts });
      },
      addRandomPost: () => {
        const randomPost = generateRandomPost();
        set((state) => ({
          posts: [randomPost, ...state.posts],
        }));
      },
      clearPosts: () => {
        set({ posts: [] });
      },
    }),
    {
      name: 'posts-storage',
    }
  )
); 