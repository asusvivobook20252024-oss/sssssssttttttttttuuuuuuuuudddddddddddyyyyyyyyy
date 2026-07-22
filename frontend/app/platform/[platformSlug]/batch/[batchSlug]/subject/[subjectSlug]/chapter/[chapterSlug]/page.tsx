'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import api, { getImageUrl } from '@/lib/api';
import { ChevronRight, Play, FileText, StickyNote, ClipboardList, BookMarked, FolderOpen, Download } from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function ChapterPage() {
  const params = useParams();
  const { platformSlug, batchSlug, subjectSlug, chapterSlug } = params as Record<string, string>;
  const [chapter, setChapter] = useState<any>(null);
  const [tab, setTab] = useState('lectures');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/chapters/${platformSlug}/${batchSlug}/${subjectSlug}/${chapterSlug}`)
      .then(({ data }) => { setChapter(data.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [platformSlug, batchSlug, subjectSlug, chapterSlug]);

  const handleDownload = (filePath: string, fileType: string) => {
    const token = localStorage.getItem('token');
    window.open(`${API_URL}/api/downloads/file?filePath=${encodeURIComponent(filePath)}&fileType=${fileType}`, '_blank');
  };

  if (loading) return <div className="max-w-7xl mx-auto px-4 py-8"><div className="card h-48 animate-pulse" /></div>;
  if (!chapter) return <div className="max-w-7xl mx-auto px-4 py-8 text-center text-gray-400">Chapter not found</div>;

  const tabs = [
    { id: 'lectures', label: 'Video Lectures', icon: Play, items: chapter.lectures },
    { id: 'pdfs', label: 'PDF', icon: FileText, items: chapter.pdfs },
    { id: 'notes', label: 'Notes', icon: StickyNote, items: chapter.notes },
    { id: 'practice', label: 'Practice Sheets', icon: ClipboardList, items: chapter.practice_sheets },
    { id: 'dpp', label: 'DPP', icon: BookMarked, items: chapter.dpp },
    { id: 'assignments', label: 'Assignments', icon: ClipboardList, items: chapter.assignments },
    { id: 'resources', label: 'Resources', icon: FolderOpen, items: chapter.resources },
  ];

  const activeTab = tabs.find((t) => t.id === tab);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6 flex-wrap">
        <Link href="/" className="hover:text-zenith-400">Home</Link>
        <ChevronRight className="w-4 h-4" />
        <Link href={`/platform/${platformSlug}/batch/${batchSlug}/subject/${subjectSlug}`} className="hover:text-zenith-400">{subjectSlug.replace(/-/g, ' ')}</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-white">{chapter.name}</span>
      </nav>

      <h1 className="text-3xl font-bold text-white mb-2">{chapter.name}</h1>
      <p className="text-gray-400 mb-8">{chapter.description}</p>

      <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
        {tabs.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${tab === t.id ? 'bg-zenith-600 text-white' : 'bg-dark-700 text-gray-400 hover:text-white'}`}>
            <t.icon className="w-4 h-4" /> {t.label} {t.items?.length ? `(${t.items.length})` : ''}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {!activeTab?.items?.length ? (
          <div className="card text-center py-12 text-gray-400">No {activeTab?.label.toLowerCase()} available yet.</div>
        ) : tab === 'lectures' ? (
          activeTab.items.map((lecture: any, i: number) => (
            <motion.div key={lecture.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Link href={`/lecture/${lecture.id}`}>
                <div className="card flex items-center gap-4 hover:border-zenith-500/50 cursor-pointer group py-4">
                  <div className="w-24 h-14 rounded-lg bg-dark-600 overflow-hidden flex-shrink-0">
                    {lecture.thumbnail ? <img src={getImageUrl(lecture.thumbnail)!} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center"><Play className="w-6 h-6 text-zenith-400" /></div>}
                  </div>
                  <div className="flex-1"><h3 className="font-semibold text-white group-hover:text-zenith-300">{lecture.title}</h3></div>
                  <Play className="w-5 h-5 text-zenith-400" />
                </div>
              </Link>
            </motion.div>
          ))
        ) : tab === 'notes' ? (
          activeTab.items.map((note: any, i: number) => (
            <motion.div key={note.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Link href={`/notes/${note.id}`}>
                <div className="card flex items-center justify-between hover:border-zenith-500/50 cursor-pointer group py-4">
                  <div className="flex items-center gap-3"><StickyNote className="w-5 h-5 text-zenith-400" /><h3 className="font-semibold text-white group-hover:text-zenith-300">{note.title}</h3></div>
                </div>
              </Link>
            </motion.div>
          ))
        ) : tab === 'pdfs' ? (
          activeTab.items.map((pdf: any, i: number) => (
            <motion.div key={pdf.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <div className="card flex items-center justify-between py-4">
                <Link href={`/pdf/${pdf.id}?path=${encodeURIComponent(pdf.file_path)}&title=${encodeURIComponent(pdf.title)}`} className="flex items-center gap-3 flex-1">
                  <FileText className="w-5 h-5 text-red-400" /><h3 className="font-semibold text-white hover:text-zenith-300">{pdf.title}</h3>
                </Link>
                <button onClick={() => handleDownload(pdf.file_path, 'pdf')} className="btn-secondary text-sm py-1.5 px-3 flex items-center gap-1"><Download className="w-4 h-4" /> Download</button>
              </div>
            </motion.div>
          ))
        ) : (
          activeTab?.items.map((item: any, i: number) => (
            <motion.div key={item.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <div className="card flex items-center justify-between py-4">
                <h3 className="font-semibold text-white">{item.title}</h3>
                {item.file_path && (
                  <button onClick={() => handleDownload(item.file_path, tab)} className="btn-secondary text-sm py-1.5 px-3 flex items-center gap-1"><Download className="w-4 h-4" /> Download</button>
                )}
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
