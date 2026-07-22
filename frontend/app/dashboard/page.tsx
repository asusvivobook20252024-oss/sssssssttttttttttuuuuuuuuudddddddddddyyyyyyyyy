'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import api from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { Play, Download, Bookmark, Bell, Settings, Heart, TrendingUp } from 'lucide-react';

export default function DashboardPage() {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [notifications, setNotifications] = useState([]);
  const [tab, setTab] = useState('overview');

  useEffect(() => {
    if (!authLoading && !isAuthenticated) router.push('/login');
  }, [authLoading, isAuthenticated, router]);

  useEffect(() => {
    if (isAuthenticated) {
      api.get('/users/dashboard').then(({ data }) => setData(data.data)).catch(() => {});
      api.get('/notifications').then(({ data }) => setNotifications(data.data || [])).catch(() => {});
    }
  }, [isAuthenticated]);

  if (authLoading) return <div className="max-w-7xl mx-auto px-4 py-8"><div className="card h-64 animate-pulse" /></div>;

  const tabs = [
    { id: 'overview', label: 'Dashboard', icon: TrendingUp },
    { id: 'learning', label: 'Continue Learning', icon: Play },
    { id: 'bookmarks', label: 'Bookmarks', icon: Bookmark },
    { id: 'downloads', label: 'Downloads', icon: Download },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-8">My Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Downloads', value: data?.stats?.downloads || 0, icon: Download, color: 'text-blue-400' },
          { label: 'Bookmarks', value: data?.stats?.bookmarks || 0, icon: Bookmark, color: 'text-purple-400' },
          { label: 'Favourites', value: data?.favourites?.length || 0, icon: Heart, color: 'text-red-400' },
          { label: 'Notifications', value: data?.stats?.unreadNotifications || 0, icon: Bell, color: 'text-yellow-400' },
        ].map((stat, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="card text-center py-4">
            <stat.icon className={`w-6 h-6 ${stat.color} mx-auto mb-2`} />
            <div className="text-2xl font-bold text-white">{stat.value}</div>
            <div className="text-xs text-gray-500">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
        {tabs.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${tab === t.id ? 'bg-zenith-600 text-white' : 'bg-dark-700 text-gray-400 hover:text-white'}`}>
            <t.icon className="w-4 h-4" /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="font-bold text-white mb-4">Continue Learning</h3>
            {data?.continueLearning?.length ? data.continueLearning.slice(0, 3).map((item: any) => (
              <Link key={item.lecture_id} href={`/lecture/${item.lecture_id}`} className="flex items-center gap-3 py-2 hover:text-zenith-400 transition-colors">
                <Play className="w-4 h-4" /><span className="text-sm">{item.title}</span>
              </Link>
            )) : <p className="text-gray-400 text-sm">No lectures in progress</p>}
          </div>
          <div className="card">
            <h3 className="font-bold text-white mb-4">Favourite Batches</h3>
            {data?.favourites?.length ? data.favourites.map((b: any) => (
              <Link key={b.id} href={`/platform/${b.platform_slug}/batch/${b.slug}`} className="block py-2 text-sm hover:text-zenith-400">{b.name}</Link>
            )) : <p className="text-gray-400 text-sm">No favourites yet</p>}
          </div>
        </div>
      )}

      {tab === 'learning' && (
        <div className="space-y-3">
          {data?.continueLearning?.length ? data.continueLearning.map((item: any) => (
            <Link key={item.lecture_id} href={`/lecture/${item.lecture_id}`}>
              <div className="card flex items-center gap-4 hover:border-zenith-500/50 cursor-pointer py-3">
                <Play className="w-5 h-5 text-zenith-400" />
                <div><h3 className="font-semibold text-white">{item.title}</h3><p className="text-xs text-gray-500">Progress: {Math.floor(item.progress_seconds / 60)} min</p></div>
              </div>
            </Link>
          )) : <div className="card text-center py-8 text-gray-400">Start watching lectures to see them here</div>}
        </div>
      )}

      {tab === 'notifications' && (
        <div className="space-y-3">
          {notifications.length ? notifications.map((n: any) => (
            <div key={n.id} className={`card py-3 ${!n.is_read ? 'border-zenith-600/30' : ''}`}>
              <h3 className="font-semibold text-white text-sm">{n.title}</h3>
              <p className="text-gray-400 text-sm mt-1">{n.message}</p>
            </div>
          )) : <div className="card text-center py-8 text-gray-400">No notifications</div>}
        </div>
      )}

      {tab === 'downloads' && (
        <div className="card text-center py-8">
          <Link href="/downloads" className="btn-primary">Go to Download Center</Link>
        </div>
      )}

      {tab === 'settings' && (
        <div className="card max-w-md">
          <h3 className="font-bold text-white mb-4">Profile Settings</h3>
          <p className="text-gray-400 text-sm">Manage your profile from the Profile section. Change password, update name, and more.</p>
          <Link href="/profile" className="btn-secondary mt-4 inline-block text-sm">Edit Profile</Link>
        </div>
      )}
    </div>
  );
}
