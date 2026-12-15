'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Presentation,
  ShieldCheck,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface PitchSource {
  label: string;
  href: string;
}

interface PitchSlide {
  number: number;
  title: string;
  question: string;
  speaker: string;
  duration: string;
  highlight?: string;
  bullets: string[];
  sources?: PitchSource[];
  demoLinks?: Array<{ label: string; href: string }>;
}

const PITCH_SLIDES: PitchSlide[] = [
  {
    number: 1,
    title: '1. Problema',
    question: 'O que acontece hoje com abrigos e com quem quer adotar ou ajudar?',
    speaker: 'Elisama',
    duration: '~45s',
    bullets: [
      'Abrigos perdem horas respondendo mensagens soltas em redes sociais sem saber se a pessoa tem estrutura compatível.',
      'Pessoas enfrentam formulários longos e isolados, sem saber do que cada abrigo precisa além da adoção (lar temporário, voluntariado, doações).',
      'Sites de anúncio direto expõem contatos sem triagem prévia, abrindo margem para desgaste e golpes.',
    ],
  },
  {
    number: 2,
    title: '2. Quem sofre',
    question: 'Quem são as pessoas e os abrigos, e quantos são?',
    speaker: 'Elisama',
    duration: '~45s',
    highlight:
      'Sem censo nacional obrigatório único para abrigos informais: os números abaixo cobrem entidades mapeadas pelo Instituto Pet Brasil (IPB).',
    bullets: [
      '~4,8 milhões de cães e gatos vivem em situação de vulnerabilidade no Brasil (~60% cães e ~40% gatos).',
      'De 185 mil a ~201 mil animais estão acolhidos sob tutela de ONGs e grupos de protetores mapeados (~60% por maus-tratos e ~40% por abandono).',
      'Cada abrigo sobrecarregado precisa de visibilidade estruturada para adoções e apoio operacional contínuo.',
    ],
    sources: [
      {
        label: 'CNN Brasil / IPB (~4,8 milhões em vulnerabilidade)',
        href: 'https://www.cnnbrasil.com.br/nacional/quase-5-milhoes-de-pets-estao-em-situacao-de-vulnerabilidade-no-brasil/',
      },
      {
        label: 'CNN Brasil / IPB (quase 185 mil em ONGs)',
        href: 'https://www.cnnbrasil.com.br/nacional/brasil-tem-quase-185-mil-animais-resgatados-por-ongs-diz-instituto/',
      },
      {
        label: 'Cães & Gatos / IPB (60% maus-tratos / 40% abandono)',
        href: 'https://caesegatos.com.br/brasil-tem-cerca-de-185-mil-animais-abandonados-ou-resgatados-apos-maus-tratos/',
      },
    ],
  },
  {
    number: 3,
    title: '3. O que já existe',
    question: 'Quais sites existem e onde eles param?',
    speaker: 'Thiago',
    duration: '~45s',
    bullets: [
      'Vitrines unilaterais (Adote Petz e Ampara Animal): formulários longos ou genéricos sem perfil reutilizável para quem adota e sem necessidades dos abrigos.',
      'Anúncios abertos (Amigo Não se Compra): contato exposto sem triagem nem separação clara entre ONGs e pessoas físicas.',
      'Lacuna recente: Adopets atua em modelo B2B pago em inglês (EUA/CA/NZ) e a plataforma melhoramigo.ai encerrou operação em 31/07/2026.',
    ],
    sources: [
      {
        label: 'Olhar Digital (5 sites de adoção)',
        href: 'https://olhardigital.com.br/2025/02/15/internet-e-redes-sociais/caes-e-gatos-5-sites-para-voce-encontrar-animais-para-adocao/',
      },
      {
        label: 'Startupi (Adopets B2B)',
        href: 'https://startupi.com.br/startup-adopets-500-mil-adotados/',
      },
      {
        label: 'Fast Company Brasil (melhoramigo.ai)',
        href: 'https://fastcompanybrasil.com/ia/com-felca-pedigree-aposta-em-ia-para-incentivar-adocao-responsavel/',
      },
    ],
  },
  {
    number: 4,
    title: '4. Nossa solução',
    question: 'Qual é a frase do diferencial?',
    speaker: 'Thiago',
    duration: '~45s',
    highlight:
      'Para abrigos e pessoas que querem adotar ou ajudar, que perdem tempo em formulários soltos ou contatos expostos sem saber se há compatibilidade, nosso site é uma rede de conexão direta entre o que o abrigo precisa e o que a pessoa oferece. Diferente de Adote Petz e Amigo Não se Compra, ele dá perfil estruturado aos dois lados e só libera o contato após o aceite do abrigo.',
    bullets: [
      'Adoção 100% gratuita travada no banco de dados (is_free = true) e confirmação obrigatória de 18+ anos.',
      'Privacidade protegida por Row Level Security (RLS): endereço completo do abrigo nunca aparece e contatos só abrem após o aceite.',
      'Painel completo (/painel) com edição de perfil, upload de até 3 fotos (≤ 2 MB) e recuperação de senha em /entrar.',
      'Identidade própria acolhedora (logo, favicon e abertura 3D) + Espaço Pet (/diversao) com Quiz Verdade ou Mito sobre adoção consciente.',
    ],
  },
  {
    number: 5,
    title: '5. Demonstração',
    question: 'Como funciona, ao vivo, no site publicado?',
    speaker: 'Elisama & Thiago',
    duration: '~2m00s',
    bullets: [
      '1. Início (/): abertura com logo 3D, proposta clara e entradas diretas para "Quero adotar ou ajudar" e "Sou um abrigo".',
      '2. Catálogo (/animais) e Ficha (/animais/[id]): filtros reais no Supabase (5 abrigos e 20+ animais), galeria, tags e necessidades do abrigo.',
      '3. Abrigos (/abrigos/[id]) e Pessoas (/pessoas/[id]): o que cada lado busca e oferece, preservando endereço e contatos privados.',
      '4. Conta e Painel (/entrar e /painel): cadastro Pessoa/Abrigo, recuperação de senha, edição de perfil e upload de fotos até 2 MB.',
      '5. Conexões (/conexoes) e Espaço Pet (/diversao): envio 18+, aceite pelo abrigo liberando contato via RLS, sugestões e quiz educativo.',
    ],
    demoLinks: [
      { label: 'Abrir Início (/)', href: '/' },
      { label: 'Explorar Animais (/animais)', href: '/animais' },
      { label: 'Ver Abrigos (/abrigos)', href: '/abrigos' },
      { label: 'Entrar e Painel (/entrar)', href: '/entrar' },
      { label: 'Fluxo de Conexões (/conexoes)', href: '/conexoes' },
      { label: 'Espaço Pet (/diversao)', href: '/diversao' },
    ],
  },
  {
    number: 6,
    title: '6. Como se sustenta',
    question: 'De onde vem o dinheiro: patrocínio, eventos, marcas parceiras?',
    speaker: 'Thiago',
    duration: '~45s',
    bullets: [
      'Uso sempre gratuito para abrigos e adotantes — adoção nunca tem cobrança na plataforma.',
      'Receita pós-MVP: patrocínio de feiras e campanhas temáticas + selo de "Marca Apoiadora" com relatórios agregados de impacto (sem venda de dados).',
      'Custo atual (MVP): R$ 0,00 na Vercel Hobby (não comercial), Supabase Free, GitHub e HeyGen Free.',
      'Custo em operação comercial: Vercel Pro (US$ 20/mês por assento), domínio .com.br/.org.br (R$ 40,00/ano) e Supabase Pro (US$ 25/mês) quando crescer.',
    ],
    sources: [
      { label: 'Vercel Pricing (Hobby & Pro)', href: 'https://vercel.com/pricing' },
      { label: 'Supabase Pricing (Free & Pro)', href: 'https://supabase.com/pricing' },
      { label: 'Registro.br Preços (R$ 40/ano)', href: 'https://registro.br/dominio/precos/' },
      { label: 'HeyGen Pricing', href: 'https://www.heygen.com/pricing' },
    ],
  },
  {
    number: 7,
    title: '7. O pedido',
    question: 'O que pedimos ao patrocinador e o que ele recebe em troca?',
    speaker: 'Elisama',
    duration: '~45s',
    bullets: [
      'O que pedimos: patrocínio inicial para viabilizar a transição para operação comercial (Vercel Pro, domínio próprio e apoio às primeiras feiras locais de adoção).',
      'O que o patrocinador recebe: posicionamento como Marca Apoiadora na página inicial e em campanhas locais, com transparência total e métricas agregadas.',
      'Compromisso ético: zero venda de dados pessoais e proteção comprovada por regras RLS e testes automáticos.',
    ],
  },
  {
    number: 8,
    title: '8. Próximos passos',
    question: 'O que será feito nos próximos três meses com esse apoio?',
    speaker: 'Thiago',
    duration: '~45s',
    bullets: [
      'Mês 1 (Base comercial e confiança): migração para Vercel Pro e domínio próprio, Termos de Uso, Política de Privacidade (LGPD) e fluxo de moderação.',
      'Mês 2 (Comunidade e provas sociais): página de marcas apoiadoras, feed de Histórias reais pós-adoção e agenda de Eventos patrocinados com mapa.',
      'Mês 3 (Match inteligente e escala regional): evoluir as Sugestões de /conexoes com compatibilidade automática por cidade/perfil e relatórios de impacto.',
    ],
  },
];

