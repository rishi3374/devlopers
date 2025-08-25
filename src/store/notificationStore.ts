import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Notification {
  id: string;
  type: 'follow' | 'like' | 'comment' | 'mention' | 'system';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  userId?: string;
  postId?: string;
  avatar?: string;
}

interface NotificationSettings {
  emailNotifications: boolean;
  pushNotifications: boolean;
  followNotifications: boolean;
  commentNotifications: boolean;
  likeNotifications: boolean;
}

interface NotificationState {
  notifications: Notification[];
  settings: NotificationSettings;
  unreadCount: number;
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  removeNotification: (id: string) => void;
  updateSettings: (settings: Partial<NotificationSettings>) => void;
  clearAll: () => void;
}

// Mock notifications for demo
const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'follow',
    title: 'New Follower',
    message: 'Jane Doe started following you',
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 minutes ago
    userId: '2',
    avatar: 'https://ui-avatars.com/api/?name=Jane+Doe&background=3b82f6&color=fff',
  },
  {
    id: '2',
    type: 'like',
    title: 'Post Liked',
    message: 'Alex Chen liked your React component post',
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    userId: '5',
    postId: '1',
    avatar: 'https://ui-avatars.com/api/?name=Alex+Chen&background=3b82f6&color=fff',
  },
  {
    id: '3',
    type: 'comment',
    title: 'New Comment',
    message: 'Emily Davis commented on your TypeScript validation post',
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), // 5 hours ago
    userId: '6',
    postId: '1',
    avatar: 'https://ui-avatars.com/api/?name=Emily+Davis&background=3b82f6&color=fff',
  },
  {
    id: '4',
    type: 'system',
    title: 'Welcome to DevConnect!',
    message: 'Complete your profile to get better recommendations',
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
  },
];

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set, get) => ({
      notifications: mockNotifications,
      settings: {
        emailNotifications: true,
        pushNotifications: true,
        followNotifications: true,
        commentNotifications: true,
        likeNotifications: false,
      },
      unreadCount: mockNotifications.filter(n => !n.read).length,
      addNotification: (notification) => {
        const newNotification: Notification = {
          ...notification,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        };
        
        set((state) => ({
          notifications: [newNotification, ...state.notifications],
          unreadCount: state.unreadCount + 1,
        }));
      },
      markAsRead: (id) => {
        set((state) => ({
          notifications: state.notifications.map(n => 
            n.id === id ? { ...n, read: true } : n
          ),
          unreadCount: Math.max(0, state.unreadCount - 1),
        }));
      },
      markAllAsRead: () => {
        set((state) => ({
          notifications: state.notifications.map(n => ({ ...n, read: true })),
          unreadCount: 0,
        }));
      },
      removeNotification: (id) => {
        set((state) => {
          const notification = state.notifications.find(n => n.id === id);
          const wasUnread = notification && !notification.read;
          
          return {
            notifications: state.notifications.filter(n => n.id !== id),
            unreadCount: wasUnread ? Math.max(0, state.unreadCount - 1) : state.unreadCount,
          };
        });
      },
      updateSettings: (newSettings) => {
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        }));
      },
      clearAll: () => {
        set({ notifications: [], unreadCount: 0 });
      },
    }),
    {
      name: 'notification-storage',
    }
  )
);