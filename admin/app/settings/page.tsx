'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import toast from 'react-hot-toast';

export default function SettingsAdmin() {
  const [settings, setSettings] = useState<any>({});

  useEffect(() => { api.get('/settings').then(({ data }) => setSettings(data.data || {})); }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.put('/settings', settings);
    toast.success('Settings saved');
  };

  const fields = [
    { key: 'site_name', label: 'Site Name', group: 'General' },
    { key: 'site_tagline', label: 'Tagline', group: 'General' },
    { key: 'site_logo', label: 'Logo URL', group: 'General' },
    { key: 'footer_text', label: 'Footer Text', group: 'General' },
    { key: 'theme', label: 'Theme (dark/light)', group: 'Appearance' },
    { key: 'seo_title', label: 'SEO Title', group: 'SEO' },
    { key: 'seo_description', label: 'SEO Description', group: 'SEO' },
    { key: 'seo_keywords', label: 'SEO Keywords', group: 'SEO' },
    { key: 'analytics_code', label: 'Analytics Code', group: 'Analytics' },
    { key: 'download_enabled', label: 'Downloads Enabled (1/0)', group: 'Downloads' },
    { key: 'google_login_enabled', label: 'Google Login (1/0)', group: 'Auth' },
    { key: 'otp_enabled', label: 'OTP Enabled (1/0)', group: 'Auth' },
    { key: 'email_verification_required', label: 'Email Verification (1/0)', group: 'Auth' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Website Settings</h1>
      <form onSubmit={handleSave} className="card max-w-2xl space-y-4">
        {fields.map((f) => (
          <div key={f.key}>
            <label className="text-sm text-gray-400 block mb-1">{f.label} <span className="text-xs text-gray-600">({f.group})</span></label>
            <input className="input-field" value={settings[f.key] || ''} onChange={(e) => setSettings({ ...settings, [f.key]: e.target.value })} />
          </div>
        ))}
        <button type="submit" className="btn-primary">Save All Settings</button>
      </form>
    </div>
  );
}
