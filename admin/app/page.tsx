'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Users, GraduationCap, Layers, Play, Download } from 'lucide-react';

export default function AdminDashboard() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    api.get('/admin/dashboard').then(({ data }) => setData(data.data)).catch(() => {});
  }, []);

  const stats = [
    { label: 'Users', value: data?.stats?.users || 0, icon: Users, color: 'text-blue-400' },
    { label: 'Platforms', value: data?.stats?.platforms || 0, icon: GraduationCap, color: 'text-purple-400' },
    { label: 'Batches', value: data?.stats?.batches || 0, icon: Layers, color: 'text-green-400' },
    { label: 'Lectures', value: data?.stats?.lectures || 0, icon: Play, color: 'text-yellow-400' },
    { label: 'Downloads', value: data?.stats?.downloads || 0, icon: Download, color: 'text-red-400' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="card text-center">
            <s.icon className={`w-8 h-8 ${s.color} mx-auto mb-2`} />
            <div className="text-2xl font-bold text-white">{s.value}</div>
            <div className="text-xs text-gray-500">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="font-bold text-white mb-4">Recent Users</h2>
          {data?.recentUsers?.length ? data.recentUsers.map((u: any) => (
            <div key={u.id} className="flex justify-between py-2 border-b border-dark-600 last:border-0 text-sm">
              <span className="text-white">{u.name}</span>
              <span className="text-gray-500">{u.email}</span>
            </div>
          )) : <p className="text-gray-500 text-sm">No users yet</p>}
        </div>
        <div className="card">
          <h2 className="font-bold text-white mb-4">Activity Logs</h2>
          {data?.recentLogs?.length ? data.recentLogs.slice(0, 8).map((l: any) => (
            <div key={l.id} className="py-2 border-b border-dark-600 last:border-0 text-sm">
              <span className="text-zenith-400">{l.action}</span>
              <span className="text-gray-500 ml-2">{l.user_name || 'System'}</span>
            </div>
          )) : <p className="text-gray-500 text-sm">No activity yet</p>}
        </div>
      </div>
    </div>
  );
}
