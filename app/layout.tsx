import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import './globals.css';
import { FloatingDock } from '@/components/layout/FloatingDock';
import { CustomCursor } from '@/components/interactions/CustomCursor';
import { Analytics } from '@vercel/analytics/next';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Shubham Singh | Portfolio',
    template: '%s | Shubham Singh',
  },
  description:
    'Building intelligent systems that solve real problems. Practical software across AI agent security, high-performance browser tools, and urban simulation systems.',
  keywords: [
    'Shubham Singh',
    'AI Engineer',
    'Software Developer',
    'Aegis AI Security',
    'chessio',
    'Urban Policy Simulation',
    'Next.js Portfolio'
  ],
  authors: [{ name: 'Shubham Singh' }],
  openGraph: {
    title: 'Shubham Singh | Portfolio',
    description: 'Building intelligent systems that solve real problems.',
    url: 'https://shubhamsingh.dev',
    siteName: 'Shubham Singh | Portfolio',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${plusJakarta.variable} ${inter.variable} scroll-smooth`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="min-h-screen bg-[#F6F4EB] text-slate-900 font-sans antialiased selection:bg-[#cbf74e] selection:text-black overflow-x-hidden">
        <CustomCursor />
        {children}
        <FloatingDock />
        <Analytics />
      </body>
    </html>
  );
}
