import { RouteSkeletonPage } from '@/components/layout/route-skeleton-page';

export default function HomePage() {
  return (
    <RouteSkeletonPage
      routeLabel="/"
      title="Início — Adoção Pets"
      description="Explica a proposta em segundos (conexão abrigo ↔ pessoa) com os botões 'Quero adotar ou ajudar' e 'Sou um abrigo'."
      owner="Thiago"
      ticketNumber="#24"
      plannedItems={[
        'Hero explicando o diferencial entre o que o abrigo precisa e o que a pessoa oferece',
        'Bloco Como funciona em 3 passos (abrigo publica, pessoa se apresenta, contato só abre após aceite)',
        '3 cards de animais em destaque e selo de adoção 100% gratuita',
      ]}
      quickLinks={[
        { href: '/animais', label: 'Ver animais' },
        { href: '/abrigos', label: 'Ver abrigos' },
        { href: '/entrar', label: 'Sou um abrigo / Entrar' },
        { href: '/sobre', label: 'Sobre' },
      ]}
    />
  );
}
