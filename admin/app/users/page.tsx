'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import toast from 'react-hot-toast';

export default function UsersAdmin() {
  const [users, setUsers] = useState<any[]>([]);
  const load = () => api.get('/admin/users').then(({ data }) => setUsers(data.data || []));
  useEffect(() => { load(); }, []);

  const updateRole = async (id: number, role: string) => {
    await api.put(`/admin/users/${id}`, { role });
    toast.success('Updated'); load();
  };

  const toggleActive = async (id: number, is_active: number) => {
    await api.put(`/admin/users/${id}`, { is_active: is_active ? 0 : 1 });
    toast.success('Updated'); load();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">User Management</h1>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-gray-400 border-b border-dark-600"><th className="text-left py-3 px-2">Name</th><th className="text-left py-3 px-2">Email</th><th className="text-left py-3 px-2">Role</th><th className="text-left py-3 px-2">Status</th><th className="text-right py-3 px-2">Actions</th></tr></thead>
          <tbody>{users.map((u) => (
            <tr key={u.id} className="border-b border-dark-600/50">
              <td className="py-3 px-2 text-white">{u.name}</td><td className="py-3 px-2 text-gray-400">{u.email}</td>
              <td className="py-3 px-2">
                <select value={u.role} onChange={(e) => updateRole(u.id, e.target.value)} className="bg-dark-700 border border-dark-500 rounded px-2 py-1 text-xs" disabled={u.role === 'superadmin'}>
                  <option value="user">User</option><option value="admin">Admin</option><option value="superadmin">Super Admin</option>
                </select>
              </td>
              <td className="py-3 px-2"><span className={`px-2 py-0.5 rounded text-xs ${u.is_active ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>{u.is_active ? 'Active' : 'Inactive'}</span></td>
              <td className="py-3 px-2 text-right">
                {u.role !== 'superadmin' && <button onClick={() => toggleActive(u.id, u.is_active)} className="btn-secondary text-xs">{u.is_active ? 'Deactivate' : 'Activate'}</button>}
              </td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}
