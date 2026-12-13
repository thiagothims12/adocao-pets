# Projeto SocialPet — Instruções do Projeto

Este repositório contém o projeto **Rede Social de Adoção de Animais** (dupla: **Elisama e Thiago**, prazo: **11/12/2026 a 18/12/2026**).
O briefing completo e detalhado está em [Exercicio rede social de adocao de animais.md](./Exercicio%20rede%20social%20de%20adocao%20de%20animais.md).

## Objetivo
Construir e defender duas entregas de mesmo peso:
1. **Site publicado** (ferramentas 100% gratuitas): mini rede social que conecta **abrigos** (o que têm e o que precisam) a **pessoas** (o que buscam e o que oferecem).
2. **Apresentação para patrocinador/investidor**: plano de negócio de uma página (`docs/PLANO-DE-NEGOCIO.md`), pitch de 5–10 minutos com demonstração ao vivo e vídeos individuais com avatar de IA (HeyGen).

## Regras do Jogo (Obrigatórias)
1. **Nada pago:** nenhuma ferramenta que exija cartão de crédito ou plano pago.
2. **Nenhum código sem ticket** e **nenhuma tela sem mockup aprovado antes**.
3. **Plano antes do código:** sempre apresentar o plano de implementação ao usuário, aguardar leitura/correção/aprovação e só então executar.
4. **Fluxo Git protegido:** nunca enviar direto para `main`; trabalhar em branch por ticket e integrar via Pull Request revisado pelo outro membro da dupla.
5. **Continuidade de sessão:** toda sessão começa lendo `docs/Project Memory.md`, a última nota de `docs/Diario/` e os tickets em andamento; termina atualizando `docs/Project Memory.md`, `docs/Component Status.md` (quando aplicável) e criando uma nota em `docs/Diario/AAAA-MM-DD - Resumo.md`.
6. **Bloqueios:** se travar por mais de 30 minutos, registrar a dúvida no ticket e pedir ajuda.
7. **Sem invenção de dados:** todo número do pitch ou plano de negócios precisa de fonte com link; se não houver dado, declarar explicitamente que não foi encontrado.

## Stack e Ferramentas Gratuitas
- **Frontend/App:** Next.js, TypeScript, Tailwind CSS, shadcn/ui
- **Banco, Auth e Storage:** Supabase (plano gratuito; RLS obrigatório em todas as tabelas; imagens de até 2 MB)
- **Hospedagem:** Vercel Hobby (prévia automática por PR; apenas uso não comercial)
- **Mockups & Design:** Stitch (`docs/mockups/` e `docs/DESIGN.md`)
- **Testes:** Playwright (`tests/`) + GitHub Actions
- **Gestão:** GitHub Issues + GitHub Projects (Kanban)

## Regras Detalhadas e Estado Atual
- Regras modulares do agente em `.agents/rules/`:
  - `00-projeto.md` (stack, idiomas, estrutura e plano antes do código)
  - `10-telas.md` (mobile-first, `DESIGN.md`, acessibilidade e reaproveitamento)
  - `20-dados.md` (RLS, validação no servidor, limite de upload, sem segredos no código)
  - `30-git.md` (branches, commits semânticos, PRs)
  - `40-documentacao.md` (atualização de `Component Status.md`, `Knowledge Base.md`, `Project Memory.md` e `Diario/`)
- Estado atual do projeto: consultar `docs/Project Memory.md`.
