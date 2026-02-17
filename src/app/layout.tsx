import type { Metadata } from 'next';
import './globals.css';
import { Navbar, Sidebar, Footer } from '@/components/shared/Layout';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

export const metadata: Metadata = {
  title: 'Project Archive - Learn from Real Student Projects',
  description: 'A platform where seniors share their projects and freshers learn from real-world examples.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
        <Navbar />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 lg:ml-64">
            {children}
          </main>
        </div>
        <Footer />
      </body>
    </html>
  );
}
