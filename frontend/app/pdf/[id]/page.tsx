'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { Download, ZoomIn, ZoomOut, Search } from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

function PDFViewerContent() {
  const searchParams = useSearchParams();
  const path = searchParams.get('path') || '';
  const title = searchParams.get('title') || 'PDF Viewer';
  const pdfUrl = path.startsWith('http') ? path : `${API_URL}${path}`;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-white">{title}</h1>
        <div className="flex gap-2">
          <a href={`${API_URL}/api/downloads/file?filePath=${encodeURIComponent(path)}&fileType=pdf`} target="_blank" className="btn-secondary text-sm py-2 px-4 flex items-center gap-2">
            <Download className="w-4 h-4" /> Download PDF
          </a>
        </div>
      </div>
      <div className="card p-0 overflow-hidden" style={{ height: '80vh' }}>
        <iframe src={pdfUrl} className="w-full h-full border-0" title={title} />
      </div>
    </div>
  );
}

export default function PDFViewerPage() {
  return (
    <Suspense fallback={<div className="max-w-6xl mx-auto px-4 py-8"><div className="card h-96 animate-pulse" /></div>}>
      <PDFViewerContent />
    </Suspense>
  );
}
