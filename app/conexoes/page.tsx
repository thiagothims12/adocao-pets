import { RouteSkeletonPage } from '@/components/layout/route-skeleton-page';

export default function ConnectionsPage() {
  return (
    <RouteSkeletonPage
      routeLabel="/conexoes"
      title="Conexões e Sugestões"
      description="Envio de interesse com confirmação de 18+, lista de interesses enviados/recebidos, aceite ou recusa pelo abrigo com liberação de contato e sugestões."
      owner="Thiago & Elisama"
      ticketNumber="#21, #22 e #23"
      plannedItems={[
        'Envio de interesse com confirmação de 18+ anos (#21)',
        'Aceite/recusa pelo abrigo liberando dados de contato apenas quando Aceito (#22)',
        'Seção inferior de sugestões compatíveis em formato esqueleto (#23)',
      ]}
      quickLinks={[
        { href: '/animais', label: 'Explorar animais' },
        { href: '/abrigos', label: 'Explorar abrigos' },
        { href: '/painel', label: 'Voltar ao painel' },
      ]}
    />
  );
}
