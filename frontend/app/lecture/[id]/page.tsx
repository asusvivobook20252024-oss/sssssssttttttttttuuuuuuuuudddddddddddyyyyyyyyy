'use client';

import { useEffect, useState, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import api, { getImageUrl } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { ChevronLeft, ChevronRight, Download, Maximize, SkipBack, SkipForward } from 'lucide-react';
import toast from 'react-hot-toast';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function VideoPlayerPage() {
  const params = useParams();
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [lecture, setLecture] = useState<any>(null);
  const [speed, setSpeed] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/lectures/${params.id}`).then(({ data }) => {
      setLecture(data.data);
      setLoading(false);
      if (data.data?.progress?.progress_seconds && videoRef.current) {
        videoRef.current.currentTime = data.data.progress.progress_seconds;
      }
    }).catch(() => setLoading(false));
  }, [params.id]);

  const saveProgress = () => {
    if (!isAuthenticated || !videoRef.current) return;
    api.post(`/lectures/${params.id}/progress`, {
      progress_seconds: Math.floor(videoRef.current.currentTime),
      completed: videoRef.current.currentTime / videoRef.current.duration > 0.9,
    }).catch(() => {});
  };

  useEffect(() => {
    const interval = setInterval(saveProgress, 10000);
    return () => clearInterval(interval);
  }, [isAuthenticated, params.id]);

  const changeSpeed = () => {
    const speeds = [0.5, 0.75, 1, 1.25, 1.5, 2];
    const idx = speeds.indexOf(speed);
    const next = speeds[(idx + 1) % speeds.length];
    setSpeed(next);
    if (videoRef.current) videoRef.current.playbackRate = next;
  };

  const toggleFullscreen = () => {
    if (videoRef.current?.requestFullscreen) videoRef.current.requestFullscreen();
  };

  const getVideoSrc = () => {
    if (!lecture) return '';
    if (lecture.video_url) return lecture.video_url;
    if (lecture.video_path) return `${API_URL}${lecture.video_path}`;
    return '';
  };

  if (loading) return <div className="max-w-5xl mx-auto px-4 py-8"><div className="card h-96 animate-pulse" /></div>;
  if (!lecture) return <div className="max-w-5xl mx-auto px-4 py-8 text-center text-gray-400">Lecture not found</div>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="card p-0 overflow-hidden mb-6">
        <div className="relative bg-black aspect-video">
          {getVideoSrc() ? (
            <video ref={videoRef} src={getVideoSrc()} controls className="w-full h-full" onPause={saveProgress} onEnded={saveProgress} />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-500">No video available</div>
          )}
        </div>
        <div className="p-4 flex flex-wrap items-center gap-3 border-t border-dark-600">
          <button onClick={() => lecture.prev && router.push(`/lecture/${lecture.prev.id}`)} disabled={!lecture.prev} className="btn-secondary text-sm py-2 px-3 flex items-center gap-1 disabled:opacity-30">
            <SkipBack className="w-4 h-4" /> Previous
          </button>
          <button onClick={() => lecture.next && router.push(`/lecture/${lecture.next.id}`)} disabled={!lecture.next} className="btn-secondary text-sm py-2 px-3 flex items-center gap-1 disabled:opacity-30">
            Next <SkipForward className="w-4 h-4" />
          </button>
          <button onClick={changeSpeed} className="btn-secondary text-sm py-2 px-3">{speed}x Speed</button>
          <button onClick={toggleFullscreen} className="btn-secondary text-sm py-2 px-3"><Maximize className="w-4 h-4" /></button>
          {lecture.video_path && (
            <a href={`${API_URL}/api/downloads/file?filePath=${encodeURIComponent(lecture.video_path)}&fileType=video`} target="_blank" className="btn-secondary text-sm py-2 px-3 flex items-center gap-1 ml-auto">
              <Download className="w-4 h-4" /> Download
            </a>
          )}
        </div>
      </div>

      <h1 className="text-2xl font-bold text-white mb-2">{lecture.title}</h1>
      <p className="text-gray-400 leading-relaxed">{lecture.description || 'No description available.'}</p>

      {lecture.progress?.progress_seconds > 0 && (
        <p className="text-zenith-400 text-sm mt-4">Resumed from {Math.floor(lecture.progress.progress_seconds / 60)}:{String(lecture.progress.progress_seconds % 60).padStart(2, '0')}</p>
      )}
    </div>
  );
}