/** Apresentação interativa dos 8 slides oficiais do pitch em /pitch. */
export function PitchDeck() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentSlide = PITCH_SLIDES[currentIndex];
  const progressPercent = Math.round(((currentIndex + 1) / PITCH_SLIDES.length) * 100);

  const goPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < PITCH_SLIDES.length - 1 ? prev + 1 : prev));
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'ArrowLeft') goPrevious();
      if (event.key === 'ArrowRight') goNext();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goPrevious, goNext]);

  return (
    <div className="space-y-6">
      {/* Cabeçalho e progresso */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="teal" className="mb-2.5">
            <Presentation className="h-3.5 w-3.5" aria-hidden="true" />
            Pitch para Patrocinador • 5 a 10 min
          </Badge>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#1F1A38] md:text-4xl">
            Projeto SocialPet — Adoção Pets
          </h1>
          <p className="mt-1.5 text-sm text-[#6E678A]">
            Use as setas do teclado (← / →) ou os botões abaixo para navegar pelos 8 slides.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-[#1F1A38]">
            Slide {currentSlide.number} de {PITCH_SLIDES.length}
          </span>
          <Badge variant="neutral">
            {currentSlide.speaker} • {currentSlide.duration}
          </Badge>
        </div>
      </div>

      {/* Barra de progresso */}
      <div
        className="h-2 w-full overflow-hidden rounded-full bg-[#F4F0EA]"
        role="progressbar"
        aria-valuenow={progressPercent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progresso da apresentação"
      >
        <div
          className="h-full rounded-full bg-[#FF6B4A] transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Slide ativo */}
      <Card className="border-[#E8E1D9] bg-white shadow-md">
        <CardContent className="p-6 md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="primary">{currentSlide.title}</Badge>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6E678A]">
              Condução: {currentSlide.speaker} ({currentSlide.duration})
            </span>
          </div>

          <h2 className="mt-4 font-display text-2xl font-semibold leading-snug text-[#1F1A38] md:text-3xl">
            {currentSlide.question}
          </h2>

          {currentSlide.highlight && (
            <div className="mt-5 rounded-2xl border border-[#15B8A6]/30 bg-[#E6FAF7] p-4 text-sm leading-relaxed text-[#1F1A38] md:text-base">
              {currentSlide.highlight}
            </div>
          )}

          <ul className="mt-6 space-y-3.5">
            {currentSlide.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-3 text-base leading-relaxed text-[#474066]"
              >
                <CheckCircle2
                  className="mt-1 h-5 w-5 shrink-0 text-[#15B8A6]"
                  aria-hidden="true"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          {currentSlide.demoLinks && (
            <div className="mt-6 rounded-2xl border border-[#E8E1D9] bg-[#FFF4E8] p-4">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#6E678A]">
                Atalhos da demonstração ao vivo
              </p>
              <div className="flex flex-wrap gap-2.5">
                {currentSlide.demoLinks.map((item) => (
                  <Button key={item.href} asChild size="sm" variant="outline">
                    <Link href={item.href} target="_blank" rel="noreferrer">
                      {item.label}
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </Button>
                ))}
              </div>
            </div>
          )}

          {currentSlide.sources && (
            <div className="mt-6 border-t border-[#E8E1D9] pt-4">
              <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6E678A]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#0F9183]" aria-hidden="true" />
                Fontes verificadas com link
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {currentSlide.sources.map((source) => (
                  <a
                    key={source.href}
                    href={source.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F9183] underline underline-offset-2 hover:text-[#1F1A38]"
                  >
                    {source.label}
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Controles de navegação */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button type="button" variant="outline" onClick={goPrevious} disabled={currentIndex === 0}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Slide anterior
        </Button>

        <div className="flex flex-wrap justify-center gap-1.5" aria-label="Selecionar slide">
          {PITCH_SLIDES.map((slide, index) => (
            <button
              key={slide.number}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`Ir para ${slide.title}`}
              aria-current={index === currentIndex ? 'step' : undefined}
              className={
                index === currentIndex
                  ? 'h-9 min-w-[36px] rounded-lg bg-[#FF6B4A] px-2.5 text-xs font-bold text-white'
                  : 'h-9 min-w-[36px] rounded-lg border border-[#E8E1D9] bg-white px-2.5 text-xs font-semibold text-[#474066] hover:border-[#1F1A38]'
              }
            >
              {slide.number}
            </button>
          ))}
        </div>

        <Button
          type="button"
          onClick={goNext}
          disabled={currentIndex === PITCH_SLIDES.length - 1}
        >
          Próximo slide
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
