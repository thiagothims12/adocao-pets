import type { Metadata } from 'next';
import Link from 'next/link';
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  HeartHandshake,
  Lock,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Sobre — Adoção Pets',
  description:
    'Como funciona o Adoção Pets, regras de adoção 100% gratuita, proteção de privacidade e alerta contra golpes.',
};

const SAFETY_RULES = [
  {
    icon: ShieldCheck,
    title: 'Adoção sempre gratuita',
    description:
      'Todo animal anunciado na plataforma tem adoção 100% gratuita. É proibido vender animais ou exigir pagamento para adotar.',
  },
  {
    icon: Lock,
    title: 'Contato liberado só após o aceite',
    description:
      'Seu telefone e e-mail nunca ficam expostos publicamente. Eles só aparecem para o outro lado depois que o abrigo aceita a conexão.',
  },
  {
    icon: UserCheck,
    title: 'Confirmação de maioridade (18+)',
    description:
      'Para enviar interesse em adotar, oferecer lar temporário ou ser voluntário, é obrigatório confirmar ter 18 anos ou mais.',
  },
  {
    icon: CheckCircle2,
    title: 'Mínimo de dados pessoais',
    description:
      'Coletamos apenas o essencial para conectar as partes. Dos abrigos, exibimos somente cidade e bairro, preservando o endereço completo.',
  },
] as const;

const SCAM_WARNINGS = [
  'Desconfie de qualquer pedido de pagamento antecipado de "taxa de frete", transporte, caixa ou vacina via Pix antes de conhecer o animal.',
  'Abrigos parceiros conversam, fazem entrevista e combinam a entrega diretamente após o aceite da solicitação na plataforma.',
  'Se alguém pedir dinheiro ou tentar vender um animal pelo site, interrompa o contato imediatamente e não realize transferências.',
] as const;

export default function AboutPage() {
  return (
    <div>
      {/* Cabeçalho institucional */}
      <section className="py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Badge variant="teal" className="mb-3">
            <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
            Sobre o Adoção Pets
          </Badge>
          <h1 className="max-w-3xl font-display text-3xl font-semibold leading-tight tracking-tight text-[#1F1A38] md:text-5xl">
            Conexão em mão dupla entre abrigos e pessoas dispostas a ajudar
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#474066]">
            A maioria dos sites funciona só como vitrine de animais. No Adoção Pets, cada abrigo
            mostra os pets e o que precisa hoje — e cada pessoa apresenta o que busca e como pode
            contribuir, com privacidade garantida até o aceite mútuo.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            <Card>
              <CardContent className="p-6">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6FAF7] text-[#0F9183]">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="font-display text-xl font-semibold text-[#1F1A38]">
                  Para abrigos e protetores
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#474066]">
                  Cadastre cães e gatos, destaque suas necessidades atuais (adotantes, lar
                  temporário, voluntários ou doações) e analise o perfil de cada interessado antes
                  de liberar seu contato.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0EC] text-[#FF6B4A]">
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="font-display text-xl font-semibold text-[#1F1A38]">
                  Para quem quer adotar ou apoiar
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#474066]">
                  Crie um perfil reutilizável dizendo que tipo de animal procura e de quais formas
                  pode ajudar, sem precisar preencher formulários longos do zero a cada tentativa.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Regras de adoção gratuita e privacidade */}
      <section className="border-y border-[#E8E1D9] bg-[#FFF4E8] py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-7 max-w-2xl">
            <h2 className="font-display text-2xl font-semibold text-[#1F1A38] md:text-3xl">
              Regras de segurança e privacidade
            </h2>
            <p className="mt-2 text-base text-[#474066]">
              Princípios aplicados diretamente no sistema e nas regras de acesso do banco de dados.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {SAFETY_RULES.map((rule) => {
              const Icon = rule.icon;
              return (
                <Card key={rule.title}>
                  <CardContent className="flex items-start gap-4 p-6">
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6FAF7] text-[#0F9183]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#1F1A38]">
                        {rule.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#474066]">
                        {rule.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Alerta contra golpes */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
          <div className="rounded-2xl border border-[#FFD23F] bg-[#FFFBEB] p-6 md:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="warning">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                Alerta contra golpes
              </Badge>
              <h2 className="font-display text-2xl font-semibold text-[#1F1A38]">
                Nunca pague &quot;taxa de frete&quot; ou reserva antecipada
              </h2>
            </div>

            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#474066] md:text-base">
              {SCAM_WARNINGS.map((warning) => (
                <li key={warning} className="flex items-start gap-2.5">
                  <AlertTriangle
                    className="mt-1 h-4 w-4 shrink-0 text-[#B45309]"
                    aria-hidden="true"
                  />
                  <span>{warning}</span>
                </li>
              ))}
            </ul>
          </div>

          <Card>
            <CardContent className="flex flex-col items-start justify-between gap-6 p-6 md:flex-row md:items-center md:p-8">
              <div className="max-w-xl">
                <h2 className="font-display text-2xl font-semibold text-[#1F1A38]">
                  Quem faz o Projeto SocialPet
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#474066] md:text-base">
                  O Adoção Pets é desenvolvido em dupla por <strong>Thiago</strong> e{' '}
                  <strong>Elisama</strong> utilizando ferramentas 100% gratuitas, código aberto e
                  foco em transparência para aproximar abrigos e adotantes responsáveis.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button asChild>
                  <Link href="/animais">Explorar animais</Link>
                </Button>
                <Button asChild variant="secondary">
                  <Link href="/abrigos">Ver abrigos</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/entrar">Entrar ou criar conta</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
