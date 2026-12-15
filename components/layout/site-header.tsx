'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { href: '/animais', label: 'Animais' },
  { href: '/abrigos', label: 'Abrigos' },
  { href: '/conexoes', label: 'Conexões' },
  { href: '/diversao', label: 'Diversão' },
  { href: '/sobre', label: 'Sobre' },
] as const;

/** Cabeçalho principal com barra única no desktop e gaveta responsiva no celular. */
export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-[#E8E1D9] bg-[#FFFDF7]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 whitespace-nowrap font-display text-xl font-bold text-[#1F1A38]"
        >
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FF6B4A] text-white">
            <Home className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>Adoção Pets</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Navegação principal">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'whitespace-nowrap text-sm font-semibold transition-colors hover:text-[#FF6B4A]',
                  isActive ? 'text-[#FF6B4A]' : 'text-[#474066]'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <Button variant="outline" size="sm" asChild>
            <Link href="/painel">Meu Painel</Link>
          </Button>
          <Button size="sm" asChild>
            <Link href="/entrar">Entrar</Link>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="md:hidden"
              aria-label="Abrir menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Adoção Pets</SheetTitle>
            </SheetHeader>
            <nav className="mt-4 flex flex-col gap-2" aria-label="Menu mobile">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        'flex min-h-[44px] items-center rounded-xl px-3 text-base font-semibold transition-colors',
                        isActive
                          ? 'bg-[#FFF4E8] text-[#FF6B4A]'
                          : 'text-[#1F1A38] hover:bg-[#FFF4E8]'
                      )}
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                );
              })}
              <div className="my-2 border-t border-[#E8E1D9]" />
              <SheetClose asChild>
                <Button variant="outline" asChild className="w-full justify-center">
                  <Link href="/painel">Meu Painel</Link>
                </Button>
              </SheetClose>
              <SheetClose asChild>
                <Button asChild className="w-full justify-center">
                  <Link href="/entrar">Entrar ou criar conta</Link>
                </Button>
              </SheetClose>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
