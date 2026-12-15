import type { Metadata } from 'next';
import { DiversaoHub } from '@/components/diversao/diversao-hub';

export const metadata: Metadata = {
  title: 'Espaço Pet e Diversão | Adoção Pets',
  description:
    'Monte seu amiguinho dos sonhos (gato, cachorro ou passarinho), descubra curiosidades legais e faça o quiz de adoção consciente.',
};

export default function DiversaoPage() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <DiversaoHub />
    </section>
  );
}
