'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import { Plus, Trash2 } from 'lucide-react';

export default function ChaptersAdmin() {
  const [chapters, setChapters] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ subject_id: '', name: '', description: '' });

  const load = () => { api.get('/chapters').then(({ data }) => setChapters(data.data || [])); api.get('/subjects').then(({ data }) => setSubjects(data.data || [])); };
  useEffect(() => { load(); }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Chapter Management</h1>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2"><Plus className="w-4 h-4" /> Add Chapter</button>
      </div>
      {showForm && (
        <form onSubmit={async (e) => { e.preventDefault(); await api.post('/chapters', { ...form, subject_id: parseInt(form.subject_id) }); toast.success('Created'); setShowForm(false); load(); }} className="card mb-6 space-y-3">
          <select className="input-field" value={form.subject_id} onChange={(e) => setForm({ ...form, subject_id: e.target.value })} required>
            <option value="">Select Subject</option>{subjects.map((s) => <option key={s.id} value={s.id}>{s.name} ({s.batch_name})</option>)}
          </select>
          <input className="input-field" placeholder="Chapter Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <textarea className="input-field" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <div className="flex gap-2"><button type="submit" className="btn-primary">Create</button><button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button></div>
        </form>
      )}
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-gray-400 border-b border-dark-600"><th className="text-left py-3 px-2">Name</th><th className="text-left py-3 px-2">Subject</th><th className="text-right py-3 px-2">Actions</th></tr></thead>
          <tbody>{chapters.map((c) => (
            <tr key={c.id} className="border-b border-dark-600/50">
              <td className="py-3 px-2 text-white">{c.name}</td><td className="py-3 px-2 text-gray-400">{c.subject_name}</td>
              <td className="py-3 px-2 text-right"><button onClick={async () => { if (confirm('Delete?')) { await api.delete(`/chapters/${c.id}`); toast.success('Deleted'); load(); } }} className="btn-danger text-xs"><Trash2 className="w-3 h-3 inline" /></button></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}
