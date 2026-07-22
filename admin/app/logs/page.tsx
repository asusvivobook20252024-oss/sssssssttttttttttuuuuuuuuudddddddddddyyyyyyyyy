'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';

export default function LogsAdmin() {
  const [logs, setLogs] = useState<any[]>([]);
  useEffect(() => { api.get('/admin/logs').then(({ data }) => setLogs(data.data || [])); }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Activity Logs</h1>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-gray-400 border-b border-dark-600"><th className="text-left py-3 px-2">Action</th><th className="text-left py-3 px-2">User</th><th className="text-left py-3 px-2">Entity</th><th className="text-left py-3 px-2">IP</th><th className="text-left py-3 px-2">Date</th></tr></thead>
          <tbody>{logs.map((l) => (
            <tr key={l.id} className="border-b border-dark-600/50">
              <td className="py-3 px-2 text-zenith-400">{l.action}</td><td className="py-3 px-2 text-white">{l.user_name || 'System'}</td>
              <td className="py-3 px-2 text-gray-400">{l.entity_type} #{l.entity_id}</td><td className="py-3 px-2 text-gray-500">{l.ip_address}</td>
              <td className="py-3 px-2 text-gray-500">{new Date(l.created_at).toLocaleString()}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}
