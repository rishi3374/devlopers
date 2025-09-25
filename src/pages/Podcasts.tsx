import React, { useEffect, useMemo, useState } from 'react';
import { Headphones, Play, Pause, Clock, Search, Filter, Wifi, WifiOff, Heart, Share2, Bookmark, Minimize2, Maximize2, X } from 'lucide-react';

type PodcastCategory = 'Technology' | 'Sports' | 'Business' | 'Education' | 'Entertainment' | 'Science' | 'Health' | 'Motivation';

interface PodcastItem {
  id: string;
  title: string;
  description: string;
  category: PodcastCategory;
  durationSec: number;
  publishedAt: Date;
  thumbnail: string;
  audioUrl?: string;
  embedUrl?: string;
  mediaType: 'audio' | 'video';
  isBookmarked: boolean;
  likes: number;
  plays: number;
}

const categories: PodcastCategory[] = [
  'Technology',
  'Sports',
  'Business',
  'Education',
  'Entertainment',
  'Science',
  'Health',
  'Motivation',
];

const titlesByCategory: Record<PodcastCategory, string[]> = {
  Technology: [
    'AI Weekly: Trends and Tools',
    'Frontend Futures',
    'Cloud Chats: DevOps Deep Dive',
    'Security Signals',
    'The API Show',
  ],
  Sports: [
    'Matchday Review',
    'Athlete Mindset',
    'Fitness Fundamentals',
    'Game Tactics Explained',
    'Road to Records',
  ],
  Business: [
    'Startup Stories',
    'Markets in Motion',
    'Leadership Lessons',
    'Product Thinking',
    'Scale Up Playbook',
  ],
  Education: [
    'Learning Hacks',
    'Teachers Talk',
    'Study Smarter',
    'EdTech Insights',
    'Lifelong Learning Lab',
  ],
  Entertainment: [
    'Cinema Scope',
    'Music Mixdown',
    'Behind the Scenes',
    'Pop Culture Pulse',
    'Storytime Studio',
  ],
  Science: [
    'Cosmos Cast',
    'Lab Notes',
    'Nature Narratives',
    'Quantum Corner',
    'Brain Bytes',
  ],
  Health: [
    'Wellness Weekly',
    'Nutrition Nuggets',
    'Mindful Minutes',
    'Healthy Habits',
    'Medical Matters',
  ],
  Motivation: [
    'Morning Motivation',
    'Discipline Daily',
    'Grind & Grow',
    'Mindset Minutes',
    'Hustle Highlights',
  ],
};

const sampleDescriptions = [
  'In this episode, we explore the latest developments and practical strategies you can use today.',
  'A conversation with experts diving deep into real-world examples and trends.',
  'We break down complex topics and share actionable tips for beginners and pros alike.',
  'News, analysis, and insights to help you stay ahead of the curve.',
  'A concise roundup with key takeaways you can apply immediately.',
];

const fmtDuration = (sec: number) => {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
};

