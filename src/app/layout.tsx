import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Artist Intake | YNSTA Management',
  description: 'Artist management intake form for YNSTA.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen bg-brand-dark">
        {children}
      </body>
    </html>
  );
}
