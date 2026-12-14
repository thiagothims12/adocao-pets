import type { Metadata } from 'next';
import { ConnectionsBoard } from '@/components/connections/connections-board';
import { fetchConnectionTargetPreview } from '@/lib/supabase/connections';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Conexões — Adoção Pets',
  description:
    'Envie interesse com confirmação 18+ e acompanhe suas solicitações com privacidade até o aceite do abrigo.',
};

interface ConnectionsSearchParams {
  abrigo?: string | string[];
  animal?: string | string[];
}

function pickParam(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? '') : (value ?? '');
}

export default async function ConnectionsPage({
  searchParams,
}: {
  searchParams: Promise<ConnectionsSearchParams>;
}) {
  const resolved = await searchParams;
  const shelterId = pickParam(resolved.abrigo);
  const animalId = pickParam(resolved.animal);
  const target = await fetchConnectionTargetPreview(shelterId, animalId);

  return (
    <section className="py-9 md:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ConnectionsBoard target={target} />
      </div>
    </section>
  );
}
