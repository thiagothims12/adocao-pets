import { RouteSkeletonPage } from '@/components/layout/route-skeleton-page';

export default async function SeekerProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <RouteSkeletonPage
      routeLabel={`/pessoas/${id}`}
      title="Perfil da pessoa"
      description="Apresenta cidade, o que a pessoa busca (espécie, porte) e o que oferece (adoção, lar temporário, voluntariado, doação)."
      owner="Thiago"
      ticketNumber="#18"
      plannedItems={[
        'Cabeçalho com cidade/UF e apresentação sem expor e-mail ou telefone',
        'Bloco O que busca e bloco Como quer ajudar (o que oferece)',
        'Aviso de privacidade sobre liberação de contato após aceite mútuo',
      ]}
      quickLinks={[
        { href: '/conexoes', label: 'Ver conexões' },
        { href: '/painel', label: 'Editar meu perfil' },
      ]}
    />
  );
}
