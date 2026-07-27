import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    default: 'Mercatto — Marketplace Multi-Vendedor',
    template: '%s | Mercatto',
  },
  description:
    'Encontre os melhores produtos de múltiplos vendedores em um só lugar. Compre com segurança, agilidade e confiança no Mercatto.',
  keywords: ['marketplace', 'compras online', 'vendedores', 'produtos', 'e-commerce'],
  authors: [{ name: 'Mercatto' }],
  creator: 'Mercatto',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Mercatto',
    title: 'Mercatto — Marketplace Multi-Vendedor',
    description: 'Encontre os melhores produtos de múltiplos vendedores em um só lugar.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="min-h-screen bg-[#FAFAFA] antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
