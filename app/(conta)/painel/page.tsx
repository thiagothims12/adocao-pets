import type { Metadata } from 'next';
import { PanelDashboard } from '@/components/panel/panel-dashboard';

export const metadata: Metadata = {
  title: 'Meu Painel | Adoção Pets',
  description:
    'Edite seu perfil, atualize necessidades do abrigo e cadastre animais com fotos para adoção gratuita.',
};

export default function PanelPage() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <PanelDashboard />
    </section>
  );
}
