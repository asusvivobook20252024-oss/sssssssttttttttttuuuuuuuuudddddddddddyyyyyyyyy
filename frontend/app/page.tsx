'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from '@/lib/api';
import PlatformCard from '@/components/PlatformCard';
import { Sparkles, TrendingUp, Award, Zap } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const [platforms, setPlatforms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/platforms').then(({ data }) => {
      setPlatforms(data.data || []);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-zenith-600/10 via-transparent to-transparent" />
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-zenith-600/20 rounded-full blur-[100px]" />
        <div className="absolute top-40 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto px-4 py-20 sm:py-28 relative">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zenith-600/10 border border-zenith-600/20 text-zenith-400 text-sm mb-6">
              <Sparkles className="w-4 h-4" /> Premium Educational Platform
            </div>
            <h1 className="text-4xl sm:text-6xl font-bold mb-6">
              Reach Your <span className="gradient-text">Academic Zenith</span>
            </h1>
            <p className="text-gray-400 text-lg sm:text-xl mb-8 leading-relaxed">
              Access unlimited lectures, notes, PDFs, and practice materials from top coaching platforms — all in one place.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="#platforms" className="btn-primary">Explore Platforms</Link>
              <Link href="/signup" className="btn-secondary">Get Started Free</Link>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-4xl mx-auto">
            {[
              { icon: TrendingUp, label: 'Unlimited Content', value: '10K+' },
              { icon: Award, label: 'Top Platforms', value: '50+' },
              { icon: Zap, label: 'Fast Downloads', value: 'Instant' },
              { icon: Sparkles, label: 'Premium Quality', value: '100%' },
            ].map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.1 }} className="card text-center py-4">
                <stat.icon className="w-6 h-6 text-zenith-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-gray-500">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section id="platforms" className="max-w-7xl mx-auto px-4 py-16">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-3">Choose Your Platform</h2>
          <p className="text-gray-400">Select from top educational platforms and start learning today</p>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="card h-48 animate-pulse bg-dark-700" />
            ))}
          </div>
        ) : platforms.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-gray-400">No platforms available yet. Admin can add platforms from the admin panel.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {platforms.map((platform: any, i: number) => (
              <PlatformCard key={platform.id} platform={platform} index={i} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
