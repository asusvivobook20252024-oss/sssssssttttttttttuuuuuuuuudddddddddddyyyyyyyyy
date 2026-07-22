'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import api from '@/lib/api';
import { Download, Printer } from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function NotesPage() {
  const params = useParams();
  const [note, setNote] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/content/notes/${params.id}`).then(({ data }) => {
      setNote(data.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [params.id]);

  const handlePrint = () => window.print();

  if (loading) return <div className="max-w-4xl mx-auto px-4 py-8"><div className="card h-48 animate-pulse" /></div>;
  if (!note) return <div className="max-w-4xl mx-auto px-4 py-8 text-center text-gray-400">Notes not found</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-white">{note.title}</h1>
        <div className="flex gap-2">
          {note.file_path && (
            <a href={`${API_URL}/api/downloads/file?filePath=${encodeURIComponent(note.file_path)}&fileType=notes`} target="_blank" className="btn-secondary text-sm py-2 px-4 flex items-center gap-2">
              <Download className="w-4 h-4" /> Download
            </a>
          )}
          <button onClick={handlePrint} className="btn-secondary text-sm py-2 px-4 flex items-center gap-2">
            <Printer className="w-4 h-4" /> Print
          </button>
        </div>
      </div>
      <div className="card prose prose-invert max-w-none">
        {note.content ? (
          <div className="text-gray-300 leading-relaxed whitespace-pre-wrap">{note.content}</div>
        ) : note.file_path ? (
          <iframe src={`${API_URL}${note.file_path}`} className="w-full h-[70vh] border-0 rounded-lg" title={note.title} />
        ) : (
          <p className="text-gray-400">No content available.</p>
        )}
      </div>
    </div>
  );
}
