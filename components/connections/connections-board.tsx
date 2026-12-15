'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Inbox,
  Loader2,
  Lock,
  RefreshCw,
  Send,
  X,
} from 'lucide-react';
import { InterestForm } from '@/components/connections/interest-form';
import { SuggestionsSection } from '@/components/connections/suggestions-section';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { getSupabaseBrowserClient } from '@/lib/supabase/browser';
import type { ConnectionItem, ConnectionTargetPreview } from '@/lib/supabase/connections';

interface ConnectionsBoardProps {
  target: ConnectionTargetPreview;
}

type TabKey = 'sent' | 'received';

function getBrowserTokenHeaders(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (!key || !/^sb-.*-auth-token$/i.test(key)) continue;
      const raw = window.localStorage.getItem(key);
      if (!raw) continue;
      const parsed = JSON.parse(raw) as { access_token?: string };
      if (parsed?.access_token) {
        return { Authorization: `Bearer ${parsed.access_token}` };
      }
    }
  } catch {
    return {};
  }
  return {};
}

async function getFreshBrowserTokenHeaders(): Promise<Record<string, string>> {
  const supabase = getSupabaseBrowserClient();
  if (supabase) {
    try {
      const { data } = await supabase.auth.getSession();
      const token = data.session?.access_token;
      if (token) {
        return { Authorization: `Bearer ${token}` };
      }
    } catch {
      // Fallback abaixo para leitura direta do localStorage
    }
  }
  return getBrowserTokenHeaders();
}

function formatDatePtBr(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat('pt-BR').format(new Date(isoDate));
  } catch {
    return '';
  }
}

type DecisionType = 'aceita' | 'recusada';

interface ConnectionCardProps {
  item: ConnectionItem;
  busyDecision: DecisionType | null;
  onDecision: (connectionId: string, decision: DecisionType) => void;
}

