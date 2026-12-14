import { RouteSkeletonPage } from '@/components/layout/route-skeleton-page';

export default function DashboardPage() {
  return (
    <RouteSkeletonPage
      routeLabel="/painel"
      title="Meu Painel"
      description="Edição do próprio perfil e, para contas de abrigo, cadastro e gestão de animais com upload de fotos de até 2 MB."
      owner="Elisama"
      ticketNumber="#19"
      plannedItems={[
        'Edição dos dados do perfil (pessoa ou abrigo)',
        'Formulário de cadastro de animal exclusivo para abrigos',
        'Upload de fotos com validação de tamanho máximo de 2 MB',
      ]}
      quickLinks={[
        { href: '/conexoes', label: 'Ver conexões' },
        { href: '/pessoas/exemplo-mariana', label: 'Ver perfil público de pessoa' },
      ]}
    />
  );
}
