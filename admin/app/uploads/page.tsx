'use client';

import { useEffect, useState } from 'react';
import api, { uploadFile } from '@/lib/api';
import toast from 'react-hot-toast';

const uploadTypes = [
  { type: 'pdfs', label: 'PDF', contentType: 'pdfs', endpoint: 'pdfs' },
  { type: 'notes', label: 'Notes', contentType: 'notes', endpoint: 'notes' },
  { type: 'dpp', label: 'DPP', contentType: 'dpp', endpoint: 'dpp' },
  { type: 'assignments', label: 'Assignments', contentType: 'assignments', endpoint: 'assignments' },
  { type: 'practice_sheets', label: 'Practice Sheets', contentType: 'practice_sheets', endpoint: 'practice_sheets' },
  { type: 'resources', label: 'Resources', contentType: 'resources', endpoint: 'resources' },
  { type: 'videos', label: 'Videos', contentType: 'videos', endpoint: 'videos' },
  { type: 'images', label: 'Images', contentType: 'images', endpoint: 'images' },
  { type: 'zip', label: 'ZIP Files', contentType: 'zip', endpoint: 'zip' },
];

export default function UploadsAdmin() {
  const [chapters, setChapters] = useState<any[]>([]);
  const [batches, setBatches] = useState<any[]>([]);
  const [form, setForm] = useState({ chapter_id: '', batch_id: '', title: '', content: '', uploadType: 'pdfs', resource_type: 'other' });

  useEffect(() => {
    api.get('/chapters').then(({ data }) => setChapters(data.data || []));
    api.get('/batches').then(({ data }) => setBatches(data.data || []));
  }, []);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    const fileInput = document.getElementById('upload-file') as HTMLInputElement;
    const file = fileInput?.files?.[0];
    if (!file && !form.content) { toast.error('File or content required'); return; }

    try {
      const formData = new FormData();
      if (file) formData.append('file', file);
      formData.append('chapter_id', form.chapter_id);
      formData.append('title', form.title);
      if (form.uploadType === 'notes') formData.append('content', form.content);
      if (form.uploadType === 'resources') formData.append('resource_type', form.resource_type);

      await api.post(`/content/${form.uploadType}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success('Uploaded successfully');
      setForm({ ...form, title: '', content: '' });
      if (fileInput) fileInput.value = '';
    } catch (err: any) { toast.error(err.response?.data?.message || 'Upload failed'); }
  };

  const handleAnnouncement = async () => {
    if (!form.batch_id || !form.title) return;
    await api.post('/content/announcements', { batch_id: parseInt(form.batch_id), title: form.title, content: form.content });
    toast.success('Announcement created');
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Upload Center</h1>
      <div className="grid lg:grid-cols-2 gap-6">
        <form onSubmit={handleUpload} className="card space-y-3">
          <h2 className="font-bold text-white">Upload Content</h2>
          <select className="input-field" value={form.uploadType} onChange={(e) => setForm({ ...form, uploadType: e.target.value })}>
            {uploadTypes.map((t) => <option key={t.type} value={t.endpoint}>{t.label}</option>)}
          </select>
          <select className="input-field" value={form.chapter_id} onChange={(e) => setForm({ ...form, chapter_id: e.target.value })} required>
            <option value="">Select Chapter</option>{chapters.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <input className="input-field" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          {form.uploadType === 'notes' && <textarea className="input-field" placeholder="Note Content (for text notes)" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={4} />}
          {form.uploadType === 'resources' && (
            <select className="input-field" value={form.resource_type} onChange={(e) => setForm({ ...form, resource_type: e.target.value })}>
              {['pdf','video','notes','zip','image','ebook','pyq','sample_paper','formula_sheet','certificate','other'].map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          )}
          <input id="upload-file" type="file" className="text-sm" />
          <button type="submit" className="btn-primary w-full">Upload</button>
        </form>

        <form onSubmit={(e) => { e.preventDefault(); handleAnnouncement(); }} className="card space-y-3">
          <h2 className="font-bold text-white">Create Announcement</h2>
          <select className="input-field" value={form.batch_id} onChange={(e) => setForm({ ...form, batch_id: e.target.value })} required>
            <option value="">Select Batch</option>{batches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
          <input className="input-field" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <textarea className="input-field" placeholder="Content" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={4} required />
          <button type="submit" className="btn-primary w-full">Post Announcement</button>
        </form>
      </div>
    </div>
  );
}
