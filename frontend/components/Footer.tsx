import Link from 'next/link';
import { BookOpen } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-dark-600 bg-dark-800/50 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-zenith-500 to-purple-600 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">StudyZenith</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-md">
              Reach Your Academic Zenith. Premium educational platform for competitive exam preparation with unlimited learning resources.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-zenith-400 transition-colors">Home</Link></li>
              <li><Link href="/search" className="hover:text-zenith-400 transition-colors">Search</Link></li>
              <li><Link href="/downloads" className="hover:text-zenith-400 transition-colors">Download Center</Link></li>
              <li><Link href="/dashboard" className="hover:text-zenith-400 transition-colors">Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Coming Soon</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>Live Classes</li>
              <li>Live Chat</li>
              <li>Android & iOS App</li>
              <li>Premium Membership</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-dark-600 mt-8 pt-8 text-center text-sm text-gray-500">
          <p>Designed & Developed by <span className="text-zenith-400 font-medium">Rajeev Kumar</span></p>
          <p className="mt-1">Founder & Full Stack Developer — StudyZenith</p>
          <p className="mt-2">&copy; {new Date().getFullYear()} StudyZenith. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
