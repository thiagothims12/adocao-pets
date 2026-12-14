import { RouteSkeletonPage } from '@/components/layout/route-skeleton-page';

export default function SheltersListPage() {
  return (
    <RouteSkeletonPage
      routeLabel="/abrigos"
      title="Abrigos e ONGs parceiras"
      description="Lista de abrigos com filtro por cidade e destaque para o que cada abrigo precisa hoje."
      owner="Elisama"
      ticketNumber="#17"
      plannedItems={[
        'Filtro por cidade e necessidade (adotantes, lar temporário, voluntários, doações)',
        'Cards com nome, bairro/cidade (sem endereço completo) e tags de necessidades',
        'Estados de carregando, vazio e erro',
      ]}
      quickLinks={[
        { href: '/abrigos/exemplo-patas-do-bem', label: 'Abrir perfil de abrigo' },
        { href: '/animais', label: 'Ver animais' },
      ]}
    />
  );
}
