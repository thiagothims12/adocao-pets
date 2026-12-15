'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Heart, X } from 'lucide-react';

interface AdoptPopupItem {
  id: string;
  kind: 'cat_white' | 'dog_caramel' | 'bird_yellow' | 'cat_orange';
  signText: string;
  message: string;
  ctaLabel: string;
  href: string;
}

const POPUP_ITEMS: AdoptPopupItem[] = [
  {
    id: 'cat-white',
    kind: 'cat_white',
    signText: 'ME ADOTE!',
    message: 'Gatinhos carinhosos esperando um lar telado e seguro!',
    ctaLabel: 'Ver gatinhos',
    href: '/animais?especie=gato',
  },
  {
    id: 'dog-caramel',
    kind: 'dog_caramel',
    signText: 'ME ADOTE!',
    message: 'Cães vacinados e castrados prontos para adoção gratuita!',
    ctaLabel: 'Ver cães',
    href: '/animais?especie=cachorro',
  },
  {
    id: 'bird-yellow',
    kind: 'bird_yellow',
    signText: 'AJUDE!',
    message: 'Veja o que os abrigos precisam hoje: lar temporário ou doações.',
    ctaLabel: 'Ver abrigos',
    href: '/abrigos',
  },
  {
    id: 'cat-orange',
    kind: 'cat_orange',
    signText: 'ME ADOTE!',
    message: 'Adoção é 100% gratuita! Conheça todos os nossos amiguinhos.',
    ctaLabel: 'Explorar animais',
    href: '/animais',
  },
];

