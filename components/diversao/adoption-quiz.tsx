'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface QuizQuestion {
  id: number;
  statement: string;
  answer: boolean;
  explanation: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    statement: 'Na adoção responsável, é normal um site pedir "taxa de frete" adiantada por Pix.',
    answer: false,
    explanation:
      'MITO! A adoção no Adoção Pets é 100% gratuita. Desconfie imediatamente de qualquer cobrança ou pedido de frete antecipado.',
  },
  {
    id: 2,
    statement: 'Telar janelas e sacadas é um cuidado fundamental antes de adotar um gatinho.',
    answer: true,
    explanation:
      'VERDADE! Mesmo em andares baixos, as telas protegem contra quedas, fugas, brigas e acidentes nas ruas.',
  },
  {
    id: 3,
    statement: 'Cachorros e gatos adultos não se adaptam a um novo lar.',
    answer: false,
    explanation:
      'MITO! Animais adultos costumam ter personalidade já definida, são super carinhosos e se adaptam lindamente com paciência e amor.',
  },
  {
    id: 4,
    statement: 'Castração e vacinação em dia ajudam o animal a viver mais tempo e com mais saúde.',
    answer: true,
    explanation:
      'VERDADE! Além de evitar ninhadas indesejadas e abandonos, a castração previne diversas doenças graves.',
  },
  {
    id: 5,
    statement: 'Podemos capturar passarinhos livres da natureza para criar em casa.',
    answer: false,
    explanation:
      'MITO! Retirar aves silvestres da natureza é crime ambiental e faz muito mal ao animal. Sempre respeite a fauna livre e adote de forma responsável.',
  },
  {
    id: 6,
    statement: 'Quem não pode adotar agora ainda pode ajudar abrigos com lar temporário, voluntariado ou doações.',
    answer: true,
    explanation:
      'VERDADE! No Adoção Pets você vê exatamente o que cada abrigo precisa hoje e pode ajudar de várias formas.',
  },
];

interface AdoptionQuizProps {
  onInteract: () => void;
}

/** Quiz interativo "Verdade ou Mito?" de adoção segura e consciente. */
export function AdoptionQuiz({ onInteract }: AdoptionQuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const progressPercent = Math.round(
    ((currentIndex + (selectedAnswer !== null || finished ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100
  );

  function handleAnswer(choice: boolean) {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(choice);
    if (choice === currentQuestion.answer) {
      setScore((prev) => prev + 1);
    }
    onInteract();
  }

  function handleNext() {
    onInteract();
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
    } else {
      setFinished(true);
    }
  }

  function handleRestart() {
    onInteract();
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setFinished(false);
  }

  const isCorrect = selectedAnswer !== null && selectedAnswer === currentQuestion.answer;

  return (
    <section aria-labelledby="quiz-heading" className="space-y-5">
      <div>
        <Badge variant="warning">Desafio rápido</Badge>
        <h2
          id="quiz-heading"
          className="mt-2 font-display text-2xl font-bold text-[#1F1A38] sm:text-3xl"
        >
          Quiz: Verdade ou Mito sobre Adoção Consciente?
        </h2>
        <p className="mt-1 text-sm text-[#6E678A]">
          Teste seus conhecimentos sobre cuidados com cães, gatos e passarinhos em 6 perguntas.
        </p>
      </div>

      <Card>
        <CardContent className="p-5 sm:p-8">
          {/* Barra de progresso */}
          <div className="mb-5 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#6E678A]">
              <span>
                {finished
                  ? 'Quiz concluído!'
                  : `Pergunta ${currentIndex + 1} de ${QUIZ_QUESTIONS.length}`}
              </span>
              <span>Pontuação: {score}</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F4F0EA]">
              <div
                className="h-full rounded-full bg-[#15B8A6] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {finished ? (
            <div className="flex flex-col items-center gap-4 py-4 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-[#FFF4E8] text-[#FF6B4A]">
                <Award className="h-9 w-9" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display text-2xl font-bold text-[#1F1A38]">
                  Você acertou {score} de {QUIZ_QUESTIONS.length}!
                </h3>
                <p className="max-w-md text-sm text-[#474066]">
                  {score >= 5
                    ? 'Incrível! Você é um verdadeiro Guardião da Adoção Consciente!'
                    : score >= 3
                      ? 'Muito bem! Você já conhece os cuidados essenciais e está cada vez mais preparado.'
                      : 'Valeu por jogar! Agora você já sabe dicas valiosas para proteger cães, gatos e aves.'}
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                <Button type="button" variant="outline" onClick={handleRestart}>
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Jogar novamente
                </Button>
                <Button asChild>
                  <Link href="/animais">Conhecer animais para adoção</Link>
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <p className="font-display text-xl leading-snug font-semibold text-[#1F1A38] sm:text-2xl">
                &ldquo;{currentQuestion.statement}&rdquo;
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Button
                  type="button"
                  size="lg"
                  variant={selectedAnswer === true ? 'secondary' : 'outline'}
                  disabled={selectedAnswer !== null}
                  onClick={() => handleAnswer(true)}
                  className="w-full"
                >
                  Verdade
                </Button>
                <Button
                  type="button"
                  size="lg"
                  variant={selectedAnswer === false ? 'default' : 'outline'}
                  disabled={selectedAnswer !== null}
                  onClick={() => handleAnswer(false)}
                  className="w-full"
                >
                  Mito
                </Button>
              </div>

              {selectedAnswer !== null && (
                <div
                  role="status"
                  className={`flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between ${
                    isCorrect
                      ? 'border-[#15B8A6]/40 bg-[#E6FAF7] text-[#0B7468]'
                      : 'border-[#FF6B4A]/40 bg-[#FFF0EC] text-[#B93518]'
                  }`}
                >
                  <div className="flex items-start gap-2.5 text-sm">
                    {isCorrect ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                    ) : (
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                    )}
                    <div>
                      <p className="font-bold">
                        {isCorrect ? 'Acertou em cheio!' : 'Quase lá — olha só:'}
                      </p>
                      <p className="mt-0.5 leading-relaxed text-[#1F1A38]">
                        {currentQuestion.explanation}
                      </p>
                    </div>
                  </div>

                  <Button type="button" size="sm" onClick={handleNext} className="shrink-0">
                    {currentIndex + 1 < QUIZ_QUESTIONS.length ? 'Próxima pergunta' : 'Ver resultado'}
                  </Button>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
