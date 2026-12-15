'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { Bird, Cat, Dog, Download, Heart, Shuffle, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

type DreamSpecies = 'gato' | 'cachorro' | 'passarinho';
type DreamAccessory = 'nenhum' | 'lenco' | 'gravata' | 'coroa' | 'oculos' | 'capa';
type DreamPersonality = 'Carinhoso' | 'Brincalhão' | 'Calmo' | 'Curioso';

interface ColorPalette {
  id: string;
  label: string;
  body: string;
  accent: string;
  belly: string;
}

const COLOR_PALETTES: ColorPalette[] = [
  { id: 'branco', label: 'Branco Neve', body: '#FFFFFF', accent: '#1F1A38', belly: '#FFF4E8' },
  { id: 'caramelo', label: 'Caramelo', body: '#F4B266', accent: '#B86A28', belly: '#FFF3DF' },
  { id: 'laranja', label: 'Laranja Sol', body: '#FF9B54', accent: '#D65A1F', belly: '#FFF2E0' },
  { id: 'cinza', label: 'Cinza Nuvem', body: '#C7C9D9', accent: '#6B708A', belly: '#F4F5FA' },
  { id: 'amarelo', label: 'Amarelo Canário', body: '#FFD23F', accent: '#15B8A6', belly: '#FFF9DC' },
  { id: 'chocolate', label: 'Chocolate', body: '#8D5B4C', accent: '#4E2E24', belly: '#F3DFD6' },
];

const ACCESSORIES: ReadonlyArray<{ id: DreamAccessory; label: string }> = [
  { id: 'nenhum', label: 'Sem acessório' },
  { id: 'lenco', label: 'Lenço Coral' },
  { id: 'gravata', label: 'Gravatinha Verde' },
  { id: 'coroa', label: 'Coroa Dourada' },
  { id: 'oculos', label: 'Óculos Estiloso' },
  { id: 'capa', label: 'Capa de Herói' },
];

const PERSONALITIES: DreamPersonality[] = ['Carinhoso', 'Brincalhão', 'Calmo', 'Curioso'];

const DEFAULT_NAMES: Record<DreamSpecies, string> = {
  gato: 'Tom',
  cachorro: 'Pipoca',
  passarinho: 'Piu',
};

interface DreamPetBuilderProps {
  onInteract: () => void;
}

