import { RouteSkeletonPage } from '@/components/layout/route-skeleton-page';

export default async function ShelterDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <RouteSkeletonPage
      routeLabel={`/abrigos/${id}`}
      title="Perfil do abrigo"
      description="Mostra bairro e cidade (sem endereço completo), necessidades atuais e os animais publicados por este abrigo."
      owner="Elisama"
      ticketNumber="#17"
      plannedItems={[
        'Cabeçalho público do abrigo com bairro e cidade',
        'Resumo do que o abrigo precisa hoje e botão Tenho interesse em ajudar',
        'Grade com os animais vinculados ao abrigo',
      ]}
      quickLinks={[
        { href: '/abrigos', label: 'Voltar para abrigos' },
        { href: '/animais/exemplo-thor', label: 'Ver animal do abrigo' },
        { href: '/conexoes', label: 'Ir para conexões' },
      ]}
    />
  );
}
