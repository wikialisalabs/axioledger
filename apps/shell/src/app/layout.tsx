import type { Metadata } from 'next';
import { AxioProvider } from '@axioledger/axio-design-system';
import { OsProvider } from '@/lib/os-context';
import './globals.css';

export const metadata: Metadata = {
  title: 'wikialisalabs OS — axioledger',
  description: 'Multi-chain finance desktop, app launcher and system status.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AxioProvider theme="dark">
          <OsProvider>{children}</OsProvider>
        </AxioProvider>
      </body>
    </html>
  );
}