function ConnectionCard({ item, busyDecision, onDecision }: ConnectionCardProps) {
  const isReceived = item.direction === 'received';
  const headline = isReceived
    ? item.animalName
      ? `${item.seekerName} demonstrou interesse em ${item.animalName}`
      : `${item.seekerName} demonstrou interesse em ajudar o abrigo`
    : item.animalName
      ? `Interesse em ${item.animalName} (${item.shelterName})`
      : `Interesse enviado para ${item.shelterName}`;

  const profileHref = isReceived ? `/pessoas/${item.seekerId}` : `/abrigos/${item.shelterId}`;
  const profileLabel = isReceived ? 'Ver perfil da pessoa' : 'Ver perfil do abrigo';
  const cityText = isReceived ? item.seekerCity : item.shelterCity;

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            {item.status === 'pendente' && <Badge variant="warning">Aguardando resposta</Badge>}
            {item.status === 'aceita' && <Badge variant="teal">Aceito — Contato liberado</Badge>}
            {item.status === 'recusada' && (
              <Badge className="bg-[#FEE2E2] text-[#B91C1C]">Recusado</Badge>
            )}

            <h3 className="mt-2 font-display text-xl font-semibold text-[#1F1A38]">{headline}</h3>
            <p className="mt-1 text-sm text-[#6E678A]">
              {cityText} • {item.isAdultConfirmed ? 'Confirmou ser maior de 18 anos' : '18+'} •
              Interesse: {item.interestLabel}
              {item.createdAt ? ` • ${formatDatePtBr(item.createdAt)}` : ''}
            </p>
            {item.message && (
              <p className="mt-2 text-sm text-[#474066]">&ldquo;{item.message}&rdquo;</p>
            )}
          </div>

          <Button asChild variant="outline" size="sm">
            <Link href={profileHref}>{profileLabel}</Link>
          </Button>
        </div>

        {item.status === 'pendente' && (
          <div className="mt-4 space-y-3">
            <div className="flex items-center gap-2 rounded-xl border border-[#E8E1D9] bg-[#F7F4EF] px-3.5 py-3 text-sm text-[#6E678A]">
              <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Contato oculto até o aceite do abrigo (protegido por RLS).</span>
            </div>

            {isReceived && (
              <div className="flex flex-wrap gap-2.5">
                <Button
                  type="button"
                  variant="secondary"
                  disabled={busyDecision !== null}
                  onClick={() => onDecision(item.id, 'aceita')}
                >
                  {busyDecision === 'aceita' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Aceitando...
                    </>
                  ) : (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Aceitar e liberar contato
                    </>
                  )}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  disabled={busyDecision !== null}
                  onClick={() => onDecision(item.id, 'recusada')}
                  className="border-[#DC2626]/40 text-[#DC2626] hover:border-[#DC2626] hover:bg-red-50 hover:text-[#B91C1C]"
                >
                  {busyDecision === 'recusada' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Recusando...
                    </>
                  ) : (
                    <>
                      <X className="h-4 w-4" aria-hidden="true" />
                      Recusar
                    </>
                  )}
                </Button>
              </div>
            )}
          </div>
        )}

        {item.status === 'aceita' && (
          <div className="mt-4 rounded-xl border border-[#99E2D8] bg-[#E6FAF7] p-4 text-sm text-[#1F1A38]">
            <p className="font-semibold">Contato liberado entre as partes:</p>
            {item.unlockedContact &&
            (item.unlockedContact.email || item.unlockedContact.whatsapp) ? (
              <p className="mt-1.5">
                {item.unlockedContact.email && (
                  <>
                    E-mail: <strong>{item.unlockedContact.email}</strong>
                  </>
                )}
                {item.unlockedContact.email && item.unlockedContact.whatsapp && ' • '}
                {item.unlockedContact.whatsapp && (
                  <>
                    WhatsApp: <strong>{item.unlockedContact.whatsapp}</strong>
                  </>
                )}
              </p>
            ) : (
              <p className="mt-1 text-[#474066]">
                Conexão aceita. A outra parte ainda não cadastrou telefone ou e-mail de contato.
              </p>
            )}
          </div>
        )}

        {item.status === 'recusada' && (
          <div className="mt-4 rounded-xl border border-[#E8E1D9] bg-[#F7F4EF] px-3.5 py-3 text-sm text-[#6E678A]">
            Conexão encerrada. Nenhum dado de contato foi compartilhado.
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/** Painel de conexões (envio de interesse 18+ e listagem protegida por RLS). */
export function ConnectionsBoard({ target }: ConnectionsBoardProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('sent');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [configured, setConfigured] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [connections, setConnections] = useState<ConnectionItem[]>([]);
  const [decidingMap, setDecidingMap] = useState<Record<string, DecisionType | null>>({});
  const [decisionError, setDecisionError] = useState<string | null>(null);
  const [decisionSuccess, setDecisionSuccess] = useState<string | null>(null);

  const fetchConnectionsPayload = useCallback(async () => {
    const authHeaders = await getFreshBrowserTokenHeaders();
    const response = await fetch('/api/connections', {
      headers: authHeaders,
      cache: 'no-store',
    });

    const data = (await response.json()) as {
      configured?: boolean;
      authenticated?: boolean;
      connections?: ConnectionItem[];
      error?: string;
    };

    if (!response.ok) {
      throw new Error(data.error || 'Não foi possível carregar suas conexões.');
    }

    return {
      configured: Boolean(data.configured),
      authenticated: Boolean(data.authenticated),
      connections: Array.isArray(data.connections) ? data.connections : [],
    };
  }, []);

  const loadConnections = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchConnectionsPayload();
      setConfigured(result.configured);
      setAuthenticated(result.authenticated);
      setConnections(result.connections);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Erro de rede ao buscar suas conexões.'
      );
    } finally {
      setLoading(false);
    }
  }, [fetchConnectionsPayload]);

  useEffect(() => {
    let active = true;

    fetchConnectionsPayload()
      .then((result) => {
        if (!active) return;
        setConfigured(result.configured);
        setAuthenticated(result.authenticated);
        setConnections(result.connections);
        if (result.authenticated) {
          const hasReceived = result.connections.some((item) => item.direction === 'received');
          const hasSent = result.connections.some((item) => item.direction === 'sent');
          if (hasReceived && !hasSent) {
            setActiveTab('received');
          }
        }
        setError(null);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(
          err instanceof Error ? err.message : 'Erro de rede ao buscar suas conexões.'
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [fetchConnectionsPayload]);

  async function handleDecision(connectionId: string, decision: DecisionType) {
    setDecisionError(null);
    setDecisionSuccess(null);
    setDecidingMap((prev) => ({ ...prev, [connectionId]: decision }));

    try {
      const authHeaders = await getFreshBrowserTokenHeaders();
      const response = await fetch('/api/connections', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders,
        },
        body: JSON.stringify({ connectionId, decision }),
      });

      const data = (await response.json()) as {
        unlockedContact?: { email: string; whatsapp: string } | null;
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setDecisionError(data.error || 'Não foi possível responder esta solicitação agora.');
        return;
      }

      setConnections((prev) =>
        prev.map((item) =>
          item.id === connectionId
            ? {
                ...item,
                status: decision,
                unlockedContact: decision === 'aceita' ? (data.unlockedContact ?? null) : null,
              }
            : item
        )
      );
      setDecisionSuccess(
        data.message ||
          (decision === 'aceita'
            ? 'Solicitação aceita! Contato liberado entre as partes.'
            : 'Solicitação recusada com segurança.')
      );
    } catch {
      setDecisionError('Erro de conexão ao responder o pedido. Tente novamente.');
    } finally {
      setDecidingMap((prev) => ({ ...prev, [connectionId]: null }));
    }
  }

  const sentItems = connections.filter((item) => item.direction === 'sent');
  const receivedItems = connections.filter((item) => item.direction === 'received');
  const visibleItems = activeTab === 'sent' ? sentItems : receivedItems;

  return (
    <div>
      <InterestForm
        target={target}
        authenticated={authenticated}
        configured={configured}
        getAuthHeaders={getBrowserTokenHeaders}
        onSuccess={() => {
          setActiveTab('sent');
          void loadConnections();
        }}
      />

      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#1F1A38] md:text-4xl">
            Conexões
          </h1>
          <p className="mt-1.5 text-base text-[#474066]">
            Os dados de contato só são liberados após o abrigo aceitar o pedido.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filtro de conexões"
          className="inline-flex rounded-xl border border-[#E8E1D9] bg-[#F4F0EA] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'sent'}
            onClick={() => setActiveTab('sent')}
            className={
              activeTab === 'sent'
                ? 'inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-white px-3.5 text-sm font-semibold text-[#1F1A38] shadow-sm'
                : 'inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 text-sm font-semibold text-[#6E678A] hover:text-[#1F1A38]'
            }
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            Interesses enviados ({sentItems.length})
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'received'}
            onClick={() => setActiveTab('received')}
            className={
              activeTab === 'received'
                ? 'inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-white px-3.5 text-sm font-semibold text-[#1F1A38] shadow-sm'
                : 'inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 text-sm font-semibold text-[#6E678A] hover:text-[#1F1A38]'
            }
          >
            <Inbox className="h-3.5 w-3.5" aria-hidden="true" />
            Interesses recebidos ({receivedItems.length})
          </button>
        </div>
      </div>

      {decisionError && (
        <div
          role="alert"
          className="mb-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-[#DC2626]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{decisionError}</span>
        </div>
      )}

      {decisionSuccess && (
        <div
          role="status"
          className="mb-4 flex items-start gap-2.5 rounded-xl border border-[#15B8A6]/40 bg-[#E6FAF7] p-4 text-sm text-[#0B7468]"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{decisionSuccess}</span>
        </div>
      )}

      {/* Estado carregando */}
      {loading ? (
        <div className="space-y-4" aria-busy="true" aria-label="Carregando conexões">
          {[0, 1].map((skeleton) => (
            <Card key={skeleton}>
              <CardContent className="space-y-3 p-6">
                <div className="h-6 w-36 animate-pulse rounded-full bg-[#F4F0EA]" />
                <div className="h-6 w-2/3 animate-pulse rounded bg-[#F4F0EA]" />
                <div className="h-10 w-full animate-pulse rounded-xl bg-[#F4F0EA]" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : error ? (
        /* Estado erro */
        <div
          role="alert"
          className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#DC2626]/30 bg-[#FEF2F2] p-6 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#DC2626]" aria-hidden="true" />
            <div>
              <p className="font-semibold text-[#1F1A38]">Erro ao carregar conexões</p>
              <p className="mt-1 text-sm text-[#474066]">{error}</p>
            </div>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={() => void loadConnections()}>
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Tentar novamente
          </Button>
        </div>
      ) : !configured || !authenticated ? (
        /* Não autenticado ou banco ainda não conectado */
        <Card className="border-dashed bg-[#FFF4E8]">
          <CardContent className="flex flex-col items-center p-8 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#0F9183] shadow-sm">
              <Lock className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-display text-xl font-semibold text-[#1F1A38]">
              Entre para acompanhar suas conexões com privacidade
            </h2>
            <p className="mt-2 max-w-md text-sm text-[#474066]">
              Por segurança (RLS), apenas a pessoa interessada e o abrigo envolvido conseguem ver
              cada solicitação. Terceiros nunca têm acesso às conexões de outros usuários.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Button asChild>
                <Link href="/entrar">Entrar ou criar conta</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/animais">Explorar animais</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : visibleItems.length === 0 ? (
        /* Estado vazio */
        <Card className="border-dashed bg-[#FFF4E8]">
          <CardContent className="flex flex-col items-center p-8 text-center">
            <h2 className="font-display text-xl font-semibold text-[#1F1A38]">
              {activeTab === 'sent'
                ? 'Você ainda não enviou nenhum interesse'
                : 'Nenhum interesse recebido ainda'}
            </h2>
            <p className="mt-2 max-w-md text-sm text-[#474066]">
              {activeTab === 'sent'
                ? 'Explore os animais disponíveis ou abrigos parceiros e clique em "Tenho interesse" para iniciar uma conexão.'
                : 'Quando alguém demonstrar interesse em um animal ou no seu abrigo, a solicitação aparecerá aqui.'}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Button asChild>
                <Link href="/animais">Ver animais</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/abrigos">Ver abrigos</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {visibleItems.map((item) => (
            <ConnectionCard
              key={item.id}
              item={item}
              busyDecision={decidingMap[item.id] ?? null}
              onDecision={(id, decision) => void handleDecision(id, decision)}
            />
          ))}
        </div>
      )}

      <SuggestionsSection />
    </div>
  );
}