export const Podcasts: React.FC = () => {
  const [items, setItems] = useState<PodcastItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | PodcastCategory>('All');
  const [isOnline, setIsOnline] = useState(true);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [activeVideo, setActiveVideo] = useState<PodcastItem | null>(null);
  const [isVideoMinimized, setIsVideoMinimized] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hiddenIds, setHiddenIds] = useState<Set<string>>(new Set());

  // Online status simulation
  useEffect(() => {
    const t = setInterval(() => setIsOnline(Math.random() > 0.03), 8000);
    return () => clearInterval(t);
  }, []);

  // Helpers for generation
  const getRandomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
  const generateId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;

  const youtubeIds = [
      // Education/Technology (curated, embeddable)
      'w7ejDZ8SWv8', // React Crash Course - Traversy
      'Ke90Tje7VS0', // React JS Tutorial - Programming with Mosh
      'fBNz5xF-Kx4', // Node.js Crash Course - Traversy
      'Oe421EPjeBE', // Redux Toolkit Tutorial
      'bMknfKXIFA8', // React Course - freeCodeCamp
      'PkZNo7MFNFg', // JavaScript Course - freeCodeCamp
      'rfscVS0vtbw', // Python Course - freeCodeCamp
      'pQN-pnXPaVg', // HTML Full Course - freeCodeCamp
      'aqz-KE-bpKQ', // Big Buck Bunny (public sample)
      'W6NZfCO5SIk', // JavaScript Tutorial - Mosh
      'sBws8MSXN7A', // Node.js Tutorial - Mosh
      'Z1Yd7upQsXY', // Algorithms Course - freeCodeCamp
      '8mAITcNt710', // Python for Beginners - Mosh
      'HAnw168huqA', // CSS Grid - Kevin Powell
    ];

  const generateVideos = (count: number, offset: number = 0): PodcastItem[] => {
    const list: PodcastItem[] = [];
    for (let i = 0; i < count; i++) {
      const index = offset + i;
      const category = pick(categories);
      const title = pick(titlesByCategory[category]);
      const durationSec = getRandomInt(6, 40) * 60 + getRandomInt(0, 59);
      const hoursAgo = getRandomInt(1, 240);
      const ytId = youtubeIds[index % youtubeIds.length];
      list.push({
        id: generateId(),
        title: `${title} #${getRandomInt(1, 250)}`,
        description: pick(sampleDescriptions),
        category,
        durationSec,
        publishedAt: new Date(Date.now() - hoursAgo * 60 * 60 * 1000),
        thumbnail: `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`,
        audioUrl: undefined,
        embedUrl: `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0&modestbranding=1`,
        mediaType: 'video',
        isBookmarked: Math.random() < 0.15,
        likes: getRandomInt(10, 5000),
        plays: getRandomInt(100, 250000),
      });
    }
    return list;
  };

  // Initial load
  useEffect(() => {
    const initial = generateVideos(getRandomInt(30, 40), 0)
      .sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
    setItems(initial);
  }, []);

  const handleLoadMore = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
      const pool = generateVideos(36, items.length);
      const matchesText = (p: PodcastItem) => (
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
      const matchesCat = (p: PodcastItem) => selectedCategory === 'All' || p.category === selectedCategory;
      const filteredPool = pool.filter((p) => matchesCat(p) && matchesText(p));
      const take = filteredPool.slice(0, 12);
      setItems((prev) => [...prev, ...take]);
      setIsLoadingMore(false);
    }, 400);
  };

  const filtered = useMemo(() => {
    return items.filter((p) => {
      const matchesText = (
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
      const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
      const notHidden = !hiddenIds.has(p.id);
      return matchesText && matchesCat && notHidden;
    });
  }, [items, searchQuery, selectedCategory]);

  const togglePlay = (id: string) => {
    setPlayingId((current) => (current === id ? null : id));
  };

  const toggleBookmark = (id: string) => {
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, isBookmarked: !p.isBookmarked } : p)));
  };

  const openVideo = (item: PodcastItem) => {
    if (item.mediaType === 'video' && item.embedUrl) {
      setActiveVideo(item);
      setIsVideoMinimized(false);
    }
  };
  const closeVideo = () => {
    setActiveVideo(null);
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-4">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <h1 className="text-3xl font-bold text-primary-800 dark:text-white">Podcasts</h1>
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
            <p className="text-secondary-600 dark:text-secondary-300">Discover trending podcasts across technology, sports, business, education and more</p>
          </div>
        </div>
      </div>

      {/* Search and filters */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search podcasts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-secondary-300 dark:border-secondary-600 rounded-lg bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent w-64"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-secondary-500" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as any)}
              className="px-3 py-2 border border-secondary-300 dark:border-secondary-600 rounded-lg bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white"
            >
              <option value="All">All</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Motivation section */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-semibold text-secondary-900 dark:text-white">Motivation</h2>
        </div>
        <div className="overflow-x-auto">
          <div className="flex gap-4 min-w-full">
            {items.filter((p) => p.category === 'Motivation').slice(0, 12).map((p) => (
              <div key={p.id} className="min-w-[260px] bg-white dark:bg-secondary-800 rounded-lg border border-secondary-200 dark:border-secondary-700 overflow-hidden">
                <div className="relative">
                  <img src={p.thumbnail} alt={p.title} className="w-full h-36 object-cover" onError={() => setHiddenIds((s) => new Set(s).add(p.id))} />
                  <span className="absolute bottom-2 right-2 text-xs font-medium px-2 py-1 rounded bg-black/70 text-white">
                    <Clock className="inline h-3 w-3 mr-1" />{fmtDuration(p.durationSec)}
                  </span>
                </div>
                <div className="p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="px-2 py-0.5 text-[10px] font-medium bg-primary-100 text-primary-800 dark:bg-primary-900/20 dark:text-primary-300 rounded-full">{p.category}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-secondary-900 dark:text-white line-clamp-2">{p.title}</h3>
                  <div className="mt-2 flex items-center gap-2">
                    {p.mediaType === 'video' ? (
                      <button onClick={() => openVideo(p)} className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded bg-primary-600 text-white hover:bg-primary-700">
                        <Play className="h-4 w-4" />
                        <span>Watch</span>
                      </button>
                    ) : (
                      <button onClick={() => togglePlay(p.id)} className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded bg-primary-600 text-white hover:bg-primary-700">
                        {playingId === p.id ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                        <span>{playingId === p.id ? 'Pause' : 'Play'}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map((p) => (
          <article key={p.id} className="bg-white dark:bg-secondary-800 rounded-lg shadow-lg border border-secondary-200 dark:border-secondary-700 overflow-hidden hover:shadow-xl transition-shadow">
            <div className="relative">
              <img src={p.thumbnail} alt={p.title} className="w-full h-40 object-cover" onError={() => setHiddenIds((s) => new Set(s).add(p.id))} />
              {p.mediaType === 'video' ? (
                <button
                  onClick={() => openVideo(p)}
                  className="absolute bottom-2 left-2 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/70 text-white hover:bg-black/80"
                >
                  <Play className="h-4 w-4" />
                  <span className="text-xs">Watch</span>
                </button>
              ) : (
                <button
                  onClick={() => togglePlay(p.id)}
                  className="absolute bottom-2 left-2 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/70 text-white hover:bg-black/80"
                >
                  {playingId === p.id ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  <span className="text-xs">{playingId === p.id ? 'Pause' : 'Play'}</span>
                </button>
              )}
              <span className="absolute bottom-2 right-2 text-xs font-medium px-2 py-1 rounded bg-black/70 text-white">
                <Clock className="inline h-3 w-3 mr-1" />{fmtDuration(p.durationSec)}
              </span>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="px-2 py-1 text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900/20 dark:text-primary-300 rounded-full">{p.category}</span>
                <button onClick={() => toggleBookmark(p.id)} className={`p-1 rounded ${p.isBookmarked ? 'text-primary-600' : 'text-secondary-400 hover:text-primary-600'}`}>
                  <Bookmark className={`h-4 w-4 ${p.isBookmarked ? 'fill-current' : ''}`} />
                </button>
              </div>
              <h3 className="text-sm font-semibold text-secondary-900 dark:text-white line-clamp-2">{p.title}</h3>
              <p className="mt-2 text-sm text-secondary-600 dark:text-secondary-300 line-clamp-2">{p.description}</p>
              <div className="mt-3 flex items-center justify-between text-xs text-secondary-500 dark:text-secondary-400">
                <span>{p.plays.toLocaleString()} plays</span>
                <span>{p.likes.toLocaleString()} likes</span>
              </div>
              <div className="mt-3 flex items-center gap-2">
                {p.mediaType === 'video' ? (
                  <button onClick={() => openVideo(p)} className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700">
                    <Play className="h-4 w-4" />
                    <span>Watch</span>
                  </button>
                ) : (
                  <button onClick={() => togglePlay(p.id)} className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700">
                    {playingId === p.id ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    <span>{playingId === p.id ? 'Pause' : 'Play'}</span>
                  </button>
                )}
                <button className="px-3 py-2 rounded-lg text-secondary-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/10">
                  <Share2 className="h-4 w-4" />
                </button>
                <button onClick={() => toggleBookmark(p.id)} className={`px-3 py-2 rounded-lg ${p.isBookmarked ? 'text-primary-600' : 'text-secondary-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/10'}`}>
                  <Bookmark className={`h-4 w-4 ${p.isBookmarked ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>
            {p.mediaType === 'audio' && <audio src={p.audioUrl} preload="none" />}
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
          {isLoadingMore ? 'Loading…' : 'Load more videos'}
        </button>
      </div>

      {/* Floating video player */}
      {activeVideo && activeVideo.mediaType === 'video' && activeVideo.embedUrl && (
        <div className={isVideoMinimized ? 'fixed z-50 bottom-4 right-4 w-[320px] shadow-2xl' : 'fixed z-50 inset-0 flex items-center justify-center p-4'}>
          {!isVideoMinimized && (
            <div className="absolute inset-0 bg-black/50" onClick={closeVideo}></div>
          )}
          <div className={`${isVideoMinimized ? '' : 'relative max-w-3xl w-full'} bg-black rounded-xl overflow-hidden border border-secondary-700`}> 
            <div className="flex items-center justify-between px-3 py-2 bg-secondary-900 text-white">
              <div className="truncate pr-2 text-sm">{activeVideo.title}</div>
              <div className="flex items-center gap-1">
                <button onClick={() => setIsVideoMinimized((v) => !v)} className="p-1 rounded hover:bg-white/10">
                  {isVideoMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
                </button>
                <button onClick={closeVideo} className="p-1 rounded hover:bg-white/10">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <iframe
              src={activeVideo.embedUrl}
              className={`${isVideoMinimized ? 'w-[320px] h-[180px]' : 'w-full h-[60vh]'} bg-black`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title={activeVideo.title}
              onError={() => {
                // Hide the problematic video and close the player
                setHiddenIds((s) => s.add(activeVideo.id));
                closeVideo();
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};


