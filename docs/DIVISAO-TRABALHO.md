# Divisão de Trabalho — Thiago e Elisama

**Modelo adotado:** Por página/fluxo + responsabilidade equilibrada em infraestrutura, banco e negócio (para evitar conflitos no Git).
**Período:** 11/12/2026 a 18/12/2026.

---

## Thiago — Lado A (Produto, Fluxo Público/Pessoa & Negócio)

### Preparação, Pesquisa e Negócio
- Criar repositório público no GitHub, configurar proteção da `main` e criar quadro Kanban (GitHub Projects).
- Visitar 3 concorrentes em `docs/PESQUISA.md` e consolidar a tabela comparativa.
- Estruturar projeto inicial Next.js + Tailwind + shadcn/ui + rotas vazias e conectar à Vercel (prévia por PR).
- Liderar o rascunho do plano de negócio (`docs/PLANO-DE-NEGOCIO.md`) e a estrutura dos slides do pitch.

### Mockups, Telas e Fluxos (`app/(publico)/` e `/pessoas`)
- Mockups no Stitch: Início (`/`), Lista de animais (`/animais`), Ficha do animal (`/animais/[id]`), Perfil da pessoa (`/pessoas/[id]`).
- Implementar Página Inicial (`/`) e Sobre (`/sobre`).
- Implementar Lista (`/animais`) e Ficha do Animal (`/animais/[id]`).
- Implementar Perfil da Pessoa (`/pessoas/[id]`) — o que busca e o que oferece.
- Implementar botão **"Tenho interesse"** e envio de conexões em `/conexoes`.
- Escrever testes Playwright dos fluxos de visitante e interesse (Fluxos 1 e 3).
- Revisar Pull Requests da Elisama na prévia da Vercel (celular e desktop).

### Individual (HeyGen)
- Criar conta gratuita, gravar vídeo de referência, clonar própria voz, gerar teste curto (Seg 14) e vídeo final de 1–2 min (Qui 17).

---

## Elisama — Lado B (Abrigos, Dados/Supabase & Testes)

### Preparação, Banco de Dados e Qualidade
- Visitar 3 concorrentes em `docs/PESQUISA.md` e ajudar nas entrevistas com adotantes/abrigos.
- Criar projeto gratuito no Supabase, criar tabelas (`profiles`, `shelters`, `seekers`, `animals`, `animal_photos`, `connections`) e políticas RLS (`docs/DATA-MODEL.md`).
- Popular dados de exemplo (5 abrigos e 20 animais via Dog CEO / The Cat API).
- Configurar Playwright + workflow de testes automáticos no GitHub Actions (`.github/workflows/`).

### Mockups, Telas e Fluxos (`app/(conta)/` e `/abrigos`)
- Mockups no Stitch: Cadastro/Login (`/entrar`), Lista de abrigos (`/abrigos`), Perfil do abrigo (`/abrigos/[id]`), Painel (`/painel`), Conexões (`/conexoes`).
- Implementar Cadastro e Login (`/entrar`) com escolha do tipo de conta (`abrigo` ou `pessoa`).
- Implementar Lista de Abrigos (`/abrigos`, filtro por cidade) e Perfil do Abrigo (`/abrigos/[id]`) com o que precisa.
- Implementar Meu Painel (`/painel`) — editar perfil e cadastrar animal com upload de fotos (até 2 MB).
- Implementar **Aceite/Recusa pelo abrigo** e liberação de contato em `/conexoes` + esqueleto de sugestões.
- Escrever testes Playwright de cadastro de abrigo e aceite/liberação de contato (Fluxos 2 e 4).
- Revisar Pull Requests do Thiago na prévia da Vercel (celular e desktop).

### Individual (HeyGen)
- Criar conta gratuita, gravar vídeo de referência, clonar própria voz, gerar teste curto (Seg 14) e vídeo final de 1–2 min (Qui 17).

---

## Em Dupla (Conjunto)
- Definir a frase do diferencial (`docs/DIFERENCIAL.md`) e revisar as regras de negócio (`docs/Knowledge Base.md`).
- Definir paleta, tipografia e componentes compartilhados em `docs/DESIGN.md` (alterações em layout global, `DESIGN.md`, tabelas e `components/ui` só entram em ticket próprio combinado antes).
- Ensaiar o pitch de 5–10 minutos com demonstração ao vivo para Sexta, 18/12.
