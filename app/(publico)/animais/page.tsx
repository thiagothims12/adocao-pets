import { RouteSkeletonPage } from '@/components/layout/route-skeleton-page';

export default function AnimalsListPage() {
  return (
    <RouteSkeletonPage
      routeLabel="/animais"
      title="Animais para adoção"
      description="Lista de cães e gatos disponíveis com filtros por cidade, espécie e porte."
      owner="Thiago"
      ticketNumber="#20"
      plannedItems={[
        'Barra de filtros responsiva (Cidade, Espécie, Porte)',
        'Grade de cards 4:3 com nome, idade aproximada, bairro/cidade e abrigo responsável',
        'Estados de carregando, vazio (Limpar filtros) e erro',
      ]}
      quickLinks={[
        { href: '/animais/exemplo-thor', label: 'Abrir ficha de exemplo' },
        { href: '/abrigos', label: 'Ver abrigos' },
      ]}
    />
  );
}
