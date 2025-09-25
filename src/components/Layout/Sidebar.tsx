import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, Users, Briefcase, User, Bookmark, Settings, Code2, 
  MessageSquare, Calendar, FileText, BarChart3, Zap, 
  Globe, Database, Terminal, Palette, Camera, Music,
  Gamepad2, Heart, Star, TrendingUp, Bell, Search,
  Newspaper, Headphones, Play, GraduationCap, Mic, Video
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

const navigationSections = [
  {
    title: 'Main',
    items: [
      { name: 'Developers', href: '/developers', icon: Users },
      { name: 'Projects', href: '/projects', icon: Briefcase },
      { name: 'Code Playground', href: '/playground', icon: Code2 },
      { name: 'Messages', href: '/messages', icon: MessageSquare },
      { name: 'Events', href: '/events', icon: Calendar },
    ]
  },
  {
    title: 'Content',
    items: [
      { name: 'Blog', href: '/blog', icon: FileText },
      { name: 'News', href: '/news', icon: Newspaper },
      { name: 'Podcasts', href: '/podcasts', icon: Headphones },
      { name: 'Videos', href: '/videos', icon: Video },
      { name: 'Courses', href: '/courses', icon: GraduationCap },
      { name: 'Analytics', href: '/analytics', icon: BarChart3 },
      { name: 'Reviews', href: '/reviews', icon: Star },
      { name: 'Favorites', href: '/favorites', icon: Heart },
    ]
  },
  {
    title: 'Development',
    items: [
      { name: 'AI Tools', href: '/ai-tools', icon: Zap },
      { name: 'Web Builder', href: '/web-builder', icon: Globe },
      { name: 'Database', href: '/database', icon: Database },
      { name: 'Terminal', href: '/terminal', icon: Terminal },
    ]
  },
  {
    title: 'Creative',
    items: [
      { name: 'Design Studio', href: '/design', icon: Palette },
      { name: 'Media Gallery', href: '/gallery', icon: Camera },
      { name: 'Music Studio', href: '/music', icon: Music },
      { name: 'Games', href: '/games', icon: Gamepad2 },
    ]
  },
  {
    title: 'Tools',
    items: [
      { name: 'Search', href: '/search', icon: Search },
      { name: 'Notifications', href: '/notifications', icon: Bell },
      { name: 'Bookmarks', href: '/bookmarks', icon: Bookmark },
    ]
  }
];

export const Sidebar: React.FC = () => {
  const location = useLocation();
  const { user, isAuthenticated } = useAuthStore();

  if (!isAuthenticated) return null;

  return (
    <aside className="w-64 bg-white dark:bg-secondary-800 border-r border-secondary-200 dark:border-secondary-700 min-h-screen transition-colors shadow-sm sticky top-0 h-screen overflow-y-auto">
      <nav className="mt-8 px-4">
        {navigationSections.map((section, sectionIndex) => (
          <div key={section.title} className={sectionIndex > 0 ? "mt-8" : ""}>
            <h3 className="px-4 py-2 text-xs font-semibold text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
              {section.title}
            </h3>
            <ul className="space-y-1">
              {section.items.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                        isActive
                          ? 'bg-primary-50 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300 border-r-2 border-primary-700 shadow-sm'
                          : 'text-secondary-600 dark:text-secondary-300 hover:bg-secondary-50 dark:hover:bg-secondary-700 hover:text-secondary-900 dark:hover:text-white'
                      }`}
                    >
                      <item.icon className="h-5 w-5" />
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}

        <div className="mt-8 pt-8 border-t border-secondary-200 dark:border-secondary-700">
          <h3 className="px-4 py-2 text-xs font-semibold text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
            Account
          </h3>
          <ul className="space-y-1">
            <li>
              <Link
                to={`/profile/${user?.username}`}
                className="flex items-center space-x-3 px-4 py-3 rounded-lg text-secondary-600 dark:text-secondary-300 hover:bg-secondary-50 dark:hover:bg-secondary-700 hover:text-secondary-900 dark:hover:text-white transition-colors"
              >
                <User className="h-5 w-5" />
                <span className="font-medium">My Profile</span>
              </Link>
            </li>
            <li>
              <Link
                to="/settings"
                className="flex items-center space-x-3 px-4 py-3 rounded-lg text-secondary-600 dark:text-secondary-300 hover:bg-secondary-50 dark:hover:bg-secondary-700 hover:text-secondary-900 dark:hover:text-white transition-colors"
              >
                <Settings className="h-5 w-5" />
                <span className="font-medium">Settings</span>
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </aside>
  );
};