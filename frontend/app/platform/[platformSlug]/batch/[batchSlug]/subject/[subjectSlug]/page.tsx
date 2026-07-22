'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import api from '@/lib/api';
import { ChevronRight, BookOpen } from 'lucide-react';

export default function SubjectPage() {
  const params = useParams();
  const { platformSlug, batchSlug, subjectSlug } = params as Record<string, string>;
  const [subject, setSubject] = useState<any>(null);
  const [chapters, setChapters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/subjects/${platformSlug}/${batchSlug}/${subjectSlug}`).then(({ data }) => {
      setSubject(data.data);
      if (data.data?.id) {
        api.get(`/chapters/subject/${data.data.id}`).then((r) => setChapters(r.data.data || []));
      }
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [platformSlug, batchSlug, subjectSlug]);

  if (loading) return <div className="max-w-7xl mx-auto px-4 py-8"><div className="card h-48 animate-pulse" /></div>;
  if (!subject) return <div className="max-w-7xl mx-auto px-4 py-8 text-center text-gray-400">Subject not found</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6 flex-wrap">
        <Link href="/" className="hover:text-zenith-400">Home</Link>
        <ChevronRight className="w-4 h-4" />
        <Link href={`/platform/${platformSlug}`} className="hover:text-zenith-400 capitalize">{platformSlug.replace(/-/g, ' ')}</Link>
        <ChevronRight className="w-4 h-4" />
        <Link href={`/platform/${platformSlug}/batch/${batchSlug}`} className="hover:text-zenith-400 capitalize">{batchSlug.replace(/-/g, ' ')}</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-white">{subject.name}</span>
      </nav>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">{subject.name}</h1>
        <p className="text-gray-400">{subject.description || 'Select a chapter to start learning'}</p>
      </div>

      <div className="grid gap-3">
        {chapters.length === 0 ? (
          <div className="card text-center py-12 text-gray-400">No chapters added yet. Admin can add chapters from the admin panel.</div>
        ) : chapters.map((chapter: any, i: number) => (
          <motion.div key={chapter.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
            <Link href={`/platform/${platformSlug}/batch/${batchSlug}/subject/${subjectSlug}/chapter/${chapter.slug}`}>
              <div className="card flex items-center gap-4 hover:border-zenith-500/50 cursor-pointer group py-4">
                <div className="w-10 h-10 rounded-xl bg-zenith-600/10 flex items-center justify-center text-zenith-400 font-bold text-sm">{i + 1}</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-white group-hover:text-zenith-300 transition-colors">{chapter.name}</h3>
                  {chapter.description && <p className="text-gray-500 text-sm mt-0.5">{chapter.description}</p>}
                </div>
                <BookOpen className="w-5 h-5 text-gray-600 group-hover:text-zenith-400 transition-colors" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
