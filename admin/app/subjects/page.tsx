'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import { Plus, Trash2 } from 'lucide-react';

function CrudPage({ title, endpoint, parentKey, parentLabel, parentEndpoint, fields }: any) {
  const [items, setItems] = useState<any[]>([]);
  const [parents, setParents] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<any>({});

  const load = () => {
    api.get(endpoint).then(({ data }) => setItems(data.data || []));
    if (parentEndpoint) api.get(parentEndpoint).then(({ data }) => setParents(data.data || []));
  };
  useEffect(() => { load(); const init: any = {}; fields.forEach((f: any) => init[f.key] = ''); if (parentKey) init[parentKey] = ''; setForm(init); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = { ...form };
      if (parentKey) payload[parentKey] = parseInt(form[parentKey]);
      await api.post(endpoint.replace(/^\//, ''), payload);
      toast.success('Created'); setShowForm(false); load();
    } catch (err: any) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">{title}</h1>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2"><Plus className="w-4 h-4" /> Add</button>
      </div>
      {showForm && (
        <form onSubmit={handleSubmit} className="card mb-6 space-y-3">
          {parentKey && (
            <select className="input-field" value={form[parentKey]} onChange={(e) => setForm({ ...form, [parentKey]: e.target.value })} required>
              <option value="">Select {parentLabel}</option>
              {parents.map((p: any) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          )}
          {fields.map((f: any) => f.type === 'textarea' ? (
            <textarea key={f.key} className="input-field" placeholder={f.label} value={form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
          ) : (
            <input key={f.key} className="input-field" placeholder={f.label} value={form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} required={f.required !== false} />
          ))}
          <div className="flex gap-2"><button type="submit" className="btn-primary">Create</button><button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button></div>
        </form>
      )}
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-gray-400 border-b border-dark-600"><th className="text-left py-3 px-2">Name</th>{parentLabel && <th className="text-left py-3 px-2">{parentLabel}</th>}<th className="text-right py-3 px-2">Actions</th></tr></thead>
          <tbody>{items.map((item) => (
            <tr key={item.id} className="border-b border-dark-600/50">
              <td className="py-3 px-2 text-white">{item.name || item.title}</td>
              {parentLabel && <td className="py-3 px-2 text-gray-400">{item.batch_name || item.subject_name || item.chapter_name}</td>}
              <td className="py-3 px-2 text-right">
                <button onClick={async () => { if (confirm('Delete?')) { await api.delete(`${endpoint}/${item.id}`); toast.success('Deleted'); load(); } }} className="btn-danger text-xs"><Trash2 className="w-3 h-3 inline" /></button>
              </td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}

export default function SubjectsAdmin() {
  return <CrudPage title="Subject Management" endpoint="/subjects" parentKey="batch_id" parentLabel="Batch" parentEndpoint="/batches" fields={[{ key: 'name', label: 'Subject Name' }, { key: 'description', label: 'Description', type: 'textarea' }]} />;
}
