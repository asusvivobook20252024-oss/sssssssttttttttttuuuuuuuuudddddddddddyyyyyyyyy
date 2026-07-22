import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '@/lib/auth';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'StudyZenith - Reach Your Academic Zenith',
  description: 'Premium educational platform for competitive exam preparation',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen flex flex-col">
        <AuthProvider>
          <Navbar />
          <main className="flex-1 pt-16">{children}</main>
          <Footer />
          <Toaster position="top-right" toastOptions={{ style: { background: '#1a1a27', color: '#fff', border: '1px solid #2a2a3d' } }} />
        </AuthProvider>
      </body>
    </html>
  );
}
