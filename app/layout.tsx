import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/contexts/AuthContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: 'EventHub | Connect Through Experiences',
  description:
    "Find companions for events, activities, and adventures. Never miss out because you're going alone.",
  keywords: ['events', 'activities', 'meetups', 'social', 'adventure'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-dark-950 text-gray-200">
        <AuthProvider>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <Toaster
              position="bottom-right"
              toastOptions={{
                className:
                  'dark:bg-dark-800 dark:text-gray-200 border border-dark-700',
                duration: 3000,
              }}
            />
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
