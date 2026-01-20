import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { PT_Sans } from 'next/font/google';
import { cn } from '@/lib/utils';

const ptSans = PT_Sans({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-pt-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'VSP ComplainEase',
  description: 'The official complaint management system for Visakhapatnam Steel Plant staff. Submit, track, and resolve plant-related issues efficiently.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="description" content={metadata.description as string} />
      </head>
      <body className={cn('antialiased', ptSans.variable)}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
