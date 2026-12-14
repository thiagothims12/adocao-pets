import { RouteSkeletonPage } from '@/components/layout/route-skeleton-page';

export default function AuthPage() {
  return (
    <RouteSkeletonPage
      routeLabel="/entrar"
      title="Entrar ou criar conta"
      description="Cadastro e login com escolha obrigatória do tipo de perfil: pessoa ou abrigo/ONG."
      owner="Elisama"
      ticketNumber="#16"
      plannedItems={[
        'Abas Entrar e Criar conta em card centralizado',
        'Seleção obrigatória do tipo de conta (Pessoa ou Abrigo)',
        'Autenticação integrada ao Supabase Auth',
      ]}
      quickLinks={[
        { href: '/painel', label: 'Ir para Meu Painel' },
        { href: '/', label: 'Voltar ao início' },
      ]}
    />
  );
}
