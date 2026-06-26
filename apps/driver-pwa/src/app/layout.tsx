import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FleetCare Driver',
  description: 'Driver app for fleet operations',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
