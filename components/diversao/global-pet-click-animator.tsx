'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  PET_SCENES,
  PetClickToast,
  type PetAnimationEvent,
} from '@/components/diversao/pet-click-animator';

export const PET_ANIM_TRIGGER_EVENT = 'socialpet:trigger-pet-animation';
export const PET_ANIM_TOGGLE_EVENT = 'socialpet:toggle-pet-animations';

/**
 * Animador global: dispara uma animação diferente de pet (gatinho se espreguiçando,
 * correndo atrás de bolinha, cachorrinho brincando, passarinho cantando) ao clicar
 * em links e botões em qualquer página do Adoção Pets.
 */
export function GlobalPetClickAnimator() {
  const [enabled, setEnabled] = useState(true);
  const [activeEvent, setActiveEvent] = useState<PetAnimationEvent | null>(null);
  const enabledRef = useRef(true);
  const sceneIndexRef = useRef(0);
  const counterRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    enabledRef.current = enabled;
  }, [enabled]);

  const showNextScene = useCallback(() => {
    if (!enabledRef.current) return;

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
    }, 2600);
  }, []);

  useEffect(() => {
    function handleDocumentClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;

      // Ignora botão específico de pausar/ativar animações
      if (target.closest('[data-pet-anim-control="true"]')) return;

      const clickable = target.closest('a, button, [role="tab"], [role="radio"]');
      if (!clickable) return;

      showNextScene();
    }

    function handleManualTrigger() {
      showNextScene();
    }

    function handleToggleEvent(event: Event) {
      const custom = event as CustomEvent<{ enabled?: boolean }>;
      if (typeof custom.detail?.enabled === 'boolean') {
        const next = custom.detail.enabled;
        setEnabled(next);
        if (!next) {
          if (timerRef.current) clearTimeout(timerRef.current);
          setActiveEvent(null);
        }
      }
    }

    document.addEventListener('click', handleDocumentClick, true);
    window.addEventListener(PET_ANIM_TRIGGER_EVENT, handleManualTrigger);
    window.addEventListener(PET_ANIM_TOGGLE_EVENT, handleToggleEvent);

    return () => {
      document.removeEventListener('click', handleDocumentClick, true);
      window.removeEventListener(PET_ANIM_TRIGGER_EVENT, handleManualTrigger);
      window.removeEventListener(PET_ANIM_TOGGLE_EVENT, handleToggleEvent);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [showNextScene]);

  return <PetClickToast event={activeEvent} />;
}
