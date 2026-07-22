'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import { User, Lock } from 'lucide-react';

export default function ProfilePage() {
  const { user, isAuthenticated } = useAuth();
  const [name, setName] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  useEffect(() => { if (user) setName(user.name); }, [user]);

  const updateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.put('/auth/profile', { name });
      toast.success('Profile updated');
    } catch { toast.error('Update failed'); }
  };

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.put('/auth/change-password', { currentPassword, newPassword });
      toast.success('Password changed');
      setCurrentPassword('');
      setNewPassword('');
    } catch (err: any) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  if (!isAuthenticated) return <div className="max-w-2xl mx-auto px-4 py-8 text-center text-gray-400">Please login</div>;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-8">Profile</h1>
      <form onSubmit={updateProfile} className="card mb-6 space-y-4">
        <h3 className="font-bold flex items-center gap-2"><User className="w-5 h-5 text-zenith-400" /> Personal Info</h3>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input-field" placeholder="Name" />
        <input type="email" value={user?.email || ''} disabled className="input-field opacity-50" />
        <button type="submit" className="btn-primary text-sm">Save Changes</button>
      </form>
      <form onSubmit={changePassword} className="card space-y-4">
        <h3 className="font-bold flex items-center gap-2"><Lock className="w-5 h-5 text-zenith-400" /> Change Password</h3>
        <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className="input-field" placeholder="Current Password" />
        <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="input-field" placeholder="New Password" minLength={6} />
        <button type="submit" className="btn-primary text-sm">Change Password</button>
      </form>
    </div>
  );
}
