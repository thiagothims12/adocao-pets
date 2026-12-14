# Component Status — Telas do MVP

> Regra: nenhuma tela é marcada como **Pronta** sem mockup aprovado, teste no celular e computador, validação na prévia da Vercel e Pull Request aprovado.

| Tela / Rota | Responsável | Mockup (`docs/mockups/`) | Status | Prévia / Observações |
| --- | --- | --- | --- | --- |
| Início (`/`) | Thiago | Aprovado (`01-inicio-*`) | Em revisão (`#24`) | Implementada com hero, 3 passos e destaque real do banco; falta prévia da Vercel e aprovação do PR |
| Cadastro e Login (`/entrar`) | Elisama | Aprovado (`05-entrar-*`) | Esqueleto (`#12`) | Rota navegável criada; conteúdo completo no `#16` |
| Lista de Abrigos (`/abrigos`) | Elisama | Aprovado (`06-abrigos-*`) | Esqueleto (`#12`) | Rota navegável criada; conteúdo completo no `#17` |
| Perfil do Abrigo (`/abrigos/[id]`) | Elisama | Aprovado (`07-abrigo-perfil-*`) | Esqueleto (`#12`) | Rota navegável criada; conteúdo completo no `#17` |
| Lista de Animais (`/animais`) | Thiago | Aprovado (`02-animais-*`) | Em revisão (`#20`) | Implementada com filtros por cidade/espécie/porte e estados vazio/erro; falta prévia da Vercel e PR |
| Ficha do Animal (`/animais/[id]`) | Thiago | Aprovado (`03-animal-ficha-*`) | Em revisão (`#20`) | Implementada com galeria, tags, abrigo e CTA Tenho interesse; falta prévia da Vercel e PR |
| Perfil da Pessoa (`/pessoas/[id]`) | Thiago | Aprovado (`04-pessoa-perfil-*`) | Pronta (`#18`) | Testada no celular/desktop, Vercel verde e PR #36 mesclado |
| Meu Painel (`/painel`) | Elisama | Aprovado (`08-painel-*`) | Esqueleto (`#12`) | Rota navegável criada; conteúdo completo no `#19` |
| Conexões (`/conexoes`) | Thiago & Elisama | Aprovado (`09-conexoes-*`) | Parcial (`#21` pronto) | Envio 18+, API com RLS e listagem mesclados (PR #38); aceite pelo abrigo (`#22`) em aberto |
| Sugestões (em `/conexoes`) | Elisama | Aprovado (`09-conexoes-*`) | Esqueleto (`#12`) | Meta MVP: esqueleto no `#23` |
| Sobre (`/sobre`) | Thiago | Base `01-inicio-*` / `DESIGN.md` | Em revisão (`#24`) | Implementada com regras de adoção gratuita e alerta de golpes; falta prévia da Vercel e aprovação do PR |
