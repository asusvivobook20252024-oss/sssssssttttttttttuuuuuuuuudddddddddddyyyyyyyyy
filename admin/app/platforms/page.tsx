'use client';

import { useEffect, useState } from 'react';
import api, { uploadFile } from '@/lib/api';
import toast from 'react-hot-toast';
import { Plus, Trash2, Edit2 } from 'lucide-react';

export default function PlatformsAdmin() {
  const [platforms, setPlatforms] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState({ name: '', description: '', logo: '', banner: '' });

  const load = () => api.get('/platforms?active=false').then(({ data }) => setPlatforms(data.data || []));
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editId) {
        await api.put(`/platforms/${editId}`, form);
        toast.success('Platform updated');
      } else {
        await api.post('/platforms', form);
        toast.success('Platform created');
      }
      setShowForm(false);
      setEditId(null);
      setForm({ name: '', description: '', logo: '', banner: '' });
      load();
    } catch (err: any) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this platform?')) return;
    await api.delete(`/platforms/${id}`);
    toast.success('Deleted');
    load();
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: 'logo' | 'banner') => {
    const file = e.target.files?.[0];
    if (!file) return;
    const result = await uploadFile(file, 'banners');
    setForm({ ...form, [field]: result.path });
    toast.success('Uploaded');
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Platform Management</h1>
        <button onClick={() => { setShowForm(true); setEditId(null); setForm({ name: '', description: '', logo: '', banner: '' }); }} className="btn-primary flex items-center gap-2"><Plus className="w-4 h-4" /> Add Platform</button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="card mb-6 space-y-3">
          <input className="input-field" placeholder="Platform Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <textarea className="input-field" placeholder="Description" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <div className="flex gap-4">
            <div><label className="text-xs text-gray-400">Logo</label><input type="file" onChange={(e) => handleFileUpload(e, 'logo')} className="text-sm" /></div>
            <div><label className="text-xs text-gray-400">Banner</label><input type="file" onChange={(e) => handleFileUpload(e, 'banner')} className="text-sm" /></div>
          </div>
          <div className="flex gap-2">
            <button type="submit" className="btn-primary">{editId ? 'Update' : 'Create'}</button>
            <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
          </div>
        </form>
      )}

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-gray-400 border-b border-dark-600">
            <th className="text-left py-3 px-2">Name</th><th className="text-left py-3 px-2">Slug</th><th className="text-left py-3 px-2">Status</th><th className="text-right py-3 px-2">Actions</th>
          </tr></thead>
          <tbody>
            {platforms.map((p) => (
              <tr key={p.id} className="border-b border-dark-600/50">
                <td className="py-3 px-2 text-white">{p.name}</td>
                <td className="py-3 px-2 text-gray-400">{p.slug}</td>
                <td className="py-3 px-2"><span className={`px-2 py-0.5 rounded text-xs ${p.is_active ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>{p.is_active ? 'Active' : 'Inactive'}</span></td>
                <td className="py-3 px-2 text-right">
                  <button onClick={() => { setEditId(p.id); setForm({ name: p.name, description: p.description || '', logo: p.logo || '', banner: p.banner || '' }); setShowForm(true); }} className="btn-secondary text-xs mr-2 inline-flex items-center gap-1"><Edit2 className="w-3 h-3" /> Edit</button>
                  <button onClick={() => handleDelete(p.id)} className="btn-danger text-xs inline-flex items-center gap-1"><Trash2 className="w-3 h-3" /> Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
