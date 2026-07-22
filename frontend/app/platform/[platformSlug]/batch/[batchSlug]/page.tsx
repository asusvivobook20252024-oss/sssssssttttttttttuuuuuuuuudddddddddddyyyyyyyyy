'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import api, { getImageUrl } from '@/lib/api';
import ComingSoon from '@/components/ComingSoon';
import { useAuth } from '@/lib/auth';
import toast from 'react-hot-toast';
import { Heart, Play, BookOpen, Megaphone, Bell, Atom, Calculator, Languages, Globe, Cpu, Monitor } from 'lucide-react';

const subjectIcons: Record<string, any> = {
  science: Atom, maths: Calculator, english: Languages, sst: Globe, hindi: Languages, ai: Cpu, it: Monitor,
};

export default function BatchPage() {
  const params = useParams();
  const { platformSlug, batchSlug } = params as { platformSlug: string; batchSlug: string };
  const { isAuthenticated } = useAuth();
  const [batch, setBatch] = useState<any>(null);
  const [subjects, setSubjects] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [updates, setUpdates] = useState([]);
  const [tab, setTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/batches/${platformSlug}/${batchSlug}`).then(({ data }) => {
      setBatch(data.data);
      setLoading(false);
      if (data.data?.id) {
        api.get(`/subjects/batch/${data.data.id}`).then((r) => setSubjects(r.data.data || []));
        api.get(`/batches/${data.data.id}/announcements`).then((r) => setAnnouncements(r.data.data || []));
        api.get(`/batches/${data.data.id}/updates`).then((r) => setUpdates(r.data.data || []));
      }
    }).catch(() => setLoading(false));
  }, [platformSlug, batchSlug]);

  const toggleFavourite = async () => {
    if (!isAuthenticated) { toast.error('Please login first'); return; }
    try {
      const { data } = await api.post(`/batches/${batch.id}/favourite`);
      toast.success(data.message);
    } catch { toast.error('Failed to update favourite'); }
  };

  if (loading) return <div className="max-w-7xl mx-auto px-4 py-8"><div className="card h-64 animate-pulse" /></div>;
  if (!batch) return <div className="max-w-7xl mx-auto px-4 py-8 text-center text-gray-400">Batch not found</div>;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BookOpen },
    { id: 'subjects', label: 'Subjects', icon: Atom },
    { id: 'announcements', label: 'Announcements', icon: Megaphone },
    { id: 'live', label: 'Live Classes', icon: Play },
    { id: 'updates', label: 'Updates', icon: Bell },
  ];

  return (
    <div>
      <div className="relative h-48 sm:h-56 bg-gradient-to-r from-dark-700 to-dark-800">
        {batch.banner && <img src={getImageUrl(batch.banner)!} alt="" className="w-full h-full object-cover opacity-30" />}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 to-transparent" />
        <div className="absolute bottom-0 max-w-7xl mx-auto px-4 pb-6 left-0 right-0 flex items-end gap-4">
          {batch.thumbnail && <img src={getImageUrl(batch.thumbnail)!} alt="" className="w-20 h-20 rounded-xl object-cover border-2 border-zenith-600/30" />}
          <div className="flex-1">
            <h1 className="text-2xl sm:text-3xl font-bold text-white">{batch.name}</h1>
            <p className="text-gray-400 text-sm mt-1">{batch.description}</p>
          </div>
          <div className="flex gap-2">
            <button onClick={toggleFavourite} className="btn-secondary p-2.5"><Heart className="w-5 h-5" /></button>
            <Link href={`#subjects`} onClick={() => setTab('subjects')} className="btn-primary text-sm">Start Learning</Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${tab === t.id ? 'bg-zenith-600 text-white' : 'bg-dark-700 text-gray-400 hover:text-white'}`}>
              <t.icon className="w-4 h-4" /> {t.label}
            </button>
          ))}
        </div>

        {tab === 'overview' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card">
            <h2 className="text-xl font-bold mb-4">Batch Overview</h2>
            <div className="text-gray-300 leading-relaxed whitespace-pre-wrap">{batch.overview || batch.description || 'No overview available.'}</div>
          </motion.div>
        )}

        {tab === 'subjects' && (
          <div id="subjects" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {subjects.length === 0 ? (
              <div className="col-span-full card text-center py-8 text-gray-400">No subjects added yet.</div>
            ) : subjects.map((subject: any, i: number) => {
              const Icon = subjectIcons[subject.slug] || BookOpen;
              return (
                <motion.div key={subject.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                  <Link href={`/platform/${platformSlug}/batch/${batchSlug}/subject/${subject.slug}`}>
                    <div className="card text-center py-6 hover:border-zenith-500/50 cursor-pointer group">
                      <Icon className="w-10 h-10 text-zenith-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                      <h3 className="font-semibold text-white">{subject.name}</h3>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}

        {tab === 'announcements' && (
          <div className="space-y-4">
            {announcements.length === 0 ? <div className="card text-center py-8 text-gray-400">No announcements yet.</div> :
              announcements.map((a: any) => (
                <div key={a.id} className="card"><h3 className="font-bold text-white">{a.title}</h3><p className="text-gray-400 mt-2">{a.content}</p></div>
              ))}
          </div>
        )}

        {tab === 'live' && <ComingSoon title="Live Classes" description="Interactive live classes with top educators. Coming soon!" />}
        {tab === 'updates' && (
          <div className="space-y-4">
            {updates.length === 0 ? <div className="card text-center py-8 text-gray-400">No updates yet.</div> :
              updates.map((u: any) => (
                <div key={u.id} className="card"><h3 className="font-bold text-white">{u.title}</h3><p className="text-gray-400 mt-2">{u.content}</p></div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}
