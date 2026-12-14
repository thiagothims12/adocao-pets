import type { Metadata } from 'next';
import Link from 'next/link';
import { AlertCircle, Building2, HeartHandshake } from 'lucide-react';
import { ShelterRetryButton } from '@/components/shelters/retry-button';
import { SheltersCatalog } from '@/components/shelters/shelters-catalog';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { fetchSheltersList } from '@/lib/supabase/shelters';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Abrigos e ONGs parceiras | Adoção Pets',
  description:
    'Encontre abrigos por cidade, veja o que cada um precisa hoje e conheça os animais disponíveis para adoção gratuita.',
};

export default async function SheltersListPage() {
  const result = await fetchSheltersList();

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-[#1F1A38] sm:text-4xl">
            Abrigos e ONGs parceiras
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#6E678A] sm:text-base">
            Veja o que cada abrigo precisa hoje e como você pode ajudar além da adoção.
          </p>
        </div>

        <Button asChild variant="outline" size="sm" className="self-start sm:self-auto">
          <Link href="/entrar">Cadastrar meu abrigo</Link>
        </Button>
      </div>

      {result.status === 'error' ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center gap-3 p-8 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-[#DC2626]">
              <AlertCircle className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="font-display text-xl font-semibold text-[#1F1A38]">
              Não foi possível carregar os abrigos
            </h2>
            <p className="max-w-md text-sm text-[#6E678A]">{result.errorMessage}</p>
            <ShelterRetryButton />
          </CardContent>
        </Card>
      ) : result.status === 'empty' ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center gap-3 p-8 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6FAF7] text-[#15B8A6]">
              <Building2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="font-display text-xl font-semibold text-[#1F1A38]">
              {result.configured
                ? 'Ainda não há abrigos cadastrados'
                : 'Conexão com o banco de abrigos em configuração'}
            </h2>
            <p className="max-w-md text-sm text-[#6E678A]">
              {result.configured
                ? 'Assim que um abrigo se cadastrar ou os dados iniciais forem carregados, eles aparecerão aqui.'
                : 'Configure as chaves públicas do Supabase neste ambiente para exibir os abrigos parceiros e seus animais.'}
            </p>
            <div className="mt-1 flex flex-wrap justify-center gap-3">
              <Button asChild>
                <Link href="/entrar">
                  <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                  Criar conta de abrigo
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/">Voltar ao início</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <SheltersCatalog shelters={result.shelters} />
      )}
    </section>
  );
}
