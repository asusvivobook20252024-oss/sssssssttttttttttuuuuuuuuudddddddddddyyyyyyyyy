'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth';
import api from '@/lib/api';
import { Download, FileVideo, FileText, StickyNote, Archive, Image, Award } from 'lucide-react';

const categories = [
  { type: 'video', label: 'Video Lectures', icon: FileVideo },
  { type: 'pdf', label: 'PDF', icon: FileText },
  { type: 'notes', label: 'Notes', icon: StickyNote },
  { type: 'handwritten', label: 'Handwritten Notes', icon: StickyNote },
  { type: 'dpp', label: 'DPP', icon: FileText },
  { type: 'assignment', label: 'Assignments', icon: FileText },
  { type: 'practice_sheet', label: 'Practice Sheets', icon: FileText },
  { type: 'resource', label: 'Resources', icon: Archive },
  { type: 'zip', label: 'ZIP Files', icon: Archive },
  { type: 'image', label: 'Images', icon: Image },
  { type: 'certificate', label: 'Certificates', icon: Award },
  { type: 'pyq', label: 'Previous Year Questions', icon: FileText },
  { type: 'sample_paper', label: 'Sample Papers', icon: FileText },
  { type: 'ebook', label: 'E-books', icon: FileText },
  { type: 'formula_sheet', label: 'Formula Sheets', icon: FileText },
];

export default function DownloadsPage() {
  const { isAuthenticated } = useAuth();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (isAuthenticated) {
      api.get('/downloads/history').then(({ data }) => setHistory(data.data || [])).catch(() => {});
    }
  }, [isAuthenticated]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-2">Download Center</h1>
      <p className="text-gray-400 mb-8">Download educational resources based on admin permissions</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-12">
        {categories.map((cat) => (
          <div key={cat.type} className="card text-center py-6 hover:border-zenith-500/30 transition-colors">
            <cat.icon className="w-8 h-8 text-zenith-400 mx-auto mb-3" />
            <h3 className="text-sm font-medium text-white">{cat.label}</h3>
            <p className="text-xs text-gray-500 mt-1">Browse from chapters</p>
          </div>
        ))}
      </div>

      <div className="card">
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2"><Download className="w-5 h-5 text-zenith-400" /> Download History</h2>
        {!isAuthenticated ? (
          <p className="text-gray-400 text-sm">Login to view your download history</p>
        ) : history.length === 0 ? (
          <p className="text-gray-400 text-sm">No downloads yet. Start downloading from chapter pages.</p>
        ) : (
          <div className="space-y-2">
            {history.map((item: any) => (
              <div key={item.id} className="flex items-center justify-between py-2 border-b border-dark-600 last:border-0">
                <div>
                  <span className="text-white text-sm">{item.file_name}</span>
                  <span className="text-gray-500 text-xs ml-2">({item.file_type})</span>
                </div>
                <span className="text-gray-500 text-xs">{new Date(item.created_at).toLocaleDateString()}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
