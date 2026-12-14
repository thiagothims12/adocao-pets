# Project Memory — Projeto SocialPet

**Última atualização:** 2026-12-14
**Status atual:** Colaboração ativa em dupla no GitHub (`thiagothims12` + `elisamalves21-bot`) com `main` protegida, Vercel Hobby publicada em `https://adocao-pets-olive.vercel.app/` (prévia por PR ativa), banco Supabase com schema + RLS + seed aplicados (`#14` e `#15`), plano de negócio e slides do pitch consolidados (`#26` e `/pitch` `#27`), e parte pública/conexões avançada.

## Onde paramos
- **Colaboração e infra concluídas e mescladas na `main`:**
  - Elisama (`elisamalves21-bot`) adicionada como colaboradora, aprovando e integrando os PRs `#1`, `#2`, `#30` (mockups), `#31` (`#12` esqueleto Next.js), `#33` (`#13` Vercel), `#36` (`#18` `/pessoas/[id]`), `#38` (`#21` `/conexoes` envio 18+ e RLS), `#39` (`#26` `PLANO-DE-NEGOCIO.md`) e `#40` (`#27` `PITCH.md` e `/pitch`).
  - Banco Supabase e seed de 5 abrigos + 20 animais criados pela Elisama e mesclados nos PRs `#32` (`#14`) e `#37` (`#15`).
- **Pull Requests abertos aguardando revisão e merge:**
  - **PR #42 (Elisama — `#16`):** tela `/entrar` (cadastro, login e tipo de conta) — Vercel `SUCCESS`.
  - **PR #34 (Thiago — `#24`):** páginas `/` e `/sobre` — Vercel `SUCCESS`.
  - **PR #35 (Thiago — `#20`):** catálogo `/animais` e ficha `/animais/[id]` — Vercel `SUCCESS`.
  - **PR #41 (Thiago — `Ref #25`):** setup `@playwright/test`, `.github/workflows/playwright.yml` e testes base (desktop + mobile) — `Lint, Build e Playwright` e Vercel `SUCCESS`.

## Próximos passos
1. **Thiago:** revisar/aprovar o **PR #42** (`#16` `/entrar`) da Elisama; configurar `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` da Elisama no `.env.local`, na Vercel e nas variáveis do repositório para o GitHub Actions.
2. **Elisama:** revisar/aprovar os PRs **#34** (`#24`), **#35** (`#20`) e **#41** (`#25` base), e avançar nas telas restantes do Lado B: **#17** (`/abrigos` e `/abrigos/[id]`), **#19** (`/painel`), **#22** (aceite/recusa em `/conexoes`) e **#23** (esqueleto de sugestões).
3. **Dupla (conjunta):**
   - Completar os cenários E2E autenticados dos Fluxos 1, 2, 3 e 4 na **Issue `#25`** após merge de `/entrar`, `/abrigos` e `/painel`.
   - Registrar 2–3 entrevistas reais em `docs/PESQUISA.md` (`#3`), revisar no celular (`#28`), fechar vídeos de avatar de IA (`#29`) e realizar os 2 ensaios cronometrados do pitch (`#27`).
