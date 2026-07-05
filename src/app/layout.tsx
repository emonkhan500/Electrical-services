import type { Metadata } from 'next';
import { Sen } from 'next/font/google';
import './globals.css';
import 'swiper/css';
import 'swiper/css/pagination';
import Header from '@/components/shared/Header';
import Footer from '@/components/shared/Footer';

const sen = Sen({
  variable: '--font-sen',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'ApiXs',
  description: 'Build Your Empire With ApiXs',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sen.variable} font-sen antialiased`}>
        <Header />
        <main> {children}</main>
        <Footer />
      </body>
    </html>
  );
}
