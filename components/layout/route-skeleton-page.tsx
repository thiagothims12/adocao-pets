import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export interface RouteLinkItem {
  href: string;
  label: string;
}

interface RouteSkeletonPageProps {
  routeLabel: string;
  title: string;
  description: string;
  owner: string;
  ticketNumber: string;
  plannedItems: string[];
  quickLinks?: RouteLinkItem[];
}

/** Componente reutilizável para exibir o esqueleto navegável das rotas do MVP. */
export function RouteSkeletonPage({
  routeLabel,
  title,
  description,
  owner,
  ticketNumber,
  plannedItems,
  quickLinks = [],
}: RouteSkeletonPageProps) {
  return (
    <section className="mx-auto max-w-4xl px-4 py-10 md:px-6 md:py-14">
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <Badge variant="teal">Rota: {routeLabel}</Badge>
        <Badge variant="neutral">Responsável: {owner}</Badge>
        <Badge variant="primary">Implementação: {ticketNumber}</Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl md:text-3xl">{title}</CardTitle>
          <CardDescription className="text-base text-[#474066]">{description}</CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="rounded-2xl border border-[#E8E1D9] bg-[#FFF4E8] p-4">
            <p className="font-display text-sm font-semibold text-[#1F1A38]">
              O que entrará nesta tela (conforme mockup aprovado)
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#474066]">
              {plannedItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          {quickLinks.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {quickLinks.map((link) => (
                <Button key={link.href} variant="outline" size="sm" asChild>
                  <Link href={link.href}>
                    {link.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
