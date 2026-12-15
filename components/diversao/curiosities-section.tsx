'use client';

import { useMemo, useState } from 'react';
import { Bird, Cat, Dog, Shuffle, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

type CuriosityCategory = 'todos' | 'gato' | 'cachorro' | 'passarinho';

interface CuriosityItem {
  id: string;
  category: Exclude<CuriosityCategory, 'todos'>;
  title: string;
  text: string;
  careTip: string;
}

const CURIOSITIES: CuriosityItem[] = [
  {
    id: 'cat-1',
    category: 'gato',
    title: 'O ronronar também acalma quem está por perto',
    text: 'Gatos ronronam em uma frequência entre 25 Hz e 150 Hz. Além de demonstrar bem-estar e carinho, esse som ajuda o próprio gatinho a relaxar e reduz o estresse dos tutores.',
    careTip: 'Dica: janelas e sacadas sempre teladas garantem sonecas felizes e seguras.',
  },
  {
    id: 'cat-2',
    category: 'gato',
    title: 'Gatos preferem água fresca e em movimento',
    text: 'Por instinto, muitos felinos bebem mais água quando ela está fresquinha, longe da caixa de areia e em fontes ou potes largos que não encostam nos bigodes.',
    careTip: 'Dica: espalhe 2 ou 3 potes de água pela casa para proteger os rins do seu gato.',
  },
  {
    id: 'cat-3',
    category: 'gato',
    title: 'Cada narizinho de gato é único',
    text: 'Assim como a impressão digital humana, o desenho da textura no nariz de cada gatinho nunca se repete em nenhum outro animal no mundo.',
    careTip: 'Dica: a castração aumenta a expectativa de vida e evita fugas perigosas.',
  },
  {
    id: 'cat-4',
    category: 'gato',
    title: 'Piscar devagar é um "eu te amo" felino',
    text: 'Quando um gato olha para você e fecha os olhos bem devagarinho, é um sinal de confiança total. Se você piscar devagar de volta, ele entende o carinho!',
    careTip: 'Dica: gatos adotados adultos também criam laços profundos rapidamente.',
  },
  {
    id: 'dog-1',
    category: 'cachorro',
    title: 'O olfato canino é um verdadeiro superpoder',
    text: 'Cães possuem centenas de milhões de receptores olfativos. Por isso, deixar o cachorro cheirar o caminho durante o passeio cansa a mente de forma saudável e traz alegria.',
    careTip: 'Dica: passeios diários com coleira e plaquinha de identificação são essenciais.',
  },
  {
    id: 'dog-2',
    category: 'cachorro',
    title: 'Cães entendem o tom de voz e expressões',
    text: 'Estudos mostram que os cachorros reconhecem emoções no rosto humano e respondem melhor a reforço positivo, elogios e carinho do que a broncas.',
    careTip: 'Dica: paciência na primeira semana ajuda o cão recém-adotado a se sentir em casa.',
  },
  {
    id: 'dog-3',
    category: 'cachorro',
    title: 'Cães sem raça definida (SRD) são super resistentes',
    text: 'Os famosos vira-latas caramelo e seus amigos têm grande diversidade genética, costumam ser muito adaptáveis, companheiros e cheios de gratidão.',
    careTip: 'Dica: mantenha vacinas e vermífugos em dia em toda adoção responsável.',
  },
  {
    id: 'dog-4',
    category: 'cachorro',
    title: 'Abanar o rabo tem vários significados',
    text: 'Um rabinho solto balançando em círculos indica alegria pura! Observar o corpo inteiro do cão ajuda a respeitar o espaço e o conforto dele.',
    careTip: 'Dica: brincar de bolinha fortalece o vínculo e combate a ansiedade.',
  },
  {
    id: 'bird-1',
    category: 'passarinho',
    title: 'Aves domésticas são muito sociáveis e inteligentes',
    text: 'Calopsitas e periquitos-australianos aprendem assobios, reconhecem a voz da família e adoram interagir em ambientes seguros e tranquilos.',
    careTip: 'Dica: aves silvestres brasileiras nunca devem ser retiradas da natureza — prefira adoção legalizada.',
  },
  {
    id: 'bird-2',
    category: 'passarinho',
    title: 'Enriquecimento ambiental faz toda diferença para aves',
    text: 'Poleiros naturais de espessuras diferentes, brinquedinhos de madeira segura e banhos leves ajudam passarinhos a exercitar as patinhas e evitar tédio.',
    careTip: 'Dica: mantenha longe de correntes de vento forte e de fumaça de cozinha.',
  },
  {
    id: 'bird-3',
    category: 'passarinho',
    title: 'A alimentação vai muito além de sementes',
    text: 'Uma dieta equilibrada para aves de estimação combina ração extrusada de qualidade, verduras frescas higienizadas e água limpa trocada todos os dias.',
    careTip: 'Dica: nunca ofereça abacate, chocolate ou café para aves (são tóxicos).',
  },
  {
    id: 'bird-4',
    category: 'passarinho',
    title: 'Passarinhos cantam mais quando se sentem seguros',
    text: 'O canto suave pela manhã é um ótimo sinal de bem-estar. Rotina de sono tranquila, com cerca de 10 a 12 horas no escuro calmo, preserva a saúde da ave.',
    careTip: 'Dica: consulte sempre um veterinário especializado em animais silvestres e exóticos.',
  },
];

const CATEGORY_LABELS: Record<CuriosityCategory, string> = {
  todos: 'Todos',
  gato: 'Gatos',
  cachorro: 'Cães',
  passarinho: 'Passarinhos',
};

interface CuriositiesSectionProps {
  onInteract: () => void;
}

/** Seção de curiosidades filtráveis sobre gatos, cães e passarinhos. */
export function CuriositiesSection({ onInteract }: CuriositiesSectionProps) {
  const [category, setCategory] = useState<CuriosityCategory>('todos');
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  const visibleItems = useMemo(() => {
    if (category === 'todos') return CURIOSITIES;
    return CURIOSITIES.filter((item) => item.category === category);
  }, [category]);

  function handleSelectCategory(next: CuriosityCategory) {
    setCategory(next);
    setHighlightedId(null);
    onInteract();
  }

  function handleRandomCuriosity() {
    const pool = visibleItems.length > 0 ? visibleItems : CURIOSITIES;
    const randomItem = pool[Math.floor(Math.random() * pool.length)];
    setHighlightedId(randomItem.id);
    onInteract();
  }

  return (
    <section aria-labelledby="curiosities-heading" className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge variant="teal">Aprenda brincando</Badge>
          <h2
            id="curiosities-heading"
            className="mt-2 font-display text-2xl font-bold text-[#1F1A38] sm:text-3xl"
          >
            Curiosidades legais sobre animais
          </h2>
          <p className="mt-1 text-sm text-[#6E678A]">
            Descubra fatos incríveis sobre gatos, cachorros e passarinhos com dicas de cuidado
            responsável.
          </p>
        </div>

        <Button type="button" variant="secondary" onClick={handleRandomCuriosity}>
          <Shuffle className="h-4 w-4" aria-hidden="true" />
          Sortear curiosidade
        </Button>
      </div>

      {/* Filtros por espécie */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar curiosidades por animal">
        {(['todos', 'gato', 'cachorro', 'passarinho'] as const).map((key) => {
          const active = category === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectCategory(key)}
              className={`inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition-colors ${
                active
                  ? 'border-[#FF6B4A] bg-[#FF6B4A] text-white'
                  : 'border-[#E8E1D9] bg-white text-[#474066] hover:border-[#FF6B4A]'
              }`}
            >
              {key === 'gato' && <Cat className="h-4 w-4" aria-hidden="true" />}
              {key === 'cachorro' && <Dog className="h-4 w-4" aria-hidden="true" />}
              {key === 'passarinho' && <Bird className="h-4 w-4" aria-hidden="true" />}
              {key === 'todos' && <Sparkles className="h-4 w-4" aria-hidden="true" />}
              {CATEGORY_LABELS[key]}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item) => {
          const isHighlighted = highlightedId === item.id;
          return (
            <Card
              key={item.id}
              onClick={onInteract}
              className={`cursor-pointer transition-all hover:shadow-md ${
                isHighlighted ? 'border-2 border-[#FF6B4A] bg-[#FFF4E8] shadow-md' : ''
              }`}
            >
              <CardContent className="flex h-full flex-col justify-between gap-3 p-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge
                      variant={
                        item.category === 'gato'
                          ? 'primary'
                          : item.category === 'cachorro'
                            ? 'teal'
                            : 'warning'
                      }
                    >
                      {CATEGORY_LABELS[item.category]}
                    </Badge>
                    {isHighlighted && (
                      <span className="text-xs font-bold text-[#FF6B4A]">★ Sorteada!</span>
                    )}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#1F1A38]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#474066]">{item.text}</p>
                </div>

                <p className="rounded-xl bg-[#FFFDF7] px-3 py-2 text-xs font-medium text-[#0B7468]">
                  {item.careTip}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
