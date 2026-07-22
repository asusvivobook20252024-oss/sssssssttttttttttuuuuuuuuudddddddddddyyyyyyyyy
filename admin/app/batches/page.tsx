'use client';

import { useEffect, useState } from 'react';
import api, { uploadFile } from '@/lib/api';
import toast from 'react-hot-toast';
import { Plus, Trash2, Edit2 } from 'lucide-react';

export default function BatchesAdmin() {
  const [batches, setBatches] = useState<any[]>([]);
  const [platforms, setPlatforms] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState({ platform_id: '', name: '', description: '', overview: '', thumbnail: '', banner: '' });

  const load = () => { api.get('/batches').then(({ data }) => setBatches(data.data || [])); api.get('/platforms').then(({ data }) => setPlatforms(data.data || [])); };
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = { ...form, platform_id: parseInt(form.platform_id) };
      if (editId) { await api.put(`/batches/${editId}`, payload); toast.success('Updated'); }
      else { await api.post('/batches', payload); toast.success('Created'); }
      setShowForm(false); setEditId(null); load();
    } catch (err: any) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>, field: 'thumbnail' | 'banner') => {
    const file = e.target.files?.[0]; if (!file) return;
    const r = await uploadFile(file, field === 'thumbnail' ? 'thumbnails' : 'banners');
    setForm({ ...form, [field]: r.path }); toast.success('Uploaded');
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Batch Management</h1>
        <button onClick={() => { setShowForm(true); setEditId(null); }} className="btn-primary flex items-center gap-2"><Plus className="w-4 h-4" /> Add Batch</button>
      </div>
      {showForm && (
        <form onSubmit={handleSubmit} className="card mb-6 space-y-3">
          <select className="input-field" value={form.platform_id} onChange={(e) => setForm({ ...form, platform_id: e.target.value })} required>
            <option value="">Select Platform</option>
            {platforms.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          <input className="input-field" placeholder="Batch Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <textarea className="input-field" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <textarea className="input-field" placeholder="Overview" value={form.overview} onChange={(e) => setForm({ ...form, overview: e.target.value })} />
          <div className="flex gap-4">
            <div><label className="text-xs text-gray-400">Thumbnail</label><input type="file" onChange={(e) => handleFile(e, 'thumbnail')} /></div>
            <div><label className="text-xs text-gray-400">Banner</label><input type="file" onChange={(e) => handleFile(e, 'banner')} /></div>
          </div>
          <div className="flex gap-2"><button type="submit" className="btn-primary">{editId ? 'Update' : 'Create'}</button><button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button></div>
        </form>
      )}
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-gray-400 border-b border-dark-600"><th className="text-left py-3 px-2">Name</th><th className="text-left py-3 px-2">Platform</th><th className="text-right py-3 px-2">Actions</th></tr></thead>
          <tbody>{batches.map((b) => (
            <tr key={b.id} className="border-b border-dark-600/50">
              <td className="py-3 px-2 text-white">{b.name}</td><td className="py-3 px-2 text-gray-400">{b.platform_name}</td>
              <td className="py-3 px-2 text-right">
                <button onClick={() => { setEditId(b.id); setForm({ platform_id: String(b.platform_id), name: b.name, description: b.description || '', overview: b.overview || '', thumbnail: b.thumbnail || '', banner: b.banner || '' }); setShowForm(true); }} className="btn-secondary text-xs mr-2"><Edit2 className="w-3 h-3 inline" /> Edit</button>
                <button onClick={async () => { if (confirm('Delete?')) { await api.delete(`/batches/${b.id}`); toast.success('Deleted'); load(); } }} className="btn-danger text-xs"><Trash2 className="w-3 h-3 inline" /></button>
              </td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}
