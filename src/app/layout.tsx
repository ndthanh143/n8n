import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';

import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'n8n - Workflow Automation Platform',
  description:
    'Connect your apps and automate workflows with n8n, the powerful open-source workflow automation platform.',
  keywords: [
    'workflow automation',
    'no-code',
    'integration platform',
    'API automation',
    'open source',
    'n8n',
  ],
  authors: [{ name: 'n8n Team' }],
  openGraph: {
    title: 'n8n - Workflow Automation Platform',
    description:
      'Connect your apps and automate workflows with n8n, the powerful open-source workflow automation platform.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'n8n - Workflow Automation Platform',
    description:
      'Connect your apps and automate workflows with n8n, the powerful open-source workflow automation platform.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
