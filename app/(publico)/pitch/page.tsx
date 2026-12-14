import type { Metadata } from 'next';
import { PitchDeck } from '@/components/pitch/pitch-deck';

export const metadata: Metadata = {
  title: 'Pitch — Projeto SocialPet (Adoção Pets)',
  description:
    'Apresentação de 8 slides do Projeto SocialPet para patrocinadores e investidores, com fontes verificadas e roteiro de demonstração.',
};

export default function PitchPage() {
  return (
    <section className="py-9 md:py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <PitchDeck />
      </div>
    </section>
  );
}
