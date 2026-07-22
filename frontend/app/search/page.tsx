'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/api';
import { Search, GraduationCap, BookOpen, Play, FileText, StickyNote } from 'lucide-react';

function SearchContent() {
  const searchParams = useSearchParams();
  const q = searchParams.get('q') || '';
  const [query, setQuery] = useState(q);
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (q) { setQuery(q); doSearch(q); }
  }, [q]);

  const doSearch = async (term: string) => {
    if (term.length < 2) return;
    setLoading(true);
    try {
      const { data } = await api.get(`/search?q=${encodeURIComponent(term)}`);
      setResults(data.data);
    } catch { setResults(null); }
    finally { setLoading(false); }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    doSearch(query);
  };

  const sections = [
    { key: 'platforms', label: 'Platforms', icon: GraduationCap, link: (item: any) => `/platform/${item.slug}` },
    { key: 'batches', label: 'Batches', icon: BookOpen, link: (item: any) => `/platform/${item.platform_slug}/batch/${item.slug}` },
    { key: 'subjects', label: 'Subjects', icon: BookOpen, link: (item: any) => `/platform/${item.platform_slug}/batch/${item.batch_slug}/subject/${item.slug}` },
    { key: 'chapters', label: 'Chapters', icon: BookOpen, link: (item: any) => `/platform/${item.platform_slug}/batch/${item.batch_slug}/subject/${item.subject_slug}/chapter/${item.slug}` },
    { key: 'lectures', label: 'Lectures', icon: Play, link: (item: any) => `/lecture/${item.id}` },
    { key: 'pdfs', label: 'PDFs', icon: FileText, link: (item: any) => `/pdf/${item.id}?path=${encodeURIComponent(item.file_path)}&title=${encodeURIComponent(item.title)}` },
    { key: 'notes', label: 'Notes', icon: StickyNote, link: (item: any) => `/notes/${item.id}` },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-6">Search</h1>
      <form onSubmit={handleSubmit} className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
        <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} className="input-field pl-12 py-4 text-lg" placeholder="Search platforms, batches, subjects, chapters, lectures..." />
      </form>

      {loading && <div className="card h-32 animate-pulse" />}

      {results && !loading && (
        <div className="space-y-8">
          {sections.map(({ key, label, icon: Icon, link }) => {
            const items = results[key];
            if (!items?.length) return null;
            return (
              <div key={key}>
                <h2 className="text-lg font-bold text-white mb-3 flex items-center gap-2"><Icon className="w-5 h-5 text-zenith-400" /> {label}</h2>
                <div className="space-y-2">
                  {items.map((item: any) => (
                    <Link key={item.id} href={link(item)}>
                      <div className="card py-3 hover:border-zenith-500/50 cursor-pointer">
                        <span className="text-white font-medium">{item.name || item.title}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
          {sections.every(({ key }) => !results[key]?.length) && (
            <div className="card text-center py-12 text-gray-400">No results found for &quot;{query}&quot;</div>
          )}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="max-w-4xl mx-auto px-4 py-8"><div className="card h-32 animate-pulse" /></div>}>
      <SearchContent />
    </Suspense>
  );
}
