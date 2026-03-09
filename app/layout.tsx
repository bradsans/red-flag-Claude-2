import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Red Flag — Surface what your business can't see',
  description:
    'Business intelligence that cross-references your data sources to surface the highest-leverage opportunities you're missing.',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