/** Joguinho interativo "Monte o seu Amiguinho dos Sonhos" (Gato, Cachorro e Passarinho). */
export function DreamPetBuilder({ onInteract }: DreamPetBuilderProps) {
  const [species, setSpecies] = useState<DreamSpecies>('gato');
  const [paletteId, setPaletteId] = useState<string>('branco');
  const [accessory, setAccessory] = useState<DreamAccessory>('lenco');
  const [personality, setPersonality] = useState<DreamPersonality>('Carinhoso');
  const [petName, setPetName] = useState<string>('Tom');
  const [downloadNote, setDownloadNote] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const palette = COLOR_PALETTES.find((item) => item.id === paletteId) ?? COLOR_PALETTES[0];
  const displayName = petName.trim() || DEFAULT_NAMES[species];

  function handleSpeciesChange(next: DreamSpecies) {
    setSpecies(next);
    if (
      petName.trim() === '' ||
      Object.values(DEFAULT_NAMES).includes(petName.trim())
    ) {
      setPetName(DEFAULT_NAMES[next]);
    }
    onInteract();
  }

  function handleRandomize() {
    const speciesList: DreamSpecies[] = ['gato', 'cachorro', 'passarinho'];
    const nextSpecies = speciesList[Math.floor(Math.random() * speciesList.length)];
    const nextPalette = COLOR_PALETTES[Math.floor(Math.random() * COLOR_PALETTES.length)];
    const nextAccessory = ACCESSORIES[Math.floor(Math.random() * ACCESSORIES.length)];
    const nextPersonality = PERSONALITIES[Math.floor(Math.random() * PERSONALITIES.length)];
    const funNames: Record<DreamSpecies, string[]> = {
      gato: ['Tom', 'Lua', 'Mingau', 'Amora', 'Nuvem'],
      cachorro: ['Pipoca', 'Thor', 'Bento', 'Lili', 'Caramelo'],
      passarinho: ['Piu', 'Sol', 'Melodia', 'Chico', 'Céu'],
    };
    const pool = funNames[nextSpecies];
    const nextName = pool[Math.floor(Math.random() * pool.length)];

    setSpecies(nextSpecies);
    setPaletteId(nextPalette.id);
    setAccessory(nextAccessory.id);
    setPersonality(nextPersonality);
    setPetName(nextName);
    setDownloadNote(null);
    onInteract();
  }

  function handleDownloadCard() {
    const svgElement = svgRef.current;
    if (!svgElement) return;

    onInteract();
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgElement);
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    const img = new window.Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 720;
      canvas.height = 840;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        URL.revokeObjectURL(url);
        return;
      }

      // Fundo creme oficial do site
      ctx.fillStyle = '#FFFDF7';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Moldura suave
      ctx.strokeStyle = '#FF6B4A';
      ctx.lineWidth = 8;
      ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

      // Título
      ctx.fillStyle = '#1F1A38';
      ctx.font = 'bold 34px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Meu Amiguinho dos Sonhos', canvas.width / 2, 86);

      // Desenho SVG central
      ctx.drawImage(img, 110, 110, 500, 460);

      // Nome e características
      ctx.fillStyle = '#FF6B4A';
      ctx.font = 'bold 42px sans-serif';
      ctx.fillText(displayName, canvas.width / 2, 635);

      const speciesLabel =
        species === 'gato' ? 'Gato' : species === 'cachorro' ? 'Cachorro' : 'Passarinho';
      ctx.fillStyle = '#474066';
      ctx.font = '600 24px sans-serif';
      ctx.fillText(`${speciesLabel} • ${palette.label} • ${personality}`, canvas.width / 2, 682);

      // Rodapé adoção consciente
      ctx.fillStyle = '#15B8A6';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText('Adoção 100% gratuita e consciente • Adoção Pets', canvas.width / 2, 765);

      const pngUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = pngUrl;
      link.download = `amiguinho-${displayName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
      link.click();
      URL.revokeObjectURL(url);
      setDownloadNote('Cartão salvo com sucesso no seu computador!');
    };
    img.src = url;
  }

  const adoptHref =
    species === 'gato'
      ? '/animais?especie=gato'
      : species === 'cachorro'
        ? '/animais?especie=cachorro'
        : '/abrigos';

  return (
    <section aria-labelledby="dream-pet-heading" className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge variant="primary">Joguinho interativo</Badge>
          <h2
            id="dream-pet-heading"
            className="mt-2 font-display text-2xl font-bold text-[#1F1A38] sm:text-3xl"
          >
            Monte o seu Amiguinho dos Sonhos
          </h2>
          <p className="mt-1 text-sm text-[#6E678A]">
            Escolha entre gato, cachorro ou passarinho, personalize cores e acessórios e depois
            conheça pets reais esperando um lar!
          </p>
        </div>

        <Button type="button" variant="outline" onClick={handleRandomize}>
          <Shuffle className="h-4 w-4" aria-hidden="true" />
          Sortear amiguinho
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start">
        {/* Palco visual do amiguinho */}
        <Card className="overflow-hidden bg-[#FFF4E8]">
          <CardContent className="flex flex-col items-center p-6 text-center">
            <div className="mb-3 flex flex-wrap justify-center gap-2">
              <Badge variant="neutral">
                {species === 'gato' ? 'Gato' : species === 'cachorro' ? 'Cachorro' : 'Passarinho'}
              </Badge>
              <Badge variant="teal">{personality}</Badge>
              <Badge variant="primary">{palette.label}</Badge>
            </div>

            <div className="relative flex w-full max-w-[340px] items-center justify-center rounded-3xl border border-[#E8E1D9] bg-[#FFFDF7] p-4 shadow-xs">
              <svg
                ref={svgRef}
                viewBox="0 0 280 260"
                className="h-64 w-64 pet-anim-gentle"
                role="img"
                aria-label={`Ilustração personalizada de ${displayName}, um ${species} na cor ${palette.label}`}
              >
                {/* Sombra no chão */}
                <ellipse cx="140" cy="232" rx="74" ry="12" fill="#E8E1D9" opacity="0.7" />

                {/* Capa de Super-Herói (atrás do corpo) */}
                {accessory === 'capa' && (
                  <path
                    d="M95 142 Q64 185 70 222 Q140 212 210 222 Q216 185 185 142 Z"
                    fill="#FF6B4A"
                    stroke="#1F1A38"
                    strokeWidth="3"
                  />
                )}

                {species === 'gato' && (
                  <g>
                    {/* Rabo peludo */}
                    <path
                      d="M192 198 Q242 182 232 132 Q226 112 214 124"
                      fill="none"
                      stroke={palette.accent}
                      strokeWidth="15"
                      strokeLinecap="round"
                    />
                    {/* Corpo */}
                    <ellipse cx="140" cy="182" rx="54" ry="44" fill={palette.body} stroke="#1F1A38" strokeWidth="3.5" />
                    {/* Juba no peito */}
                    <ellipse cx="140" cy="176" rx="28" ry="26" fill={palette.belly} />
                    {/* Patinhas */}
                    <ellipse cx="115" cy="220" rx="14" ry="10" fill={palette.body} stroke="#1F1A38" strokeWidth="3" />
                    <ellipse cx="165" cy="220" rx="14" ry="10" fill={palette.body} stroke="#1F1A38" strokeWidth="3" />
                    {/* Orelhas */}
                    <polygon points="88,92 84,38 124,68" fill={palette.accent} stroke="#1F1A38" strokeWidth="3.5" strokeLinejoin="round" />
                    <polygon points="192,92 196,38 156,68" fill={palette.accent} stroke="#1F1A38" strokeWidth="3.5" strokeLinejoin="round" />
                    <polygon points="94,82 93,52 114,70" fill="#FFB3C1" />
                    <polygon points="186,82 187,52 166,70" fill="#FFB3C1" />
                    {/* Cabeça */}
                    <ellipse cx="140" cy="108" rx="56" ry="48" fill={palette.body} stroke="#1F1A38" strokeWidth="3.5" />
                    {/* Manchinha charmosa na testa */}
                    <path d="M118 62 Q142 56 156 76 Q135 80 118 62 Z" fill={palette.accent} opacity="0.85" />
                    {/* Olhos dourados brilhantes */}
                    <ellipse cx="118" cy="106" rx="9" ry="10" fill="#FFD23F" stroke="#1F1A38" strokeWidth="2.5" />
                    <ellipse cx="162" cy="106" rx="9" ry="10" fill="#FFD23F" stroke="#1F1A38" strokeWidth="2.5" />
                    <circle cx="119" cy="106" r="4.5" fill="#1F1A38" />
                    <circle cx="163" cy="106" r="4.5" fill="#1F1A38" />
                    <circle cx="121" cy="103" r="2" fill="#FFFFFF" />
                    <circle cx="165" cy="103" r="2" fill="#FFFFFF" />
                    {/* Narizinho rosa e sorriso */}
                    <polygon points="134,119 146,119 140,126" fill="#FF8FA3" stroke="#1F1A38" strokeWidth="1.8" />
                    <path d="M128 130 Q134 136 140 128 Q146 136 152 130" fill="none" stroke="#1F1A38" strokeWidth="2.5" strokeLinecap="round" />
                    {/* Bigodes */}
                    <path d="M72 114 L100 118 M70 126 L100 124 M180 118 L208 114 M180 124 L210 126" stroke="#1F1A38" strokeWidth="2.2" strokeLinecap="round" />
                  </g>
                )}

                {species === 'cachorro' && (
                  <g>
                    {/* Rabinho abanando */}
                    <path
                      d="M190 190 Q232 166 226 136"
                      fill="none"
                      stroke={palette.accent}
                      strokeWidth="14"
                      strokeLinecap="round"
                    />
                    {/* Corpo */}
                    <ellipse cx="140" cy="184" rx="56" ry="42" fill={palette.body} stroke="#1F1A38" strokeWidth="3.5" />
                    <ellipse cx="140" cy="184" rx="30" ry="26" fill={palette.belly} />
                    {/* Patinhas */}
                    <ellipse cx="114" cy="220" rx="15" ry="10" fill={palette.body} stroke="#1F1A38" strokeWidth="3" />
                    <ellipse cx="166" cy="220" rx="15" ry="10" fill={palette.body} stroke="#1F1A38" strokeWidth="3" />
                    {/* Orelhas caídas fofas */}
                    <ellipse cx="82" cy="108" rx="18" ry="34" transform="rotate(14 82 108)" fill={palette.accent} stroke="#1F1A38" strokeWidth="3.5" />
                    <ellipse cx="198" cy="108" rx="18" ry="34" transform="rotate(-14 198 108)" fill={palette.accent} stroke="#1F1A38" strokeWidth="3.5" />
                    {/* Cabeça */}
                    <ellipse cx="140" cy="106" rx="54" ry="48" fill={palette.body} stroke="#1F1A38" strokeWidth="3.5" />
                    {/* Focinho claro */}
                    <ellipse cx="140" cy="126" rx="25" ry="17" fill={palette.belly} stroke="#1F1A38" strokeWidth="2.2" />
                    {/* Olhos */}
                    <circle cx="118" cy="99" r="7.5" fill="#1F1A38" />
                    <circle cx="162" cy="99" r="7.5" fill="#1F1A38" />
                    <circle cx="120" cy="96" r="2.6" fill="#FFFFFF" />
                    <circle cx="164" cy="96" r="2.6" fill="#FFFFFF" />
                    {/* Nariz e língua feliz */}
                    <ellipse cx="140" cy="118" rx="9" ry="6.5" fill="#1F1A38" />
                    <path d="M128 131 Q140 140 152 131" fill="none" stroke="#1F1A38" strokeWidth="2.6" strokeLinecap="round" />
                    <ellipse cx="140" cy="138" rx="6" ry="7" fill="#FF6B4A" stroke="#1F1A38" strokeWidth="2" />
                  </g>
                )}

                {species === 'passarinho' && (
                  <g>
                    {/* Galhinho */}
                    <path d="M44 224 Q140 210 236 224" fill="none" stroke="#8C582B" strokeWidth="10" strokeLinecap="round" />
                    {/* Rabo de penas */}
                    <polygon points="175,180 232,196 220,214 168,198" fill={palette.accent} stroke="#1F1A38" strokeWidth="3" strokeLinejoin="round" />
                    {/* Topete */}
                    <path d="M132 62 Q124 28 144 38 Q144 24 156 44 Q152 54 148 64" fill="none" stroke={palette.accent} strokeWidth="6" strokeLinecap="round" />
                    {/* Corpo fofinho */}
                    <ellipse cx="140" cy="146" rx="56" ry="64" fill={palette.body} stroke="#1F1A38" strokeWidth="3.5" />
                    {/* Barriguinha */}
                    <ellipse cx="140" cy="166" rx="36" ry="38" fill={palette.belly} />
                    {/* Asinhas */}
                    <ellipse cx="88" cy="156" rx="18" ry="32" transform="rotate(18 88 156)" fill={palette.accent} stroke="#1F1A38" strokeWidth="3" />
                    <ellipse cx="192" cy="156" rx="18" ry="32" transform="rotate(-18 192 156)" fill={palette.accent} stroke="#1F1A38" strokeWidth="3" />
                    {/* Olhos e bochechas rosadas */}
                    <circle cx="118" cy="108" r="7" fill="#1F1A38" />
                    <circle cx="162" cy="108" r="7" fill="#1F1A38" />
                    <circle cx="120" cy="105" r="2.4" fill="#FFFFFF" />
                    <circle cx="164" cy="105" r="2.4" fill="#FFFFFF" />
                    <circle cx="106" cy="122" r="9" fill="#FF6B4A" opacity="0.65" />
                    <circle cx="174" cy="122" r="9" fill="#FF6B4A" opacity="0.65" />
                    {/* Bico */}
                    <polygon points="131,116 149,116 140,132" fill="#FF9B54" stroke="#1F1A38" strokeWidth="2.5" strokeLinejoin="round" />
                    {/* Patinhas no galho */}
                    <path d="M122 208 L122 220 M158 208 L158 220" stroke="#FF9B54" strokeWidth="5" strokeLinecap="round" />
                  </g>
                )}

                {/* Acessórios sobrepostos */}
                {accessory === 'lenco' && (
                  <polygon
                    points="106,150 174,150 140,182"
                    fill="#FF6B4A"
                    stroke="#1F1A38"
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                  />
                )}
                {accessory === 'gravata' && (
                  <g>
                    <polygon points="116,144 138,154 116,164" fill="#15B8A6" stroke="#1F1A38" strokeWidth="2.5" />
                    <polygon points="164,144 142,154 164,164" fill="#15B8A6" stroke="#1F1A38" strokeWidth="2.5" />
                    <circle cx="140" cy="154" r="6" fill="#FFD23F" stroke="#1F1A38" strokeWidth="2.2" />
                  </g>
                )}
                {accessory === 'coroa' && (
                  <polygon
                    points="112,64 118,36 132,52 140,30 148,52 162,36 168,64"
                    fill="#FFD23F"
                    stroke="#1F1A38"
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                  />
                )}
                {accessory === 'oculos' && (
                  <g>
                    <circle cx="118" cy="105" r="15" fill="#15B8A6" fillOpacity="0.22" stroke="#1F1A38" strokeWidth="3.2" />
                    <circle cx="162" cy="105" r="15" fill="#15B8A6" fillOpacity="0.22" stroke="#1F1A38" strokeWidth="3.2" />
                    <line x1="133" y1="105" x2="147" y2="105" stroke="#1F1A38" strokeWidth="3.2" />
                  </g>
                )}
              </svg>
            </div>

            <h3 className="mt-4 font-display text-2xl font-bold text-[#1F1A38]">{displayName}</h3>
            <p className="mt-1 text-xs text-[#6E678A]">
              Seu amiguinho dos sonhos pronto para inspirar uma adoção responsável!
            </p>

            <div className="mt-4 flex w-full flex-col gap-2.5 sm:flex-row">
              <Button type="button" variant="outline" onClick={handleDownloadCard} className="flex-1">
                <Download className="h-4 w-4" aria-hidden="true" />
                Baixar cartão (PNG)
              </Button>
              <Button asChild className="flex-1">
                <Link href={adoptHref}>
                  <Heart className="h-4 w-4" aria-hidden="true" />
                  Adotar um amigo real
                </Link>
              </Button>
            </div>

            {downloadNote && (
              <p className="mt-2.5 text-xs font-semibold text-[#0B7468]">{downloadNote}</p>
            )}
          </CardContent>
        </Card>

        {/* Controles de personalização */}
        <Card>
          <CardContent className="space-y-5 p-5 sm:p-6">
            {/* 1. Espécie */}
            <div className="space-y-2">
              <span className="block text-sm font-semibold text-[#1F1A38]">1. Escolha o animal</span>
              <div className="grid grid-cols-3 gap-2.5">
                {(
                  [
                    { key: 'gato', label: 'Gato', icon: Cat },
                    { key: 'cachorro', label: 'Cachorro', icon: Dog },
                    { key: 'passarinho', label: 'Passarinho', icon: Bird },
                  ] as const
                ).map(({ key, label, icon: Icon }) => {
                  const active = species === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleSpeciesChange(key)}
                      aria-pressed={active}
                      className={`flex min-h-[54px] cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-2 px-3 py-2 text-xs font-bold transition-all ${
                        active
                          ? 'border-[#FF6B4A] bg-[#FFF0EC] text-[#B93518]'
                          : 'border-[#E8E1D9] bg-white text-[#474066] hover:border-[#FF6B4A]/60'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Nome */}
            <div className="space-y-1.5">
              <label htmlFor="dream-pet-name" className="block text-sm font-semibold text-[#1F1A38]">
                2. Nome do amiguinho
              </label>
              <input
                id="dream-pet-name"
                type="text"
                maxLength={24}
                value={petName}
                onChange={(e) => setPetName(e.target.value)}
                placeholder="Ex.: Tom, Pipoca ou Piu"
                className="min-h-[44px] w-full rounded-xl border border-[#E8E1D9] bg-white px-3.5 py-2 text-sm text-[#1F1A38] focus:border-[#FF6B4A] focus:outline-none focus:ring-2 focus:ring-[#FF6B4A]/20"
              />
            </div>

            {/* 3. Cor */}
            <div className="space-y-2">
              <span className="block text-sm font-semibold text-[#1F1A38]">
                3. Cor da pelagem / plumagem
              </span>
              <div className="flex flex-wrap gap-2">
                {COLOR_PALETTES.map((item) => {
                  const active = paletteId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setPaletteId(item.id);
                        onInteract();
                      }}
                      aria-pressed={active}
                      className={`inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full border px-3 text-xs font-semibold transition-all ${
                        active
                          ? 'border-[#1F1A38] bg-[#FFF4E8] text-[#1F1A38] ring-2 ring-[#FF6B4A]/40'
                          : 'border-[#E8E1D9] bg-white text-[#474066] hover:border-[#1F1A38]'
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-[#1F1A38]/40"
                        style={{ backgroundColor: item.body }}
                        aria-hidden="true"
                      />
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Acessório */}
            <div className="space-y-2">
              <span className="block text-sm font-semibold text-[#1F1A38]">
                4. Roupinha ou acessório
              </span>
              <div className="flex flex-wrap gap-2">
                {ACCESSORIES.map((item) => {
                  const active = accessory === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setAccessory(item.id);
                        onInteract();
                      }}
                      aria-pressed={active}
                      className={`min-h-[38px] cursor-pointer rounded-full border px-3.5 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-[#15B8A6] bg-[#E6FAF7] text-[#0B7468]'
                          : 'border-[#E8E1D9] bg-white text-[#474066] hover:border-[#15B8A6]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Personalidade */}
            <div className="space-y-2">
              <span className="block text-sm font-semibold text-[#1F1A38]">
                5. Jeitinho especial
              </span>
              <div className="flex flex-wrap gap-2">
                {PERSONALITIES.map((item) => {
                  const active = personality === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setPersonality(item);
                        onInteract();
                      }}
                      aria-pressed={active}
                      className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1 rounded-full border px-3.5 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-[#FF6B4A] bg-[#FFF0EC] text-[#B93518]'
                          : 'border-[#E8E1D9] bg-white text-[#474066] hover:border-[#FF6B4A]'
                      }`}
                    >
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
