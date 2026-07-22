'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import { Plus, Trash2 } from 'lucide-react';

export default function NotificationsAdmin() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [form, setForm] = useState({ title: '', message: '', notification_type: 'system', is_global: true });

  const load = () => api.get('/notifications/admin/all').then(({ data }) => setNotifications(data.data || []));
  useEffect(() => { load(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post('/notifications', { ...form, is_global: form.is_global ? 1 : 0 });
    toast.success('Notification sent'); setForm({ title: '', message: '', notification_type: 'system', is_global: true }); load();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Notification Management</h1>
      <form onSubmit={handleCreate} className="card mb-6 space-y-3 max-w-lg">
        <input className="input-field" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
        <textarea className="input-field" placeholder="Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
        <select className="input-field" value={form.notification_type} onChange={(e) => setForm({ ...form, notification_type: e.target.value })}>
          <option value="system">System</option><option value="lecture">New Lecture</option><option value="pdf">New PDF</option><option value="notes">New Notes</option><option value="announcement">Announcement</option>
        </select>
        <label className="flex items-center gap-2 text-sm text-gray-400"><input type="checkbox" checked={form.is_global} onChange={(e) => setForm({ ...form, is_global: e.target.checked })} /> Send to all users</label>
        <button type="submit" className="btn-primary flex items-center gap-2"><Plus className="w-4 h-4" /> Send Notification</button>
      </form>
      <div className="card space-y-3">
        {notifications.map((n) => (
          <div key={n.id} className="flex justify-between items-start py-2 border-b border-dark-600 last:border-0">
            <div><h3 className="text-white text-sm font-medium">{n.title}</h3><p className="text-gray-400 text-xs mt-1">{n.message}</p></div>
            <button onClick={async () => { await api.delete(`/notifications/${n.id}`); load(); }} className="btn-danger text-xs"><Trash2 className="w-3 h-3" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}
