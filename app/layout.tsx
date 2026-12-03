import type { Metadata, Viewport } from 'next';
import { Geist, Instrument_Serif } from 'next/font/google';

import AnnouncementBar from '@/components/announcement-bar';
import Footer from '@/components/footer';
import Navbar from '@/components/navbar';
import { site } from '@/lib/site';
import ModalProvider from '@/providers/modal-provider';
import ThemeProvider from '@/providers/theme-provider';
import ToastProvider from '@/providers/toast-provider';

import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' });
const instrument = Instrument_Serif({ subsets: ['latin'], weight: '400', variable: '--font-instrument' });

// The header and footer list live categories and products, so render every page on request.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { title: site.name, description: site.description, type: 'website' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f5f0' },
    { media: '(prefers-color-scheme: dark)', color: '#0d100e' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geist.variable} ${instrument.variable}`}>
      <body className="flex min-h-screen flex-col font-sans">
        <ThemeProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-background">
            Skip to content
          </a>
          <AnnouncementBar />
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <ToastProvider />
          <ModalProvider />
        </ThemeProvider>
      </body>
    </html>
  );
}
