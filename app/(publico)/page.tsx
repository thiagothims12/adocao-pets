import { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { AdoptMePopup } from '@/components/home/adopt-me-popup';
import {
  FeaturedAnimals,
  FeaturedAnimalsSkeleton,
} from '@/components/home/featured-animals';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export const dynamic = 'force-dynamic';

const HOW_IT_WORKS_STEPS = [
  {
    number: '1',
    accent: 'coral',
    title: 'Abrigo publica animais e necessidades',
    description:
      'A ONG cadastra cães e gatos e marca o que precisa no momento: adotantes, lar temporário, voluntários ou doações.',
  },
  {
    number: '2',
    accent: 'teal',
    title: 'Pessoa mostra o que busca e oferece',
    description:
      'Quem quer ajudar preenche um perfil reutilizável informando espécie desejada, porte e como deseja contribuir.',
  },
  {
    number: '3',
    accent: 'coral',
    title: 'Contato só abre após aceite do abrigo',
    description:
      'Você clica em "Tenho interesse" (18+), o abrigo analisa a compatibilidade e só então os contatos ficam visíveis.',
  },
] as const;

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="py-9 md:py-14">
        <div className="mx-auto grid max-w-6xl items-center gap-7 px-4 sm:px-6 md:grid-cols-[1.15fr_0.85fr] md:gap-10">
          <div>
            <Badge variant="teal" className="mb-3.5">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Adoção 100% gratuita e contato protegido
            </Badge>

            <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-[#1F1A38] md:text-5xl">
              Conectamos abrigos que precisam de apoio a pessoas prontas para adotar ou ajudar
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#474066] md:text-[1.0625rem]">
              Veja em um só lugar os animais disponíveis, o que cada abrigo precisa hoje e como você
              pode ajudar com adoção, lar temporário, voluntariado ou doações.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild size="lg">
                <Link href="/animais">Quero adotar ou ajudar</Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/entrar">Sou um abrigo</Link>
              </Button>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#E8E1D9] bg-[#FFF4E8] shadow-md">
            <Image
              src="/images/hero-dog.jpg"
              alt="Cachorro caramelo usando lenço teal sorrindo no gramado"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between gap-3 rounded-2xl border border-[#E8E1D9] bg-white/95 px-3.5 py-3 shadow-sm">
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[#1F1A38] md:text-[0.9375rem]">
                  Thor espera por um lar em Campinas
                </p>
                <p className="truncate text-xs text-[#6E678A] md:text-[0.8125rem]">
                  Abrigo Patas do Bem — precisa de adotantes e ração
                </p>
              </div>
              <Badge variant="primary" className="shrink-0">
                Cão • Médio
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Como funciona em 3 passos */}
      <section id="como-funciona" className="border-y border-[#E8E1D9] bg-[#FFF4E8] py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-7 max-w-2xl">
            <h2 className="font-display text-2xl font-semibold text-[#1F1A38] md:text-3xl">
              Como funciona em 3 passos
            </h2>
            <p className="mt-2 text-base text-[#474066]">
              Conexão direta com triagem simples, sem expor seu telefone antes da hora.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <Card key={step.number}>
                <CardContent className="p-6">
                  <div
                    className={
                      step.accent === 'teal'
                        ? 'mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#E6FAF7] font-display text-base font-bold text-[#0F9183]'
                        : 'mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF0EC] font-display text-base font-bold text-[#FF6B4A]'
                    }
                  >
                    {step.number}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#1F1A38] md:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#474066]">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Animais em destaque */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#1F1A38] md:text-3xl">
                Animais em destaque
              </h2>
              <p className="mt-1.5 text-base text-[#474066]">
                Prontos para adoção responsável em abrigos parceiros.
              </p>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link href="/animais">Ver todos os animais</Link>
            </Button>
          </div>

          <Suspense fallback={<FeaturedAnimalsSkeleton />}>
            <FeaturedAnimals />
          </Suspense>

          <div className="mt-7 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#15B8A6]/30 bg-[#E6FAF7] p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3 sm:items-center">
              <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#0F9183] sm:mt-0" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#1F1A38]">Adoção 100% gratuita e segura</p>
                <p className="text-sm text-[#474066]">
                  Nenhuma ONG parceira cobra taxa de adoção ou frete antecipado.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button asChild variant="outline" size="sm">
                <Link href="/sobre">Regras de segurança</Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href="/abrigos">Conhecer abrigos</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      <AdoptMePopup />
    </div>
  );
}
