import { RouteSkeletonPage } from '@/components/layout/route-skeleton-page';

export default async function AnimalDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <RouteSkeletonPage
      routeLabel={`/animais/${id}`}
      title="Ficha do animal"
      description="Galeria de fotos, tags de saúde e convivência, história do animal, abrigo responsável e botão Tenho interesse."
      owner="Thiago"
      ticketNumber="#20"
      plannedItems={[
        'Galeria de fotos com texto alternativo (alt) e indicadores',
        'Tags de espécie, porte, idade, castração, vacinas e convivência',
        'Card do abrigo responsável e CTA Tenho interesse (18+)',
      ]}
      quickLinks={[
        { href: '/animais', label: 'Voltar para animais' },
        { href: '/abrigos/exemplo-patas-do-bem', label: 'Ver abrigo responsável' },
        { href: '/conexoes', label: 'Ir para conexões' },
      ]}
    />
  );
}