function PetWithSignSvg({
  kind,
  signText,
}: {
  kind: AdoptPopupItem['kind'];
  signText: string;
}) {
  return (
    <svg viewBox="0 0 112 92" className="h-[74px] w-[92px] shrink-0" aria-hidden="true">
      {/* Plaquinha "Me adote!" erguida */}
      <g className="pet-anim-gentle">
        <line x1="82" y1="42" x2="82" y2="76" stroke="#8C582B" strokeWidth="4" strokeLinecap="round" />
        <rect
          x="48"
          y="8"
          width="60"
          height="32"
          rx="8"
          fill="#FFD23F"
          stroke="#1F1A38"
          strokeWidth="2.5"
        />
        <text
          x="78"
          y="28"
          textAnchor="middle"
          fontSize="9.5"
          fontWeight="800"
          fill="#1F1A38"
        >
          {signText}
        </text>
      </g>

      {/* Bichinho segurando a plaquinha */}
      {kind === 'cat_white' && (
        <g className="pet-anim-hop">
          <ellipse cx="34" cy="68" rx="18" ry="15" fill="#FFFFFF" stroke="#1F1A38" strokeWidth="2.5" />
          <circle cx="34" cy="46" r="15" fill="#FFFFFF" stroke="#1F1A38" strokeWidth="2.5" />
          <polygon points="21,37 19,22 30,33" fill="#1F1A38" />
          <polygon points="38,33 49,22 47,37" fill="#1F1A38" />
          <circle cx="29" cy="45" r="2.2" fill="#1F1A38" />
          <circle cx="39" cy="45" r="2.2" fill="#1F1A38" />
          <circle cx="34" cy="49" r="2" fill="#FF8FA3" />
          {/* Patinha segurando a plaquinha */}
          <path d="M48 64 L78 60" stroke="#1F1A38" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}

      {kind === 'dog_caramel' && (
        <g className="pet-anim-hop">
          <ellipse cx="34" cy="68" rx="19" ry="15" fill="#F4B266" stroke="#1F1A38" strokeWidth="2.5" />
          <circle cx="34" cy="45" r="15" fill="#F4B266" stroke="#1F1A38" strokeWidth="2.5" />
          <ellipse cx="19" cy="47" rx="5" ry="10" fill="#B86A28" stroke="#1F1A38" strokeWidth="2" />
          <ellipse cx="49" cy="47" rx="5" ry="10" fill="#B86A28" stroke="#1F1A38" strokeWidth="2" />
          <ellipse cx="34" cy="50" rx="7" ry="5" fill="#FFFDF7" />
          <circle cx="29" cy="43" r="2.2" fill="#1F1A38" />
          <circle cx="39" cy="43" r="2.2" fill="#1F1A38" />
          <circle cx="34" cy="48" r="2.5" fill="#1F1A38" />
          <path d="M48 64 L78 60" stroke="#B86A28" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      )}

      {kind === 'bird_yellow' && (
        <g className="pet-anim-hop">
          <path d="M32 30 Q30 18 39 22" fill="none" stroke="#FF6B4A" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="34" cy="56" rx="17" ry="20" fill="#FFD23F" stroke="#1F1A38" strokeWidth="2.5" />
          <ellipse cx="22" cy="58" rx="6" ry="10" fill="#15B8A6" stroke="#1F1A38" strokeWidth="2" />
          <circle cx="29" cy="47" r="2.2" fill="#1F1A38" />
          <circle cx="39" cy="47" r="2.2" fill="#1F1A38" />
          <circle cx="25" cy="52" r="3" fill="#FF6B4A" opacity="0.7" />
          <circle cx="43" cy="52" r="3" fill="#FF6B4A" opacity="0.7" />
          <polygon points="31,50 37,50 34,56" fill="#FF6B4A" stroke="#1F1A38" strokeWidth="1.6" />
          <path d="M48 60 L78 60" stroke="#15B8A6" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}

      {kind === 'cat_orange' && (
        <g className="pet-anim-hop">
          <ellipse cx="34" cy="68" rx="18" ry="15" fill="#FF9B54" stroke="#1F1A38" strokeWidth="2.5" />
          <circle cx="34" cy="46" r="15" fill="#FF9B54" stroke="#1F1A38" strokeWidth="2.5" />
          <polygon points="21,37 19,22 30,33" fill="#D65A1F" stroke="#1F1A38" strokeWidth="2" />
          <polygon points="38,33 49,22 47,37" fill="#D65A1F" stroke="#1F1A38" strokeWidth="2" />
          <circle cx="29" cy="45" r="2.2" fill="#1F1A38" />
          <circle cx="39" cy="45" r="2.2" fill="#1F1A38" />
          <circle cx="34" cy="49" r="2" fill="#FFFDF7" />
          <path d="M48 64 L78 60" stroke="#D65A1F" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

/**
 * Pop-up suave e periódico na Página Inicial com bichinhos segurando plaquinhas "Me adote!".
 * Aparece no canto inferior esquerdo por alguns segundos, some e volta alternando os animais.
 */
export function AdoptMePopup() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [paused, setPaused] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (dismissed || paused) return;

    const delay = visible ? 6500 : index === 0 ? 3200 : 8000;
    const timer = setTimeout(() => {
      if (visible) {
        setVisible(false);
        setIndex((prev) => (prev + 1) % POPUP_ITEMS.length);
      } else {
        setVisible(true);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [visible, dismissed, paused, index]);

  if (dismissed || !visible) return null;

  const current = POPUP_ITEMS[index % POPUP_ITEMS.length];

  return (
    <aside
      aria-label="Convite de adoção responsável"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="fixed bottom-4 left-4 z-40 w-[calc(100vw-2rem)] max-w-[330px] rounded-2xl border-2 border-[#FF6B4A]/45 bg-white/95 p-3.5 shadow-xl backdrop-blur-sm pet-toast-enter"
    >
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Fechar aviso de adoção"
        className="absolute top-2 right-2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#6E678A] transition-colors hover:bg-[#FFF4E8] hover:text-[#1F1A38]"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>

      <div className="flex items-center gap-3 pr-5">
        <PetWithSignSvg kind={current.kind} signText={current.signText} />
        <div className="min-w-0 space-y-1.5">
          <p className="text-xs leading-snug font-semibold text-[#1F1A38]">{current.message}</p>
          <Link
            href={current.href}
            className="inline-flex items-center gap-1 rounded-full bg-[#FF6B4A] px-3 py-1 text-xs font-bold text-white transition-colors hover:bg-[#E64B2B]"
          >
            <Heart className="h-3 w-3" aria-hidden="true" />
            {current.ctaLabel}
          </Link>
        </div>
      </div>
    </aside>
  );
}
