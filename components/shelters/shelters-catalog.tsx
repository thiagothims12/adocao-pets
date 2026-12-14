'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { MapPin, SearchX, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  formatCityUf,
  formatShelterLocation,
  SHELTER_NEED_OPTIONS,
  SHELTER_NEEDS_META,
  type ShelterListItem,
  type ShelterNeedKey,
} from '@/lib/supabase/shelters';

interface SheltersCatalogProps {
  shelters: ShelterListItem[];
}

/** Catálogo filtrável de abrigos (por cidade e necessidade), fiel ao mockup 06-abrigos.html. */
export function SheltersCatalog({ shelters }: SheltersCatalogProps) {
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [selectedNeed, setSelectedNeed] = useState<string>('all');

  const cityOptions = useMemo(() => {
    const unique = new Map<string, string>();
    for (const shelter of shelters) {
      if (shelter.city) {
        const label = formatCityUf(shelter.city, shelter.state);
        unique.set(shelter.city, label);
      }
    }
    return Array.from(unique.entries()).sort((a, b) => a[1].localeCompare(b[1], 'pt-BR'));
  }, [shelters]);

  const filteredShelters = useMemo(() => {
    return shelters.filter((shelter) => {
      const matchesCity = selectedCity === 'all' || shelter.city === selectedCity;
      const matchesNeed =
        selectedNeed === 'all' || shelter.needs.includes(selectedNeed as ShelterNeedKey);
      return matchesCity && matchesNeed;
    });
  }, [shelters, selectedCity, selectedNeed]);

  const hasActiveFilters = selectedCity !== 'all' || selectedNeed !== 'all';

  function resetFilters() {
    setSelectedCity('all');
    setSelectedNeed('all');
  }

  return (
    <div className="space-y-6">
      {/* Barra de filtros (mobile-first: 1 coluna no celular, 3 colunas no desktop) */}
      <Card>
        <CardContent className="p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-[1.4fr_1fr_auto] md:items-end">
            <div className="space-y-1.5">
              <label htmlFor="shelter-city-filter" className="block text-sm font-semibold text-[#1F1A38]">
                Cidade
              </label>
              <select
                id="shelter-city-filter"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-[#E8E1D9] bg-white px-3.5 py-2.5 text-sm text-[#1F1A38] focus:border-[#15B8A6] focus:outline-none focus:ring-2 focus:ring-[#15B8A6]/20"
              >
                <option value="all">Todas as cidades</option>
                {cityOptions.map(([cityValue, cityLabel]) => (
                  <option key={cityValue} value={cityValue}>
                    {cityLabel}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="shelter-need-filter" className="block text-sm font-semibold text-[#1F1A38]">
                Necessidade principal
              </label>
              <select
                id="shelter-need-filter"
                value={selectedNeed}
                onChange={(e) => setSelectedNeed(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-[#E8E1D9] bg-white px-3.5 py-2.5 text-sm text-[#1F1A38] focus:border-[#15B8A6] focus:outline-none focus:ring-2 focus:ring-[#15B8A6]/20"
              >
                <option value="all">Qualquer necessidade</option>
                {SHELTER_NEED_OPTIONS.map((option) => (
                  <option key={option.key} value={option.key}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-2">
              {hasActiveFilters ? (
                <Button type="button" variant="outline" onClick={resetFilters} className="w-full md:w-auto">
                  Limpar filtros
                </Button>
              ) : (
                <div className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#E6FAF7] px-3.5 text-xs font-semibold text-[#0B7468]">
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Apenas bairro e cidade
                </div>
              )}
            </div>
          </div>

          <p className="mt-3 text-xs text-[#6E678A]">
            Exibindo <strong className="text-[#1F1A38]">{filteredShelters.length}</strong> de{' '}
            <strong className="text-[#1F1A38]">{shelters.length}</strong>{' '}
            {shelters.length === 1 ? 'abrigo parceiro' : 'abrigos parceiros'}.
          </p>
        </CardContent>
      </Card>

      {/* Estado vazio para combinação de filtros */}
      {filteredShelters.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center gap-3 p-8 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF4E8] text-[#FF6B4A]">
              <SearchX className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="font-display text-xl font-semibold text-[#1F1A38]">
              Nenhum abrigo encontrado com esses filtros
            </h2>
            <p className="max-w-md text-sm text-[#6E678A]">
              Tente escolher outra cidade ou limpar os filtros para ver todos os abrigos parceiros
              disponíveis.
            </p>
            <Button type="button" variant="secondary" onClick={resetFilters} className="mt-1">
              Ver todos os abrigos
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredShelters.map((shelter) => (
            <Card key={shelter.id} className="flex flex-col justify-between transition-shadow hover:shadow-md">
              <CardContent className="flex h-full flex-col justify-between gap-4 p-5 sm:p-6">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="font-display text-xl font-semibold text-[#1F1A38]">
                        {shelter.name}
                      </h2>
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-[#6E678A]">
                        <MapPin className="h-4 w-4 shrink-0 text-[#15B8A6]" aria-hidden="true" />
                        <span>{formatShelterLocation(shelter)}</span>
                      </p>
                    </div>
                    <Badge variant="neutral">
                      {shelter.availableAnimalsCount}{' '}
                      {shelter.availableAnimalsCount === 1 ? 'animal' : 'animais'}
                    </Badge>
                  </div>

                  <p className="text-sm leading-relaxed text-[#474066]">
                    {shelter.bio ||
                      shelter.description ||
                      'Abrigo parceiro comprometido com adoção gratuita e guarda responsável.'}
                  </p>

                  <div className="pt-1">
                    <div className="text-[11px] font-bold tracking-wide text-[#6E678A] uppercase">
                      Precisa hoje de:
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {shelter.needs.length > 0 ? (
                        shelter.needs.map((needKey) => {
                          const meta = SHELTER_NEEDS_META[needKey];
                          return (
                            <Badge key={needKey} variant={meta.variant}>
                              {meta.label}
                            </Badge>
                          );
                        })
                      ) : (
                        <Badge variant="primary">Adotantes</Badge>
                      )}
                    </div>
                  </div>
                </div>

                <Button asChild variant="outline" className="mt-2 w-full">
                  <Link href={`/abrigos/${shelter.id}`}>Ver abrigo e animais</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
