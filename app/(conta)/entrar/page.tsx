import type { Metadata } from 'next';
import { Suspense } from 'react';
import { AuthCard } from '@/components/auth/auth-card';

export const metadata: Metadata = {
  title: 'Entrar ou criar conta | Adoção Pets',
  description:
    'Acesse sua conta ou cadastre-se gratuitamente como pessoa interessada ou abrigo/ONG no Adoção Pets.',
};

export default function AuthPage() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <Suspense
        fallback={
          <div className="mx-auto w-full max-w-[560px] rounded-2xl border border-[#E8E1D9] bg-white p-8 text-center text-sm text-[#6E678A]">
            Carregando formulário de acesso...
          </div>
        }
      >
        <AuthCard />
      </Suspense>
    </section>
  );
}
