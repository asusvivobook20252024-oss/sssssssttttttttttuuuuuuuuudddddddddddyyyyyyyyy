'use client';

import { useEffect, useState } from 'react';
import api, { uploadFile } from '@/lib/api';
import toast from 'react-hot-toast';
import { Plus, Trash2 } from 'lucide-react';

export default function LecturesAdmin() {
  const [lectures, setLectures] = useState<any[]>([]);
  const [chapters, setChapters] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ chapter_id: '', title: '', description: '', video_url: '', video_path: '', duration: 0 });

  const load = () => { api.get('/lectures').then(({ data }) => setLectures(data.data || [])); api.get('/chapters').then(({ data }) => setChapters(data.data || [])); };
  useEffect(() => { load(); }, []);

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return;
    const r = await uploadFile(file, 'videos');
    setForm({ ...form, video_path: r.path }); toast.success('Video uploaded');
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Lecture Management</h1>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2"><Plus className="w-4 h-4" /> Add Lecture</button>
      </div>
      {showForm && (
        <form onSubmit={async (e) => { e.preventDefault(); await api.post('/lectures', { ...form, chapter_id: parseInt(form.chapter_id), duration: parseInt(String(form.duration)) || 0 }); toast.success('Created'); setShowForm(false); load(); }} className="card mb-6 space-y-3">
          <select className="input-field" value={form.chapter_id} onChange={(e) => setForm({ ...form, chapter_id: e.target.value })} required>
            <option value="">Select Chapter</option>{chapters.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <input className="input-field" placeholder="Lecture Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <textarea className="input-field" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <input className="input-field" placeholder="Video URL (optional)" value={form.video_url} onChange={(e) => setForm({ ...form, video_url: e.target.value })} />
          <div><label className="text-xs text-gray-400">Upload Video</label><input type="file" accept="video/*" onChange={handleVideoUpload} /></div>
          <input className="input-field" type="number" placeholder="Duration (seconds)" value={form.duration} onChange={(e) => setForm({ ...form, duration: parseInt(e.target.value) || 0 })} />
          <div className="flex gap-2"><button type="submit" className="btn-primary">Create</button><button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button></div>
        </form>
      )}
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-gray-400 border-b border-dark-600"><th className="text-left py-3 px-2">Title</th><th className="text-left py-3 px-2">Chapter</th><th className="text-right py-3 px-2">Actions</th></tr></thead>
          <tbody>{lectures.map((l) => (
            <tr key={l.id} className="border-b border-dark-600/50">
              <td className="py-3 px-2 text-white">{l.title}</td><td className="py-3 px-2 text-gray-400">{l.chapter_name}</td>
              <td className="py-3 px-2 text-right"><button onClick={async () => { if (confirm('Delete?')) { await api.delete(`/lectures/${l.id}`); toast.success('Deleted'); load(); } }} className="btn-danger text-xs"><Trash2 className="w-3 h-3 inline" /></button></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}
