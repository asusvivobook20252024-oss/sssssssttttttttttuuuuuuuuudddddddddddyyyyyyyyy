'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { getImageUrl } from '@/lib/api';
import { GraduationCap, ArrowRight } from 'lucide-react';

interface Platform {
  id: number;
  name: string;
  slug: string;
  description: string;
  logo: string | null;
  banner: string | null;
}

const colors = [
  'from-blue-600/20 to-cyan-600/20',
  'from-purple-600/20 to-pink-600/20',
  'from-emerald-600/20 to-teal-600/20',
  'from-orange-600/20 to-amber-600/20',
  'from-rose-600/20 to-red-600/20',
  'from-indigo-600/20 to-violet-600/20',
];

export default function PlatformCard({ platform, index }: { platform: Platform; index: number }) {
  const colorClass = colors[index % colors.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <Link href={`/platform/${platform.slug}`}>
        <div className={`card group cursor-pointer overflow-hidden relative h-full`}>
          <div className={`absolute inset-0 bg-gradient-to-br ${colorClass} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
          <div className="relative z-10">
            <div className="w-16 h-16 rounded-2xl bg-dark-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              {platform.logo ? (
                <img src={getImageUrl(platform.logo)!} alt={platform.name} className="w-12 h-12 rounded-xl object-cover" />
              ) : (
                <GraduationCap className="w-8 h-8 text-zenith-400" />
              )}
            </div>
            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-zenith-300 transition-colors">{platform.name}</h3>
            <p className="text-gray-400 text-sm line-clamp-2 mb-4">{platform.description}</p>
            <div className="flex items-center text-zenith-400 text-sm font-medium group-hover:gap-2 transition-all">
              Explore <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
