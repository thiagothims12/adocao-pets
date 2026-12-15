'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Gamepad2, HelpCircle, Pause, Play, Sparkles } from 'lucide-react';
import { AdoptionQuiz } from '@/components/diversao/adoption-quiz';
import { CuriositiesSection } from '@/components/diversao/curiosities-section';
import { DreamPetBuilder } from '@/components/diversao/dream-pet-builder';
import {
  PET_SCENES,
  PetClickToast,
  type PetAnimationEvent,
} from '@/components/diversao/pet-click-animator';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

/** Central interativa do Espaço Pet (/diversao) com animações de animais a cada clique. */
export function DiversaoHub() {
  const [animationsEnabled, setAnimationsEnabled] = useState(true);
  const [activeEvent, setActiveEvent] = useState<PetAnimationEvent | null>(null);
  const sceneIndexRef = useRef(0);
  const counterRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const triggerPetAnimation = useCallback(() => {
    if (!animationsEnabled) return;

    const current = PET_SCENES[sceneIndexRef.current % PET_SCENES.length];
    sceneIndexRef.current += 1;
    counterRef.current += 1;

    setActiveEvent({
      id: counterRef.current,
      scene: current.scene,
      caption: current.caption,
    });

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setActiveEvent(null);
    }, 2800);
  }, [animationsEnabled]);

  function handleToggleAnimations() {
    setAnimationsEnabled((prev) => {
      const next = !prev;
      if (!next) {
        if (timerRef.current) clearTimeout(timerRef.current);
        setActiveEvent(null);
      }
      return next;
    });
  }

  return (
    <div className="space-y-12">
      {/* Banner acolhedor do Espaço Pet */}
      <Card className="overflow-hidden border-[#FF6B4A]/25 bg-gradient-to-br from-[#FFF4E8] via-[#FFFDF7] to-[#E6FAF7]">
        <CardContent className="p-6 sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="primary">Espaço Pet Interativo</Badge>
                <Badge variant="teal">Adoção gratuita e consciente</Badge>
              </div>
              <h1 className="font-display text-3xl font-bold text-[#1F1A38] sm:text-4xl">
                Brinque, descubra curiosidades e monte seu amiguinho!
              </h1>
              <p className="text-sm leading-relaxed text-[#474066] sm:text-base">
                A cada clique nas atividades abaixo, um gatinho se espreguiçando, um cachorrinho
                brincando ou um passarinho cantando aparece para animar a sua visita!
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Button type="button" onClick={triggerPetAnimation}>
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Ver animação pet!
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={handleToggleAnimations}
                aria-pressed={animationsEnabled}
              >
                {animationsEnabled ? (
                  <>
                    <Pause className="h-4 w-4" aria-hidden="true" />
                    Pausar animações
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" aria-hidden="true" />
                    Ativar animações
                  </>
                )}
              </Button>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2 border-t border-[#E8E1D9] pt-4">
            <a
              href="#monte-amiguinho"
              onClick={triggerPetAnimation}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-white px-4 text-xs font-semibold text-[#1F1A38] shadow-xs transition-colors hover:bg-[#FFF0EC] hover:text-[#B93518]"
            >
              <Gamepad2 className="h-3.5 w-3.5 text-[#FF6B4A]" aria-hidden="true" />
              Monte seu Amiguinho
            </a>
            <a
              href="#curiosidades"
              onClick={triggerPetAnimation}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-white px-4 text-xs font-semibold text-[#1F1A38] shadow-xs transition-colors hover:bg-[#E6FAF7] hover:text-[#0B7468]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#15B8A6]" aria-hidden="true" />
              Curiosidades
            </a>
            <a
              href="#quiz-adocao"
              onClick={triggerPetAnimation}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-white px-4 text-xs font-semibold text-[#1F1A38] shadow-xs transition-colors hover:bg-[#FFF4E8] hover:text-[#1F1A38]"
            >
              <HelpCircle className="h-3.5 w-3.5 text-[#FF6B4A]" aria-hidden="true" />
              Quiz Verdade ou Mito
            </a>
          </div>
        </CardContent>
      </Card>

      <div id="monte-amiguinho" className="scroll-mt-24">
        <DreamPetBuilder onInteract={triggerPetAnimation} />
      </div>

      <div id="curiosidades" className="scroll-mt-24">
        <CuriositiesSection onInteract={triggerPetAnimation} />
      </div>

      <div id="quiz-adocao" className="scroll-mt-24">
        <AdoptionQuiz onInteract={triggerPetAnimation} />
      </div>

      <PetClickToast event={activeEvent} />
    </div>
  );
}
