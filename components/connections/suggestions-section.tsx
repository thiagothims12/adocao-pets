import Link from 'next/link';
import { Building2, Cat, Dog, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

/**
 * Esqueleto visual da área de Sugestões (Issue #23), fiel ao mockup 09-conexoes.html.
 * Apresenta recomendações estimadas de animais e abrigos compatíveis para o MVP.
 */
export function SuggestionsSection() {
  return (
    <section aria-labelledby="suggestions-heading" className="mt-12">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-[#FF6B4A]" aria-hidden="true" />
            <h2
              id="suggestions-heading"
              className="font-display text-2xl font-bold text-[#1F1A38]"
            >
              Sugestões para você
            </h2>
          </div>
          <p className="mt-1 text-sm text-[#6E678A]">
            Animais e abrigos compatíveis com a sua cidade e o que você busca.
          </p>
        </div>

        <Badge variant="neutral">Compatibilidade estimada</Badge>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {/* Card 1: Sugestão de cão */}
        <Card className="flex flex-col overflow-hidden">
          <div className="relative flex aspect-[16/10] items-center justify-center bg-[#FFF4E8]">
            <Dog className="h-12 w-12 text-[#FF6B4A]" aria-hidden="true" />
            <div className="absolute top-3 left-3">
              <Badge variant="teal">Compatível</Badge>
            </div>
          </div>
          <CardContent className="flex flex-1 flex-col justify-between gap-3 p-5">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#1F1A38]">
                Cães prontos para adoção
              </h3>
              <p className="mt-1 text-sm text-[#6E678A]">
                Vacinados e castrados em abrigos parceiros • Porte pequeno, médio e grande.
              </p>
            </div>
            <Button asChild size="sm" className="w-full">
              <Link href="/animais?especie=cachorro">Explorar cães</Link>
            </Button>
          </CardContent>
        </Card>

        {/* Card 2: Sugestão de gato */}
        <Card className="flex flex-col overflow-hidden">
          <div className="relative flex aspect-[16/10] items-center justify-center bg-[#E6FAF7]">
            <Cat className="h-12 w-12 text-[#15B8A6]" aria-hidden="true" />
            <div className="absolute top-3 left-3">
              <Badge variant="teal">Compatível</Badge>
            </div>
          </div>
          <CardContent className="flex flex-1 flex-col justify-between gap-3 p-5">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#1F1A38]">
                Gatinhos para lares seguros
              </h3>
              <p className="mt-1 text-sm text-[#6E678A]">
                Ideal para casas e apartamentos telados • Adoção 100% gratuita.
              </p>
            </div>
            <Button asChild size="sm" className="w-full">
              <Link href="/animais?especie=gato">Explorar gatos</Link>
            </Button>
          </CardContent>
        </Card>

        {/* Card 3: Abrigo precisando de ajuda */}
        <Card className="flex flex-col justify-between">
          <CardContent className="flex h-full flex-col justify-between gap-4 p-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <Badge variant="primary">Abrigo na sua cidade</Badge>
                <Building2 className="h-5 w-5 text-[#FF6B4A]" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-display text-xl font-semibold text-[#1F1A38]">
                Abrigos precisando de apoio
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#474066]">
                Veja quais abrigos precisam hoje de lar temporário, voluntários ou doação de
                ração e areia perto de você.
              </p>
            </div>
            <Button asChild variant="outline" size="sm" className="w-full">
              <Link href="/abrigos">Ver abrigos</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <p className="mt-4 text-xs text-[#6E678A]">
        Versão inicial do painel de sugestões: complete suas preferências em{' '}
        <Link href="/painel" className="font-semibold text-[#15B8A6] hover:underline">
          Meu Painel
        </Link>{' '}
        para futuras recomendações personalizadas.
      </p>
    </section>
  );
}
