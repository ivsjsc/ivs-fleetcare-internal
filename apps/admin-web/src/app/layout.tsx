import type { Metadata } from 'next';
import { AdminShell } from '@/components/admin-shell';
import './globals.css';

export const metadata: Metadata = {
  title: 'FleetCare Internal - Admin',
  description: 'Internal fleet operations management system',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>
        <AdminShell>{children}</AdminShell>
      </body>
    </html>
  );
}
