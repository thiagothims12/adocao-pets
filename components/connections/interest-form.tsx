'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { AlertCircle, CheckCircle2, HeartHandshake, Lock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  INTEREST_TYPE_OPTIONS,
  type ConnectionInterestType,
  type ConnectionTargetPreview,
} from '@/lib/supabase/connections';

interface InterestFormProps {
  target: ConnectionTargetPreview;
  authenticated: boolean;
  configured: boolean;
  getAuthHeaders: () => Record<string, string>;
  onSuccess: () => void;
}

/**
 * Formulário de envio de interesse com confirmação obrigatória de maioridade (18+).
 */
export function InterestForm({
  target,
  authenticated,
  configured,
  getAuthHeaders,
  onSuccess,
}: InterestFormProps) {
  const [interestType, setInterestType] = useState<ConnectionInterestType>(
    target.animalId ? 'adotar' : 'lar_temporario'
  );
  const [message, setMessage] = useState('');
  const [isAdultConfirmed, setIsAdultConfirmed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  if (!target.shelterId) {
    return null;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!isAdultConfirmed) {
      setErrorMessage('Você precisa confirmar que tem 18 anos ou mais antes de enviar.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/connections', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        body: JSON.stringify({
          shelterId: target.shelterId,
          animalId: target.animalId ?? undefined,
          interestType,
          message,
          isAdultConfirmed,
        }),
      });

      const data = (await response.json()) as { error?: string; message?: string };
      if (!response.ok) {
        setErrorMessage(data.error || 'Não foi possível enviar sua solicitação.');
        return;
      }

      setSuccessMessage(
        data.message ||
          'Interesse enviado! Seus dados de contato ficam ocultos até o abrigo aceitar.'
      );
      setMessage('');
      setIsAdultConfirmed(false);
      onSuccess();
    } catch {
      setErrorMessage('Erro de conexão ao enviar interesse. Tente novamente.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card className="mb-8 border-[#FF6B4A]/35 bg-[#FFFDF7]">
      <CardContent className="p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <Badge variant="primary">
              <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
              Demonstrar interesse
            </Badge>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#1F1A38]">
              {target.animalName
                ? `Tenho interesse em ${target.animalName}`
                : `Enviar interesse para ${target.shelterName ?? 'este abrigo'}`}
            </h2>
            <p className="mt-1 text-sm text-[#474066]">
              Abrigo responsável:{' '}
              <strong className="text-[#1F1A38]">
                {target.shelterName ?? 'Abrigo selecionado'}
              </strong>
              {target.shelterCity ? ` (${target.shelterCity})` : ''}
            </p>
          </div>
          {target.animalId && (
            <Button asChild variant="outline" size="sm">
              <Link href={`/animais/${target.animalId}`}>Voltar à ficha</Link>
            </Button>
          )}
        </div>

        {!configured ? (
          <div className="mt-4 rounded-xl border border-[#E8E1D9] bg-[#FFF4E8] p-4 text-sm text-[#474066]">
            O envio será ativado assim que as variáveis públicas do Supabase forem conectadas no
            ambiente.
          </div>
        ) : !authenticated ? (
          <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-xl border border-[#E8E1D9] bg-[#FFF4E8] p-4 sm:flex-row sm:items-center">
            <div className="text-sm text-[#474066]">
              <strong className="text-[#1F1A38]">Entre na sua conta para enviar interesse.</strong>{' '}
              Assim o abrigo visualiza seu perfil (o que busca e oferece) antes de liberar o contato.
            </div>
            <Button asChild size="sm" className="shrink-0">
              <Link href="/entrar">Entrar ou criar conta</Link>
            </Button>
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="connection-interest-type"
                className="block text-sm font-semibold text-[#1F1A38]"
              >
                Como você quer ajudar?
              </label>
              <select
                id="connection-interest-type"
                value={interestType}
                onChange={(event) =>
                  setInterestType(event.target.value as ConnectionInterestType)
                }
                className="min-h-[44px] w-full rounded-xl border border-[#E8E1D9] bg-white px-3.5 py-2 text-sm text-[#1F1A38] focus:border-[#FF6B4A] focus:outline-none focus:ring-2 focus:ring-[#FF6B4A]/30"
              >
                {INTEREST_TYPE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="connection-message"
                className="block text-sm font-semibold text-[#1F1A38]"
              >
                Mensagem curta para o abrigo (opcional)
              </label>
              <input
                id="connection-message"
                type="text"
                maxLength={500}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Ex.: Moro em apartamento telado e trabalho em home office."
                className="min-h-[44px] w-full rounded-xl border border-[#E8E1D9] bg-white px-3.5 py-2 text-sm text-[#1F1A38] placeholder:text-[#6E678A] focus:border-[#FF6B4A] focus:outline-none focus:ring-2 focus:ring-[#FF6B4A]/30"
              />
            </div>
          </div>

          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#E8E1D9] bg-[#FFF4E8]/60 p-3.5 text-sm text-[#1F1A38]">
            <input
              type="checkbox"
              checked={isAdultConfirmed}
              onChange={(event) => setIsAdultConfirmed(event.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-[#E8E1D9] accent-[#FF6B4A]"
            />
            <span>
              <strong>Confirmo que tenho 18 anos ou mais</strong> e entendo que meus dados de
              contato só serão liberados após o abrigo aceitar a conexão.
            </span>
          </label>

          {errorMessage && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-[#DC2626]/30 bg-[#FEF2F2] p-3 text-sm text-[#B91C1C]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          )}

          {successMessage && (
            <div
              role="status"
              className="flex items-start gap-2 rounded-xl border border-[#15B8A6]/40 bg-[#E6FAF7] p-3 text-sm text-[#0B7468]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{successMessage}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="inline-flex items-center gap-1.5 text-xs text-[#6E678A]">
              <Lock className="h-3.5 w-3.5 text-[#0F9183]" aria-hidden="true" />
              Registro protegido por RLS: terceiros nunca veem suas solicitações.
            </p>
            <Button type="submit" disabled={submitting || !configured || !authenticated}>
              {submitting ? 'Enviando...' : 'Tenho interesse'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
