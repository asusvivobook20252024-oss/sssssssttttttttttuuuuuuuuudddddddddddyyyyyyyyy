'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import { Plus } from 'lucide-react';

export default function DownloadsAdmin() {
  const [perms, setPerms] = useState<any[]>([]);
  const [form, setForm] = useState({ resource_type: 'global', file_type: 'all', download_enabled: 1, login_required: 0, is_free: 1, max_downloads: 0 });

  const load = () => api.get('/admin/download-permissions').then(({ data }) => setPerms(data.data || []));
  useEffect(() => { load(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post('/admin/download-permissions', form);
    toast.success('Permission added'); load();
  };

  const togglePerm = async (id: number, field: string, value: number) => {
    await api.put(`/admin/download-permissions/${id}`, { [field]: value ? 0 : 1 });
    load();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Download Control</h1>
      <form onSubmit={handleCreate} className="card mb-6 space-y-3 max-w-lg">
        <select className="input-field" value={form.resource_type} onChange={(e) => setForm({ ...form, resource_type: e.target.value })}>
          {['global','platform','batch','subject','chapter','lecture','file'].map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <select className="input-field" value={form.file_type} onChange={(e) => setForm({ ...form, file_type: e.target.value })}>
          {['all','video','pdf','notes','dpp','assignment','practice_sheet','resource','zip','image'].map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!form.download_enabled} onChange={(e) => setForm({ ...form, download_enabled: e.target.checked ? 1 : 0 })} /> Enable Download</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!form.login_required} onChange={(e) => setForm({ ...form, login_required: e.target.checked ? 1 : 0 })} /> Login Required</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!form.is_free} onChange={(e) => setForm({ ...form, is_free: e.target.checked ? 1 : 0 })} /> Free Download</label>
        <input className="input-field" type="number" placeholder="Max Downloads (0 = unlimited)" value={form.max_downloads} onChange={(e) => setForm({ ...form, max_downloads: parseInt(e.target.value) || 0 })} />
        <button type="submit" className="btn-primary flex items-center gap-2"><Plus className="w-4 h-4" /> Add Permission</button>
      </form>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-gray-400 border-b border-dark-600"><th className="text-left py-3 px-2">Type</th><th className="text-left py-3 px-2">File</th><th className="text-left py-3 px-2">Enabled</th><th className="text-left py-3 px-2">Login Req.</th><th className="text-left py-3 px-2">Free</th></tr></thead>
          <tbody>{perms.map((p) => (
            <tr key={p.id} className="border-b border-dark-600/50">
              <td className="py-3 px-2 text-white">{p.resource_type}</td><td className="py-3 px-2 text-gray-400">{p.file_type}</td>
              <td className="py-3 px-2"><button onClick={() => togglePerm(p.id, 'download_enabled', p.download_enabled)} className={`px-2 py-0.5 rounded text-xs ${p.download_enabled ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>{p.download_enabled ? 'Yes' : 'No'}</button></td>
              <td className="py-3 px-2"><button onClick={() => togglePerm(p.id, 'login_required', p.login_required)} className="text-xs text-gray-400">{p.login_required ? 'Yes' : 'No'}</button></td>
              <td className="py-3 px-2 text-gray-400">{p.is_free ? 'Yes' : 'No'}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}
