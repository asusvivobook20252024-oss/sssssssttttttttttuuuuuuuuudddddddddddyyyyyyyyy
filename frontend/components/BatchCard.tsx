'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { getImageUrl } from '@/lib/api';
import { Users, Heart, Play } from 'lucide-react';

interface Batch {
  id: number;
  name: string;
  slug: string;
  description: string;
  thumbnail: string | null;
  platform_slug?: string;
}

export default function BatchCard({ batch, platformSlug }: { batch: Batch; platformSlug: string }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} whileHover={{ y: -4 }}>
      <Link href={`/platform/${platformSlug}/batch/${batch.slug}`}>
        <div className="card group cursor-pointer overflow-hidden p-0">
          <div className="relative h-40 bg-gradient-to-br from-dark-600 to-dark-700 overflow-hidden">
            {batch.thumbnail ? (
              <img src={getImageUrl(batch.thumbnail)!} alt={batch.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-zenith-600/30 to-purple-600/30">
                <Play className="w-12 h-12 text-zenith-400/50" />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent" />
          </div>
          <div className="p-5">
            <h3 className="font-bold text-white mb-1 group-hover:text-zenith-300 transition-colors">{batch.name}</h3>
            <p className="text-gray-400 text-sm line-clamp-2">{batch.description}</p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
