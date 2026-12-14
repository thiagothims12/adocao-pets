'use client';

import { useRouter } from 'next/navigation';
import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

/** Botão client-side para reexecutar o carregamento do perfil em caso de falha. */
export function RetrySeekerButton() {
  const router = useRouter();

  return (
    <Button type="button" variant="outline" size="sm" onClick={() => router.refresh()}>
      <RefreshCw className="h-4 w-4" aria-hidden="true" />
      Tentar novamente
    </Button>
  );
}
