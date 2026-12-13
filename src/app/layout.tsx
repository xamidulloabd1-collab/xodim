import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Lora } from 'next/font/google';
import { Providers } from '@/components/providers';
import { AppShell } from '@/workspace/AppShell';
import { Toaster } from 'sonner';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const lora = Lora({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-lora',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'XodimPro — Kuchli jamoa. Tartibli boshqaruv.',
  description: 'Xodimlar va ishchi kuchini boshqarish platformasi',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <body className={`${plusJakarta.variable} ${lora.variable} font-sans antialiased`}>
        <Providers>
          <AppShell>{children}</AppShell>
          <Toaster position="top-right" richColors />
        </Providers>
      </body>
    </html>
  );
}
