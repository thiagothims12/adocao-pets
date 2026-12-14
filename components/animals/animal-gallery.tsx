'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, PawPrint } from 'lucide-react';
import type { AnimalPhotoItem } from '@/lib/supabase/animals';

interface AnimalGalleryProps {
  animalName: string;
  photos: AnimalPhotoItem[];
}

/** Galeria interativa de fotos do animal com indicadores acessíveis e fallback sem foto. */
export function AnimalGallery({ animalName, photos }: AnimalGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (photos.length === 0) {
    return (
      <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border border-[#E8E1D9] bg-[#FFF4E8] text-[#6E678A]">
        <PawPrint className="h-10 w-10 text-[#FF6B4A]" aria-hidden="true" />
        <p className="text-sm font-medium">Fotos de {animalName} em breve</p>
      </div>
    );
  }

  const safeIndex = activeIndex < photos.length ? activeIndex : 0;
  const currentPhoto = photos[safeIndex];
  const hasMultiplePhotos = photos.length > 1;

  function showPrevious() {
    setActiveIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  }

  function showNext() {
    setActiveIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E8E1D9] bg-[#FFF4E8]">
      <Image
        src={currentPhoto.url}
        alt={currentPhoto.altText}
        fill
        priority
        sizes="(max-width: 768px) 100vw, 65vw"
        className="object-cover"
      />

      {hasMultiplePhotos && (
        <>
          <button
            type="button"
            onClick={showPrevious}
            aria-label="Foto anterior"
            className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#1F1A38]/65 text-white transition hover:bg-[#1F1A38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B4A]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={showNext}
            aria-label="Próxima foto"
            className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#1F1A38]/65 text-white transition hover:bg-[#1F1A38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B4A]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#1F1A38]/55 px-3 py-1.5"
            aria-label="Indicador de fotos"
          >
            {photos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Ver foto ${index + 1} de ${photos.length}`}
                aria-current={index === safeIndex ? 'true' : undefined}
                className={
                  index === safeIndex
                    ? 'h-2 w-5 rounded-full bg-white transition-all'
                    : 'h-2 w-2 rounded-full bg-white/55 transition-all hover:bg-white/80'
                }
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
