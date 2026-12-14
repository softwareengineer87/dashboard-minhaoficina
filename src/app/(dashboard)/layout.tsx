import { Page } from '@/components/template/Page';
import './layout.css';
import { Suspense } from 'react';

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">
      <body>
        <Suspense fallback={'carregando...'}>
          <Page>{children}</Page>
        </Suspense>
      </body>
    </html>
  );
}
