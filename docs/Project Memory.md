# Project Memory — Projeto SocialPet

**Última atualização:** 2026-12-14 (fim do dia — Lado A e Lado B completos!)
**Prazo final combinado:** Quarta-feira, **16/12/2026**
**Status atual:** Todo o código do MVP (Lado A + Lado B) está implementado e validado com `eslint`, TypeScript e `next build`, com deploy ativo na Vercel Hobby (`https://adocao-pets-olive.vercel.app/`) e banco Supabase populado (`#14` e `#15`).

## Onde paramos
- **Mesclados na `main`:**
  - Base documental, skills, mockups (`#1`, `#2`, `#30`), esqueleto Next.js (`#31`), deploy Vercel (`#33`), plano de negócio (`#39` / `#26`) e pitch interativo (`/pitch` `#40` / `#27`).
  - Banco Supabase com 7 tabelas, RLS e Storage 2 MB (`#32` / `#14`) + seed de 5 abrigos e 20 animais (`#37` / `#15`) executados no projeto de teste.
  - Todas as telas públicas do Lado A: `/` e `/sobre` (`#34` / `#24`), `/animais` e `/animais/[id]` (`#35` / `#20`), `/pessoas/[id]` (`#36` / `#18`) e envio 18+ em `/conexoes` (`#38` / `#21`).
  - Setup Playwright + GitHub Actions CI (`#41` / `#25` base).
  - Telas do Lado B já mescladas: `/entrar` (`#42` / `#16`) e `/abrigos` + `/abrigos/[id]` (`#44` / `#17`).
- **Branches da Elisama enviadas aguardando revisão/merge do Thiago:**
  - `feat/19-meu-painel-e-upload-fotos` (**Issue `#19`**): `/painel` com edição de perfil de abrigo e pessoa, contato protegido e upload de fotos ≤ 2 MB com `alt_text`.
  - `feat/22-23-aceite-recusa-e-sugestoes` (**Issues `#22` e `#23`**): `PATCH /api/connections` com RLS, botões Aceitar/Recusar liberando contato e esqueleto de "Sugestões para você".
  - `test/25-fluxos-lado-b` (**Ref `#25`**): testes E2E Playwright dos Fluxos 2 e 4 (`desktop` 1280px e `mobile` 390px).
  - `docs/session-end-elisama-2026-12-14`: roteiro de vídeo da Elisama (`docs/ROTEIRO-VIDEO-ELISAMA.md`, `#29`) e atualização de memória/status.

## Próximos passos (Terça 15/12 e Quarta 16/12)
1. **Troca de chaves públicas do Supabase (prioridade #1):** enviar `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` no privado para o Thiago configurar na Vercel e nas variáveis do GitHub Actions.
2. **Revisão final dos PRs abertos do Lado B (`#19`, `#22/#23`, `#25` e `docs/session-end-elisama-2026-12-14`)** pelo Thiago.
3. **Teste completo no celular na prévia da Vercel (`#28`):** validar cadastro de abrigo, publicação de animal com foto ≤ 2 MB, envio de interesse 18+ e aceite liberando contato.
4. **Entrevistas rápidas (`#3`):** registrar 2–3 aprendizados reais em `docs/PESQUISA.md`.
5. **Vídeos de avatar de IA (`#29`):** gravar e gerar os vídeos individuais (usando `docs/ROTEIRO-VIDEO-ELISAMA.md` e `docs/ROTEIRO-VIDEO-THIAGO.md`) e colocar os links no `README.md`.
6. **Ensaios do pitch (`#27`):** revisar `docs/PLANO-DE-NEGOCIO.md` e fazer 2 ensaios cronometrados em dupla antes da entrega de quarta (16/12).
