'use client';

import { useEffect, useId, useRef } from 'react';
import { usePathname } from 'next/navigation';

let hasPlayedIntroOnLoad = false;

/**
 * Motion de abertura do logo na página inicial (`/`), conforme mockup aprovado em `10-motion-logo.html`:
 * aparece grande no centro, gira a casinha + patinha em 3D (360°), e recolhe até o logo do cabeçalho.
 */
export function LogoIntroMotion() {
  const pathname = usePathname();
  const badgeGradId = useId();
  const veilRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const housePawRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (pathname !== '/' || hasPlayedIntroOnLoad) return;
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const veil = veilRef.current;
    const stage = stageRef.current;
    const floatingBrand = brandRef.current;
    const housePaw = housePawRef.current;
    const headerBrand = document.querySelector<HTMLElement>('[data-brand-logo="header"]');

    if (!veil || !stage || !floatingBrand || !housePaw || !headerBrand) return;

    hasPlayedIntroOnLoad = true;
    const timers: Array<ReturnType<typeof setTimeout>> = [];
    let rafId = 0;

    // Estado inicial da abertura
    headerBrand.style.transition = 'opacity 160ms ease';
    headerBrand.style.opacity = '0';
    veil.classList.add('is-active');
    stage.classList.add('is-visible');
    housePaw.classList.remove('is-spinning');

    floatingBrand.style.transition = 'none';
    floatingBrand.style.opacity = '0';
    floatingBrand.style.transform = 'translate(0px, 0px) scale(0.84)';

    rafId = window.requestAnimationFrame(() => {
      // Fase 1: Logo aparece grande no centro da tela
      floatingBrand.style.transition =
        'transform 450ms cubic-bezier(0.22, 1, 0.36, 1), opacity 340ms ease';
      floatingBrand.style.opacity = '1';
      floatingBrand.style.transform = 'translate(0px, 0px) scale(1)';

      // Fase 2: Casinha + patinha juntas giram 360° em 3D
      timers.push(
        setTimeout(() => {
          housePaw.classList.add('is-spinning');
        }, 450)
      );

      // Fase 3: Recolhe suavemente até a posição exata no canto superior esquerdo
      timers.push(
        setTimeout(() => {
          const targetRect = headerBrand.getBoundingClientRect();
          const currentRect = floatingBrand.getBoundingClientRect();

          if (targetRect.width > 0 && currentRect.width > 0) {
            const targetCenterX = targetRect.left + targetRect.width / 2;
            const targetCenterY = targetRect.top + targetRect.height / 2;
            const currentCenterX = currentRect.left + currentRect.width / 2;
            const currentCenterY = currentRect.top + currentRect.height / 2;

            const dx = targetCenterX - currentCenterX;
            const dy = targetCenterY - currentCenterY;
            const endScale = targetRect.width / currentRect.width;

            floatingBrand.style.transition =
              'transform 920ms cubic-bezier(0.22, 1, 0.36, 1)';
            floatingBrand.style.transform = `translate(${dx}px, ${dy}px) scale(${endScale})`;
          }

          veil.classList.remove('is-active');
        }, 1960)
      );

      // Fase 4: Encaixe no logo real do cabeçalho
      timers.push(
        setTimeout(() => {
          headerBrand.style.opacity = '';
          floatingBrand.style.transition = 'opacity 160ms ease';
          floatingBrand.style.opacity = '0';
        }, 2880)
      );

      timers.push(
        setTimeout(() => {
          stage.classList.remove('is-visible');
          housePaw.classList.remove('is-spinning');
        }, 3060)
      );
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      while (timers.length) {
        clearTimeout(timers.pop());
      }
      veil.classList.remove('is-active');
      stage.classList.remove('is-visible');
      housePaw.classList.remove('is-spinning');
      headerBrand.style.opacity = '';
    };
  }, [pathname]);

  return (
    <>
      <div ref={veilRef} className="logo-intro-veil" aria-hidden="true" />
      <div ref={stageRef} className="logo-intro-stage" aria-hidden="true">
        <div ref={brandRef} className="logo-intro-brand">
          <div className="logo-intro-icon-box">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
              <defs>
                <linearGradient
                  id={badgeGradId}
                  x1="6"
                  y1="6"
                  x2="58"
                  y2="58"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#FF7F5C" />
                  <stop offset="55%" stopColor="#FF6B4A" />
                  <stop offset="100%" stopColor="#E64B2B" />
                </linearGradient>
              </defs>
              <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${badgeGradId})`} />
              <path
                d="M50 11 L51.4 14.1 L54.5 15.5 L51.4 16.9 L50 20 L48.6 16.9 L45.5 15.5 L48.6 14.1 Z"
                fill="#FFD23F"
              />
            </svg>

            <svg
              ref={housePawRef}
              className="logo-intro-house-paw-3d"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 64 64"
              fill="none"
            >
              <path
                d="M12.5 29.5 L30.2 14.2 C31.2 13.3 32.8 13.3 33.8 14.2 L51.5 29.5 C52.7 30.5 52 32.5 50.4 32.5 L46 32.5 L46 47.5 C46 50.3 43.8 52.5 41 52.5 L23 52.5 C20.2 52.5 18 50.3 18 47.5 L18 32.5 L13.6 32.5 C12 32.5 11.3 30.5 12.5 29.5 Z"
                fill="#FFFDF7"
              />
              <circle cx="25.2" cy="30.6" r="2.4" fill="#15B8A6" />
              <circle cx="32" cy="27.8" r="2.7" fill="#15B8A6" />
              <circle cx="38.8" cy="30.6" r="2.4" fill="#15B8A6" />
              <path
                d="M32 47.8 C26.4 44.1 23.6 40.8 23.6 37.6 C23.6 35.3 25.4 33.6 27.7 33.6 C29.5 33.6 31 34.6 32 36.2 C33 34.6 34.5 33.6 36.3 33.6 C38.6 33.6 40.4 35.3 40.4 37.6 C40.4 40.8 37.6 44.1 32 47.8 Z"
                fill="#FF6B4A"
              />
            </svg>
          </div>
          <span>
            Adoção <span className="text-[#FF6B4A]">Pets</span>
          </span>
        </div>
      </div>
    </>
  );
}
