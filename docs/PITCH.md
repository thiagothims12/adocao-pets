# Roteiro do Pitch e Ensaio — Projeto SocialPet (`adocao-pets`)

> **Apresentação:** Sexta-feira, **18/12/2026** (dupla **Thiago** e **Elisama**)
> **Duração alvo:** **5 a 10 minutos** (planejado para **~7m30s**, incluindo **~2m** de demonstração ao vivo + abertura com os dois vídeos de avatar de IA).
> **Versão interativa no site:** `/pitch` (publicado em `https://adocao-pets-olive.vercel.app/pitch`).
> **Regra de integridade:** todo número citado abaixo possui fonte verificada com link; nada fora do MVP funcionando entra na demonstração.

---

## Estrutura dos 8 Slides (Roteiro Oficial)

### Slide 1 — Problema *(~45s · Elisama)*
- **Pergunta que responde:** *O que acontece hoje com abrigos e com quem quer adotar ou ajudar?*
- **Pontos na tela:**
  - Abrigos perdem horas respondendo mensagens soltas em redes sociais sem saber se a pessoa tem perfil e estrutura.
  - Pessoas interessadas enfrentam formulários longos ou vitrines sem retorno claro, e não sabem do que o abrigo precisa além da adoção (lar temporário, voluntariado, doações).
  - Sites abertos expõem contatos diretos sem triagem, aumentando risco de golpes e desgaste para os dois lados.

