import type { Metadata } from 'next';
import '@/styles/tailwind.css';
import AppLayout from '@/components/AppLayout';

export const metadata: Metadata = {
  title: 'CrimeNet Intel',
  description: 'Intelligence Dashboard',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AppLayout>{children}</AppLayout>
      </body>
    </html>
  );
}
