import type { Metadata } from 'next';
import { Fredoka, Plus_Jakarta_Sans } from 'next/font/google';
import { GlobalPetClickAnimator } from '@/components/diversao/global-pet-click-animator';
import { LogoIntroMotion } from '@/components/layout/logo-intro-motion';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import './globals.css';

const fredoka = Fredoka({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-fredoka',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta',
});

export const metadata: Metadata = {
  title: 'Adoção Pets — Conectando abrigos e pessoas',
  description:
    'Rede social gratuita que conecta o que os abrigos precisam ao que pessoas dispostas a adotar ou ajudar oferecem.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${fredoka.variable} ${plusJakartaSans.variable}`}>
      <body className="flex min-h-screen flex-col bg-[#FFFDF7] text-[#474066] antialiased">
        <SiteHeader />
        <LogoIntroMotion />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <GlobalPetClickAnimator />
      </body>
    </html>
  );
}
