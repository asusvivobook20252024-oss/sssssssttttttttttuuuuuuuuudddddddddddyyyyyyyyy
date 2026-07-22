'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X, Sun, Moon, User, LogOut, BookOpen } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [dark, setDark] = useState(true);
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-zenith-500 to-purple-600 flex items-center justify-center shadow-lg shadow-zenith-600/30 group-hover:scale-105 transition-transform">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text hidden sm:block">StudyZenith</span>
          </Link>

          <div className="hidden md:flex items-center gap-2 flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="w-full relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search platforms, batches, lectures..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field pl-10 py-2 text-sm"
              />
            </form>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button onClick={() => setDark(!dark)} className="p-2 rounded-lg hover:bg-dark-600 transition-colors" aria-label="Toggle theme">
              {dark ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-zenith-400" />}
            </button>
            {isAuthenticated ? (
              <>
                <Link href="/dashboard" className="btn-secondary text-sm py-2 px-4 flex items-center gap-2">
                  <User className="w-4 h-4" /> {user?.name?.split(' ')[0]}
                </Link>
                <button onClick={logout} className="p-2 rounded-lg hover:bg-red-500/10 text-red-400 transition-colors">
                  <LogOut className="w-5 h-5" />
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="btn-secondary text-sm py-2 px-4">Login</Link>
                <Link href="/signup" className="btn-primary text-sm py-2 px-4">Sign Up</Link>
              </>
            )}
          </div>

          <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-dark-600 bg-dark-800/95 backdrop-blur-xl"
          >
            <div className="px-4 py-4 space-y-3">
              <form onSubmit={handleSearch}>
                <input type="text" placeholder="Search..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="input-field text-sm" />
              </form>
              {isAuthenticated ? (
                <>
                  <Link href="/dashboard" className="block btn-secondary text-center text-sm" onClick={() => setMenuOpen(false)}>Dashboard</Link>
                  <button onClick={() => { logout(); setMenuOpen(false); }} className="w-full btn-secondary text-sm text-red-400">Logout</button>
                </>
              ) : (
                <>
                  <Link href="/login" className="block btn-secondary text-center text-sm" onClick={() => setMenuOpen(false)}>Login</Link>
                  <Link href="/signup" className="block btn-primary text-center text-sm" onClick={() => setMenuOpen(false)}>Sign Up</Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
