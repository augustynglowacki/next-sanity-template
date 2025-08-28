import { Analytics } from '@vercel/analytics/next';
import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import { draftMode } from 'next/headers';
import { VisualEditing } from 'next-sanity';
import RichSnippet from '@/components/elements/rich-snippet/rich-snippet';
import { generateLayoutMetadata } from '@/lib/metadata/generate-page-metadata';
import { SanityLive } from '@/lib/sanity/client';
import { DisableDraftMode } from '@/lib/sanity/components/disable-draft-mode/disable-draft-mode';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
  weight: ['300', '400', '500', '600'],
});

export async function generateMetadata(): Promise<Metadata> {
  return generateLayoutMetadata();
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} scroll-smooth`}>
      <body className="flex min-h-screen flex-col font-sans">
        <RichSnippet />
        {children}
        <SanityLive />
        {(await draftMode()).isEnabled && (
          <>
            <DisableDraftMode />
            <VisualEditing />
          </>
        )}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  );
}
