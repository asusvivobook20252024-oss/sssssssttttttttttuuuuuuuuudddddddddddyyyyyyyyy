'use client';

import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

interface ComingSoonProps {
  title: string;
  description?: string;
}

export default function ComingSoon({ title, description }: ComingSoonProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="card text-center py-16 border-dashed border-zenith-600/20"
    >
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-zenith-600/10 flex items-center justify-center">
        <Clock className="w-8 h-8 text-zenith-400" />
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-400 text-sm max-w-md mx-auto">{description || 'This feature is coming soon. Stay tuned for updates!'}</p>
      <span className="inline-block mt-4 px-4 py-1.5 rounded-full bg-zenith-600/10 text-zenith-400 text-xs font-semibold uppercase tracking-wider">
        Coming Soon
      </span>
    </motion.div>
  );
}
