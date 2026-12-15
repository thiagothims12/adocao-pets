import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';
import { BrandLogo } from '@/components/layout/brand-logo';

/** Rodapé institucional com alerta contra golpes e política mínima de privacidade. */
export function SiteFooter() {
  return (
    <footer className="mt-16 bg-[#1F1A38] py-10 text-[#E7E3F3]">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Link href="/" className="inline-flex items-center">
              <BrandLogo tone="dark" markClassName="h-8 w-8" textClassName="text-lg" />
            </Link>
            <p className="mt-2 max-w-sm text-sm text-[#CFC9E2]">
              Rede social gratuita que conecta o que os abrigos precisam ao que pessoas
              dispostas a adotar ou ajudar oferecem.
            </p>
          </div>

          <div>
            <p className="font-display text-base font-semibold text-white">Navegação</p>
            <ul className="mt-2.5 flex flex-col gap-2 text-sm text-[#CFC9E2]">
              <li>
                <Link href="/animais" className="hover:text-white">
                  Animais para adoção
                </Link>
              </li>
              <li>
                <Link href="/abrigos" className="hover:text-white">
                  Abrigos e necessidades
                </Link>
              </li>
              <li>
                <Link href="/conexoes" className="hover:text-white">
                  Conexões e sugestões
                </Link>
              </li>
              <li>
                <Link href="/diversao" className="hover:text-white">
                  Espaço Pet e diversão
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="hover:text-white">
                  Sobre e regras de segurança
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-display text-base font-semibold text-white">
              Segurança e Privacidade
            </p>
            <div className="mt-2.5 flex items-start gap-2 rounded-xl bg-white/10 p-3 text-xs text-[#E7E3F3]">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD23F]" aria-hidden="true" />
              <p>
                Adoção é 100% gratuita. Desconfie de qualquer cobrança ou pedido de &ldquo;taxa de
                frete&rdquo; antecipada.
              </p>
            </div>
            <p className="mt-2 text-xs text-[#CFC9E2]">
              Endereço completo de abrigos nunca é exposto. Contatos só abrem após aceite mútuo.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5 text-xs text-[#B9B2CF]">
          <span>Projeto SocialPet — Thiago &amp; Elisama</span>
          <span>MVP — Todas as rotas do Sitemap</span>
        </div>
      </div>
    </footer>
  );
}
