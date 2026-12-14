'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Filter, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface AnimalsFilterBarProps {
  availableCities: string[];
  initialCity: string;
  initialSpecies: string;
  initialSize: string;
}

const SELECT_CLASS_NAME =
  'min-h-[44px] w-full rounded-xl border border-[#E8E1D9] bg-white px-3.5 py-2 text-sm text-[#1F1A38] focus:border-[#FF6B4A] focus:outline-none focus:ring-2 focus:ring-[#FF6B4A]/30';

/** Barra responsiva de filtros por cidade, espécie e porte usando URL search params. */
export function AnimalsFilterBar({
  availableCities,
  initialCity,
  initialSpecies,
  initialSize,
}: AnimalsFilterBarProps) {
  const router = useRouter();
  const [city, setCity] = useState(initialCity);
  const [species, setSpecies] = useState(initialSpecies);
  const [size, setSize] = useState(initialSize);

  const hasActiveFilters = Boolean(initialCity || initialSpecies || initialSize);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (city) params.set('cidade', city);
    if (species) params.set('especie', species);
    if (size) params.set('porte', size);
    const query = params.toString();
    router.push(query ? `/animais?${query}` : '/animais');
  }

  function handleClear() {
    setCity('');
    setSpecies('');
    setSize('');
    router.push('/animais');
  }

  return (
    <Card className="mb-6">
      <CardContent className="p-4 sm:p-5">
        <form
          onSubmit={handleSubmit}
          aria-label="Filtros de busca"
          className="grid grid-cols-1 gap-3 md:grid-cols-[1.4fr_1fr_1fr_auto] md:items-end"
        >
          <div className="space-y-1.5">
            <label htmlFor="filter-city" className="block text-sm font-semibold text-[#1F1A38]">
              Cidade
            </label>
            <select
              id="filter-city"
              value={city}
              onChange={(event) => setCity(event.target.value)}
              className={SELECT_CLASS_NAME}
            >
              <option value="">Todas as cidades</option>
              {availableCities.map((cityName) => (
                <option key={cityName} value={cityName}>
                  {cityName}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="filter-species" className="block text-sm font-semibold text-[#1F1A38]">
              Espécie
            </label>
            <select
              id="filter-species"
              value={species}
              onChange={(event) => setSpecies(event.target.value)}
              className={SELECT_CLASS_NAME}
            >
              <option value="">Todas (Cão e Gato)</option>
              <option value="cachorro">Cão</option>
              <option value="gato">Gato</option>
              <option value="outro">Outro</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="filter-size" className="block text-sm font-semibold text-[#1F1A38]">
              Porte
            </label>
            <select
              id="filter-size"
              value={size}
              onChange={(event) => setSize(event.target.value)}
              className={SELECT_CLASS_NAME}
            >
              <option value="">Todos os portes</option>
              <option value="pequeno">Pequeno</option>
              <option value="medio">Médio</option>
              <option value="grande">Grande</option>
            </select>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button type="submit" className="flex-1 md:flex-none">
              <Filter className="h-4 w-4" aria-hidden="true" />
              Filtrar
            </Button>
            {hasActiveFilters && (
              <Button type="button" variant="outline" onClick={handleClear}>
                <X className="h-4 w-4" aria-hidden="true" />
                Limpar
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
