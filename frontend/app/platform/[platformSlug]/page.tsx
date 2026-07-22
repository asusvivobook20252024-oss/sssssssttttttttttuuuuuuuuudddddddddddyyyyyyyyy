'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import api, { getImageUrl } from '@/lib/api';
import BatchCard from '@/components/BatchCard';
import { Search, GraduationCap } from 'lucide-react';

export default function PlatformPage() {
  const params = useParams();
  const platformSlug = params.platformSlug as string;
  const [platform, setPlatform] = useState<any>(null);
  const [batches, setBatches] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get(`/platforms/${platformSlug}`),
      api.get(`/batches/platform/${platformSlug}${search ? `?search=${search}` : ''}`),
    ]).then(([platformRes, batchesRes]) => {
      setPlatform(platformRes.data.data);
      setBatches(batchesRes.data.data || []);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [platformSlug, search]);

  if (loading) return <div className="max-w-7xl mx-auto px-4 py-8"><div className="card h-64 animate-pulse" /></div>;
  if (!platform) return <div className="max-w-7xl mx-auto px-4 py-8 text-center text-gray-400">Platform not found</div>;

  return (
    <div>
      <div className="relative h-48 sm:h-64 bg-gradient-to-r from-zenith-600/30 to-purple-600/30 overflow-hidden">
        {platform.banner && <img src={getImageUrl(platform.banner)!} alt="" className="w-full h-full object-cover opacity-40" />}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 pb-6">
          <div className="flex items-end gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-dark-800 border-2 border-zenith-600/30 flex items-center justify-center">
              {platform.logo ? <img src={getImageUrl(platform.logo)!} alt="" className="w-full h-full rounded-2xl object-cover" /> : <GraduationCap className="w-10 h-10 text-zenith-400" />}
            </div>
            <div>
              <h1 className="text-2xl sm:text-4xl font-bold text-white">{platform.name}</h1>
              <p className="text-gray-300 text-sm sm:text-base mt-1 max-w-2xl">{platform.description}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="relative max-w-md mb-8">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input type="text" placeholder="Search batches..." value={search} onChange={(e) => setSearch(e.target.value)} className="input-field pl-10" />
        </div>

        {batches.length === 0 ? (
          <div className="card text-center py-12 text-gray-400">No batches found. Add batches from the admin panel.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {batches.map((batch: any) => (
              <BatchCard key={batch.id} batch={batch} platformSlug={platformSlug} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
