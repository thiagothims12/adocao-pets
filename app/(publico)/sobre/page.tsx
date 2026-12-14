import { RouteSkeletonPage } from '@/components/layout/route-skeleton-page';

export default function AboutPage() {
  return (
    <RouteSkeletonPage
      routeLabel="/sobre"
      title="Sobre o Adoção Pets"
      description="Como a rede funciona, regras de adoção 100% gratuita, alerta contra golpes (taxa de frete) e equipe."
      owner="Thiago"
      ticketNumber="#24"
      plannedItems={[
        'Explicação clara do modelo de conexão direta e privacidade até o aceite',
        'Regras contra venda de animais e alerta contra cobrança antecipada de frete',
        'Apresentação do projeto SocialPet (Thiago e Elisama)',
      ]}
      quickLinks={[
        { href: '/', label: 'Voltar ao início' },
        { href: '/animais', label: 'Explorar animais' },
      ]}
    />
  );
}
