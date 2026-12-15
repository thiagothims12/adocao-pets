'use client';

import { Sparkles } from 'lucide-react';

export type PetSceneId =
  | 'cat_stretch'
  | 'cat_ball'
  | 'dog_ball'
  | 'dog_jump'
  | 'bird_sing'
  | 'paws_love';

export interface PetAnimationEvent {
  id: number;
  scene: PetSceneId;
  caption: string;
}

export const PET_SCENES: ReadonlyArray<{ scene: PetSceneId; caption: string }> = [
  { scene: 'cat_stretch', caption: 'Gatinho se espreguiçando... miau!' },
  { scene: 'cat_ball', caption: 'Gatinho correndo atrás da bolinha!' },
  { scene: 'dog_ball', caption: 'Cachorrinho brincando feliz com a bolinha!' },
  { scene: 'dog_jump', caption: 'Au au! Pulando de alegria por um lar!' },
  { scene: 'bird_sing', caption: 'Passarinho cantando livre e alegre!' },
  { scene: 'paws_love', caption: 'Adotar é multiplicar carinho!' },
];

function SceneIllustration({ scene }: { scene: PetSceneId }) {
  if (scene === 'cat_stretch') {
    return (
      <svg viewBox="0 0 120 72" className="h-14 w-24" aria-hidden="true">
        {/* Gatinho se espreguiçando em arco */}
        <g className="pet-anim-stretch">
          <path
            d="M24 52 Q36 22 64 36 Q78 44 88 30"
            fill="none"
            stroke="#1F1A38"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <ellipse cx="56" cy="46" rx="22" ry="11" fill="#FFFDF7" stroke="#1F1A38" strokeWidth="2.5" />
          {/* Cabeça */}
          <circle cx="34" cy="44" r="11" fill="#FFFDF7" stroke="#1F1A38" strokeWidth="2.5" />
          {/* Orelhas pretas fofas */}
          <polygon points="25,37 23,25 32,33" fill="#1F1A38" />
          <polygon points="36,33 43,24 44,36" fill="#1F1A38" />
          {/* Olhinhos fechados relaxados */}
          <path d="M29 44 Q31 42 33 44" fill="none" stroke="#1F1A38" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M36 44 Q38 42 40 44" fill="none" stroke="#1F1A38" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="34.5" cy="47" r="1.6" fill="#FF6B4A" />
          {/* Patinhas esticadas */}
          <path d="M22 54 L36 54" stroke="#1F1A38" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M70 54 L76 60" stroke="#1F1A38" strokeWidth="3.5" strokeLinecap="round" />
          {/* Rabinho */}
          <path
            d="M78 42 Q94 34 92 20"
            fill="none"
            stroke="#1F1A38"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
        <text x="96" y="22" fontSize="14" fill="#FF6B4A">
          ♥
        </text>
      </svg>
    );
  }

  if (scene === 'cat_ball') {
    return (
      <svg viewBox="0 0 120 72" className="h-14 w-24" aria-hidden="true">
        {/* Bolinha de lã rolando */}
        <g className="pet-anim-roll">
          <circle cx="94" cy="52" r="9" fill="#FF6B4A" stroke="#1F1A38" strokeWidth="2" />
          <path d="M87 50 Q94 45 101 51" fill="none" stroke="#FFFDF7" strokeWidth="1.6" />
          <path d="M88 55 Q95 59 101 54" fill="none" stroke="#FFFDF7" strokeWidth="1.6" />
        </g>
        {/* Gatinho correndo */}
        <g className="pet-anim-hop">
          <ellipse cx="46" cy="44" rx="18" ry="11" fill="#FFFDF7" stroke="#1F1A38" strokeWidth="2.5" />
          <circle cx="62" cy="37" r="11" fill="#FFFDF7" stroke="#1F1A38" strokeWidth="2.5" />
          <polygon points="54,29 53,19 61,26" fill="#1F1A38" />
          <polygon points="65,26 72,18 72,29" fill="#1F1A38" />
          <circle cx="59" cy="36" r="1.8" fill="#1F1A38" />
          <circle cx="66" cy="36" r="1.8" fill="#1F1A38" />
          <circle cx="62.5" cy="39.5" r="1.6" fill="#FF6B4A" />
          {/* Patinha tentando pegar */}
          <path d="M68 46 L80 48" stroke="#1F1A38" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M35 52 L28 58" stroke="#1F1A38" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M28 40 Q15 30 18 20" fill="none" stroke="#1F1A38" strokeWidth="4" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (scene === 'dog_ball') {
    return (
      <svg viewBox="0 0 120 72" className="h-14 w-24" aria-hidden="true">
        {/* Bolinha amarela quicando */}
        <circle cx="96" cy="42" r="8" fill="#FFD23F" stroke="#1F1A38" strokeWidth="2" className="pet-anim-bounce" />
        {/* Cachorrinho caramelo feliz */}
        <g className="pet-anim-hop">
          <ellipse cx="46" cy="45" rx="19" ry="12" fill="#F4B266" stroke="#1F1A38" strokeWidth="2.5" />
          <circle cx="64" cy="35" r="12" fill="#F4B266" stroke="#1F1A38" strokeWidth="2.5" />
          {/* Orelha caída */}
          <ellipse cx="55" cy="36" rx="4.5" ry="9" fill="#C97B35" stroke="#1F1A38" strokeWidth="2" />
          {/* Focinho */}
          <ellipse cx="73" cy="38" rx="5.5" ry="4" fill="#FFFDF7" stroke="#1F1A38" strokeWidth="1.8" />
          <circle cx="76" cy="36.5" r="2.2" fill="#1F1A38" />
          <circle cx="65" cy="32" r="2" fill="#1F1A38" />
          {/* Rabinho abanando */}
          <path d="M27 42 Q16 32 22 22" fill="none" stroke="#C97B35" strokeWidth="4.5" strokeLinecap="round" className="pet-anim-wag" />
          {/* Patinhas */}
          <path d="M36 55 L34 62 M58 55 L64 61" stroke="#1F1A38" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (scene === 'dog_jump') {
    return (
      <svg viewBox="0 0 120 72" className="h-14 w-24" aria-hidden="true">
        <g className="pet-anim-bounce">
          <ellipse cx="56" cy="44" rx="18" ry="12" fill="#D9A066" stroke="#1F1A38" strokeWidth="2.5" />
          <circle cx="56" cy="28" r="12" fill="#D9A066" stroke="#1F1A38" strokeWidth="2.5" />
          <ellipse cx="43" cy="26" rx="4.5" ry="8.5" transform="rotate(-18 43 26)" fill="#8C582B" stroke="#1F1A38" strokeWidth="2" />
          <ellipse cx="69" cy="26" rx="4.5" ry="8.5" transform="rotate(18 69 26)" fill="#8C582B" stroke="#1F1A38" strokeWidth="2" />
          <circle cx="51" cy="26" r="2" fill="#1F1A38" />
          <circle cx="61" cy="26" r="2" fill="#1F1A38" />
          <circle cx="56" cy="30" r="2.3" fill="#1F1A38" />
          <path d="M52 34 Q56 38 60 34" fill="none" stroke="#FF6B4A" strokeWidth="2.2" strokeLinecap="round" />
          {/* Lenço teal */}
          <polygon points="46,38 66,38 56,48" fill="#15B8A6" stroke="#1F1A38" strokeWidth="1.6" />
        </g>
        <text x="20" y="24" fontSize="14" fill="#FFD23F">
          ★
        </text>
        <text x="86" y="26" fontSize="14" fill="#FF6B4A">
          ★
        </text>
      </svg>
    );
  }

  if (scene === 'bird_sing') {
    return (
      <svg viewBox="0 0 120 72" className="h-14 w-24" aria-hidden="true">
        {/* Galhinho */}
        <path d="M18 58 Q60 52 102 58" fill="none" stroke="#8C582B" strokeWidth="3.5" strokeLinecap="round" />
        {/* Passarinho fofo estilo calopsita/periquito */}
        <g className="pet-anim-hop">
          <ellipse cx="56" cy="40" rx="16" ry="13" fill="#FFD23F" stroke="#1F1A38" strokeWidth="2.4" />
          {/* Topete */}
          <path d="M54 27 Q52 15 60 18 Q58 23 62 27" fill="none" stroke="#FF6B4A" strokeWidth="2.8" strokeLinecap="round" />
          {/* Asa batendo */}
          <ellipse cx="48" cy="42" rx="9" ry="5.5" fill="#15B8A6" stroke="#1F1A38" strokeWidth="2" className="pet-anim-flap" />
          {/* Olho, bochecha e bico */}
          <circle cx="63" cy="36" r="2.2" fill="#1F1A38" />
          <circle cx="61" cy="41" r="3" fill="#FF6B4A" opacity="0.7" />
          <polygon points="71,36 80,39 71,42" fill="#FF6B4A" stroke="#1F1A38" strokeWidth="1.6" />
        </g>
        {/* Notas musicais */}
        <text x="84" y="28" fontSize="15" fill="#15B8A6" className="pet-anim-float">
          ♪
        </text>
        <text x="96" y="20" fontSize="13" fill="#FF6B4A" className="pet-anim-float">
          ♫
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 72" className="h-14 w-24" aria-hidden="true">
      <g className="pet-anim-bounce">
        <path
          d="M60 56 C40 42 30 30 38 20 C44 13 54 16 60 24 C66 16 76 13 82 20 C90 30 80 42 60 56 Z"
          fill="#FF6B4A"
          stroke="#1F1A38"
          strokeWidth="2.4"
        />
        <circle cx="53" cy="31" r="3" fill="#FFFDF7" />
        <circle cx="67" cy="31" r="3" fill="#FFFDF7" />
        <circle cx="60" cy="26" r="3" fill="#FFFDF7" />
        <ellipse cx="60" cy="38" rx="6" ry="4.5" fill="#FFFDF7" />
      </g>
    </svg>
  );
}

interface PetClickToastProps {
  event: PetAnimationEvent | null;
}

/** Selo flutuante animado que aparece a cada clique no Espaço Pet. */
export function PetClickToast({ event }: PetClickToastProps) {
  if (!event) return null;

  return (
    <div
      key={event.id}
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed right-4 bottom-4 z-50 flex max-w-[300px] items-center gap-3 rounded-2xl border-2 border-[#FF6B4A]/40 bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur-sm pet-toast-enter"
    >
      <SceneIllustration scene={event.scene} />
      <div className="min-w-0">
        <span className="inline-flex items-center gap-1 text-[11px] font-bold tracking-wide text-[#FF6B4A] uppercase">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          Espaço Pet
        </span>
        <p className="text-xs leading-snug font-semibold text-[#1F1A38]">{event.caption}</p>
      </div>
    </div>
  );
}
