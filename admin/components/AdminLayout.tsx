'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  LayoutDashboard, GraduationCap, Layers, BookOpen, FileText, Play, Upload,
  Users, Bell, Settings, Download, Activity, Shield, LogOut, Menu, X, Database
} from 'lucide-react';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/platforms', label: 'Platforms', icon: GraduationCap },
  { href: '/batches', label: 'Batches', icon: Layers },
  { href: '/subjects', label: 'Subjects', icon: BookOpen },
  { href: '/chapters', label: 'Chapters', icon: FileText },
  { href: '/lectures', label: 'Lectures', icon: Play },
  { href: '/uploads', label: 'Upload Center', icon: Upload },
  { href: '/users', label: 'Users', icon: Users },
  { href: '/notifications', label: 'Notifications', icon: Bell },
  { href: '/downloads', label: 'Download Control', icon: Download },
  { href: '/settings', label: 'Website Settings', icon: Settings },
  { href: '/logs', label: 'Activity Logs', icon: Activity },
  { href: '/security', label: 'Security', icon: Shield },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const isLogin = pathname === '/login';

  useEffect(() => {
    if (!isLogin) {
      const token = localStorage.getItem('admin_token');
      if (!token) router.push('/login');
    }
  }, [isLogin, router, pathname]);

  if (isLogin) return <>{children}</>;

  const logout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    router.push('/login');
  };

  return (
    <div className="flex min-h-screen">
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-dark-800 border-r border-dark-600 transform transition-transform lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-5 border-b border-dark-600">
          <h1 className="text-lg font-bold bg-gradient-to-r from-zenith-400 to-purple-400 bg-clip-text text-transparent">StudyZenith Admin</h1>
          <p className="text-xs text-gray-500 mt-1">Super Admin Panel</p>
        </div>
        <nav className="p-3 space-y-1 overflow-y-auto h-[calc(100vh-140px)]">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)}
              className={`sidebar-link ${pathname === item.href ? 'active' : ''}`}>
              <item.icon className="w-4 h-4" /> {item.label}
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-dark-600">
          <button onClick={logout} className="sidebar-link w-full text-red-400 hover:text-red-300">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <div className="flex-1 lg:ml-64">
        <header className="sticky top-0 z-30 bg-dark-800/80 backdrop-blur border-b border-dark-600 px-4 py-3 flex items-center gap-4">
          <button className="lg:hidden" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <span className="text-sm text-gray-400">Designed by Rajeev Kumar</span>
        </header>
        <main className="p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}
