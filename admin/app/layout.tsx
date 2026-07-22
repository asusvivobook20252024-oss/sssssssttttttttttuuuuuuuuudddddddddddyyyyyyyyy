import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';
import AdminLayout from '@/components/AdminLayout';
import './globals.css';

export const metadata: Metadata = { title: 'StudyZenith Admin Panel' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>
        <AdminLayout>{children}</AdminLayout>
        <Toaster position="top-right" toastOptions={{ style: { background: '#1a1a27', color: '#fff' } }} />
      </body>
    </html>
  );
}
