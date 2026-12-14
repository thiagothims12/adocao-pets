'use client';

import { useRouter } from 'next/navigation';
import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ShelterRetryButton() {
  const router = useRouter();

  return (
    <Button type="button" variant="outline" onClick={() => router.refresh()}>
      <RefreshCw className="h-4 w-4" aria-hidden="true" />
      Tentar novamente
    </Button>
  );
}