### Slide 2 — Quem sofre *(~45s · Elisama)*
- **Pergunta que responde:** *Quem são as pessoas e os abrigos, e quantos são?*
- **Pontos na tela (com fontes verificadas):**
  - **~4,8 milhões de cães e gatos** vivem em situação de vulnerabilidade no Brasil (~60% cães e ~40% gatos) — levantamento IPB/Abinpet via [CNN Brasil](https://www.cnnbrasil.com.br/nacional/quase-5-milhoes-de-pets-estao-em-situacao-de-vulnerabilidade-no-brasil/).
  - **185 mil a ~201 mil animais** estão acolhidos sob tutela de ONGs e protetores mapeados (~60% resgatados por maus-tratos e ~40% por abandono) — IPB via [CNN Brasil — 185 mil animais](https://www.cnnbrasil.com.br/nacional/brasil-tem-quase-185-mil-animais-resgatados-por-ongs-diz-instituto/) e [Cães & Gatos](https://caesegatos.com.br/brasil-tem-cerca-de-185-mil-animais-abandonados-ou-resgatados-apos-maus-tratos/).
  - *Transparência:* não existe censo nacional único obrigatório para todos os abrigos informais; os números cobrem entidades mapeadas pelo IPB.

### Slide 3 — O que já existe *(~45s · Thiago)*
- **Pergunta que responde:** *Quais sites existem e onde eles param?*
- **Pontos na tela (base `docs/PESQUISA.md`, 6 plataformas avaliadas):**
  - **Vitrines e formulários unilaterais:** *Adote Petz* (quiz de 9 passos por pedido, sem perfil de abrigo) e *Ampara Animal* (formulário único genérico).
  - **Anúncios abertos sem triagem:** *Amigo Não se Compra* (expõe contato direto e mistura ONGs com pessoas físicas).
  - **Lacuna atual:** *Adopets* é B2B paga em inglês (EUA/CA/NZ; [Startupi](https://startupi.com.br/startup-adopets-500-mil-adotados/)) e *melhoramigo.ai* encerrou a operação interativa em 31/07/2026 ([Fast Company Brasil](https://fastcompanybrasil.com/ia/com-felca-pedigree-aposta-em-ia-para-incentivar-adocao-responsavel/)). Levantamento base via [Olhar Digital](https://olhardigital.com.br/2025/02/15/internet-e-redes-sociais/caes-e-gatos-5-sites-para-voce-encontrar-animais-para-adocao/).

### Slide 4 — Nossa solução *(~45s · Thiago)*
- **Pergunta que responde:** *Qual é a frase do diferencial?*
- **Frase oficial (`docs/DIFERENCIAL.md`):**
  > *"Para abrigos e pessoas que querem adotar ou ajudar, que perdem tempo em formulários soltos ou contatos expostos sem saber se há compatibilidade, nosso site é uma rede de conexão direta entre o que o abrigo precisa e o que a pessoa oferece. Diferente de Adote Petz e Amigo Não se Compra, ele dá perfil estruturado aos dois lados (adoção, lar temporário, voluntariado e doações) e só libera o contato após o aceite do abrigo."*
- **Provas técnicas já no ar:**
  - Adoção 100% gratuita travada no banco (`is_free = true`) e confirmação `18+`.
  - Privacidade garantida por **RLS** no Supabase: endereço completo do abrigo não é exposto e contatos só abrem quando o abrigo aceita.
  - Cadastro completo com escolha obrigatória **Pessoa vs. Abrigo**, recuperação de senha (`/entrar`) e **Meu Painel (`/painel`)** com upload de até 3 fotos ≤ 2 MB.
  - Identidade visual própria (logo, favicon e abertura 3D) e **Espaço Pet (`/diversao`)** com Quiz *"Verdade ou Mito?"* e construtor lúdico para educar futuros adotantes antes da conexão.

### Slide 5 — Demonstração ao vivo *(~2m00s · Elisama & Thiago)*
- **Pergunta que responde:** *Como funciona, ao vivo, no site publicado?*
- **Roteiro exato da demo (MVP completo no ar com banco Supabase real):**
  1. Abrir **`/`** em `https://adocao-pets-olive.vercel.app/` — mostrar a abertura 3D do logo, a proposta e os CTAs **"Quero adotar ou ajudar"** e **"Sou um abrigo"**.
  2. Abrir **`/animais`** e **`/animais/[id]`** — filtrar os animais reais do banco (5 abrigos + 20 animais semeados) e abrir a ficha com galeria, tags de saúde e necessidades do abrigo.
  3. Abrir **`/abrigos`**, **`/abrigos/[id]`** e **`/pessoas/[id]`** — mostrar perfis estruturados dos dois lados preservando endereço e contatos privados.
  4. Mostrar **`/entrar`** e **`/painel`** — cadastro/login (com recuperação de senha), edição de perfil e publicação de animal com foto leve (≤ 2 MB).
  5. Abrir **`/conexoes`** — demonstrar envio com trava **18+**, aceite/recusa pelo abrigo liberando contato via **RLS** e a área **"Sugestões para você"**.
  6. Passagem rápida em **`/diversao`** — mostrar o Quiz *"Verdade ou Mito?"* e o *"Monte o seu Amiguinho dos Sonhos"* com foco educativo.

### Slide 6 — Como se sustenta *(~45s · Thiago)*
- **Pergunta que responde:** *De onde vem o dinheiro: patrocínio, eventos, marcas parceiras?*
- **Pontos na tela (`docs/PLANO-DE-NEGOCIO.md`):**
  - **Uso gratuito perpétuo** para abrigos e adotantes (nunca cobramos taxa por adoção).
  - **Receita pós-MVP:** patrocínio de feiras e campanhas temáticas de adoção + selo de **Marca Apoiadora** para empresas do setor pet com relatórios agregados de impacto (sem venda de dados pessoais).
  - **Custos atuais (MVP):** **R$ 0,00** (Vercel Hobby não comercial, Supabase Free, GitHub e HeyGen Free — [Vercel Hobby](https://vercel.com/docs/plans/hobby), [Supabase Pricing](https://supabase.com/pricing), [HeyGen Pricing](https://www.heygen.com/pricing)).
  - **Custos ao ativar patrocínio comercial:** Vercel Pro a partir de **US$ 20/mês por assento** ([Vercel Pricing](https://vercel.com/pricing)), domínio `.com.br`/`.org.br` por **R$ 40,00/ano** ([Registro.br](https://registro.br/dominio/precos/)) e eventual Supabase Pro a partir de **US$ 25/mês** ([Supabase Pricing](https://supabase.com/pricing)).

### Slide 7 — O pedido *(~45s · Elisama)*
- **Pergunta que responde:** *O que pedimos ao patrocinador e o que ele recebe em troca?*
- **O que pedimos:**
  - Apoio inicial para cobrir a transição de infraestrutura para operação comercial (hospedagem Vercel Pro + domínio próprio + suporte às primeiras campanhas locais de adoção).
- **O que o patrocinador recebe em troca:**
  - Associação direta de marca a uma causa transparente e auditável (adoção 100% gratuita, proteção LGPD por RLS).
  - Espaço de marca apoiadora nas campanhas e eventos de adoção + relatório agregado de abrigos atendidos, conexões iniciadas e adoções registradas.

### Slide 8 — Próximos passos *(~45s · Thiago)*
- **Pergunta que responde:** *O que será feito nos próximos três meses com esse apoio?*
- **Plano de 90 dias (evoluindo sobre o MVP já publicado):**
  - **Mês 1 — Base comercial e confiança:** migração para Vercel Pro + domínio próprio, termos de uso, política de privacidade (LGPD) e fluxo de moderação/denúncia.
  - **Mês 2 — Comunidade e provas sociais:** página de apoiadores, feed de **Histórias** de adoções concluídas e agenda de **Eventos de adoção** com mapa (OpenStreetMap/Leaflet).
  - **Mês 3 — Match inteligente e escala regional:** evoluir a seção de **Sugestões** em `/conexoes` com compatibilidade automática por cidade/perfil, onboarding assistido de abrigos e relatórios de impacto para marcas parceiras.

---

## Checklist de Ensaio Cronometrado (Critério de Aceite — Sexta, 18/12)

- [ ] **Pré-abertura:** os dois vídeos individuais com avatar de IA (1–2 min cada) testados e com aviso de conteúdo gerado por IA.
- [ ] **Ensaio 1 cronometrado:** tempo total medido (`____ min ____ s`, meta entre 5 e 10 min) + ajustes de transição entre fala e demo ao vivo.
- [ ] **Ensaio 2 cronometrado:** tempo total medido (`____ min ____ s`, meta entre 5 e 10 min) com site publicado testado no navegador antes da apresentação.
- [ ] **Conferência final:** nenhum número falado sem fonte; nenhum recurso fora do MVP prometido como pronto.
