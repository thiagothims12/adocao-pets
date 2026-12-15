# Component Status — Telas do MVP

> Regra: nenhuma tela é marcada como **Pronta** sem mockup aprovado, teste no celular e computador, validação na prévia da Vercel e Pull Request aprovado.

| Tela / Rota | Responsável | Mockup (`docs/mockups/`) | Status | Prévia / Observações |
| --- | --- | --- | --- | --- |
| Início (`/`) | Thiago & Elisama | Aprovado (`01-inicio-*`) | Pronta (`#24`) | Hero, 3 passos e destaque real (PR #34), motion 3D de abertura (PR #57) e pop-up Me adote! (PR #60 — validar visual mobile em produção) |
| Cadastro e Login (`/entrar`) | Elisama | Aprovado (`05-entrar-*`) | Pronta (`#16`) | Abas Entrar/Criar conta, tipo Pessoa/Abrigo e Supabase Auth mesclados no PR #42 |
| Lista de Abrigos (`/abrigos`) | Elisama | Aprovado (`06-abrigos-*`) | Pronta (`#17`) | Filtro por cidade e necessidade (somente bairro/cidade) mesclado no PR #44 |
| Perfil do Abrigo (`/abrigos/[id]`) | Elisama | Aprovado (`07-abrigo-perfil-*`) | Pronta (`#17`) | Necessidades atuais, privacidade de endereço e animais do abrigo mesclados no PR #44 |
| Lista de Animais (`/animais`) | Thiago | Aprovado (`02-animais-*`) | Pronta (`#20`) | Filtros por cidade/espécie/porte e estados vazio/erro mesclados no PR #35 |
| Ficha do Animal (`/animais/[id]`) | Thiago | Aprovado (`03-animal-ficha-*`) | Pronta (`#20`) | Galeria, tags, abrigo e CTA Tenho interesse mesclados no PR #35 |
| Perfil da Pessoa (`/pessoas/[id]`) | Thiago | Aprovado (`04-pessoa-perfil-*`) | Pronta (`#18`) | Testada no celular/desktop, Vercel verde e PR #36 mesclado |
| Meu Painel (`/painel`) | Elisama | Aprovado (`08-painel-*`) | Pronta (`#19`) | Edição de perfil, contato protegido e upload de fotos ≤ 2 MB com `alt_text` mesclados no PR #45 e validados |
| Conexões (`/conexoes`) | Thiago & Elisama | Aprovado (`09-conexoes-*`) | Pronta (`#21`, `#22`) | Envio 18+ (PR #38), aceite/recusa com RLS (PR #48), Playwright (PR #49) e refresh de sessão/trava abrigo (PR #52) mesclados |
| Sugestões (em `/conexoes`) | Elisama | Aprovado (`09-conexoes-*`) | Pronta (`#23`) | Card "Sugestões para você" (PR #48) e links por espécie filtráveis (PR #52) mesclados e validados |
| Sobre (`/sobre`) | Thiago | Base `01-inicio-*` / `DESIGN.md` | Pronta (`#24`) | Regras de adoção gratuita e alerta contra golpes mesclados no PR #34 |
| Espaço Pet (`/diversao`) | Elisama | Base `DESIGN.md` | Pronta (PR #53, #54) | Página interativa com joguinho/curiosidades e animações globais ao clicar em links mesclados com CI verde |
| Pitch (`/pitch`) | Thiago | Base `DESIGN.md` | Pronta (`#27`) | Deck interativo de apresentação mesclado no PR #40 e atualizado com novidades e roteiros Flow no PR #58 |
