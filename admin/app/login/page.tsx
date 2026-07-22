'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import { Shield } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@studyzenith.com');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', { email, password });
      if (!['admin', 'superadmin'].includes(data.data.user.role)) {
        toast.error('Admin access only');
        return;
      }
      localStorage.setItem('admin_token', data.data.token);
      localStorage.setItem('admin_user', JSON.stringify(data.data.user));
      toast.success('Welcome, Admin!');
      router.push('/');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <form onSubmit={handleLogin} className="card w-full max-w-md space-y-4">
        <div className="text-center mb-4">
          <Shield className="w-12 h-12 text-zenith-400 mx-auto mb-3" />
          <h1 className="text-2xl font-bold text-white">Admin Login</h1>
          <p className="text-gray-400 text-sm mt-1">StudyZenith Super Admin Panel</p>
        </div>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" placeholder="Admin Email" required />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input-field" placeholder="Password" required />
        <button type="submit" disabled={loading} className="btn-primary w-full">{loading ? 'Logging in...' : 'Login'}</button>
        <p className="text-xs text-gray-500 text-center">Default: admin@studyzenith.com / Admin@123</p>
      </form>
    </div>
  );
}
