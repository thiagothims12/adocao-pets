# Plano de Negócio — Projeto SocialPet (`adocao-pets`)

> **Status:** Versão consolidada para revisão da dupla e defesa no pitch (18/12/2026).
> **Regra de integridade:** nenhum dado de mercado ou custo foi inventado; todas as estatísticas e valores abaixo possuem fonte verificada em **14/12/2026** com link direto. Onde não existe censo nacional único, essa limitação é declarada explicitamente.

---

## 1. Público
O projeto atende dois grupos que se conectam gratuitamente e um grupo financiador:
- **Usuários finais (uso gratuito):**
  - **Abrigos e ONGs independentes:** precisam dar visibilidade aos animais disponíveis e pedir apoio prático (lar temporário, voluntários e doações de itens) sem perder tempo filtrando contatos aleatórios.
  - **Pessoas interessadas em adotar ou ajudar:** querem encontrar animais compatíveis com sua rotina ou oferecer apoio (lar temporário, voluntariado, doação) em um ambiente organizado e seguro.
- **Pagadores (sustentabilidade futura):**
  - **Marcas do setor pet e patrocinadores locais** (fabricantes de ração, clínicas, pet shops, empresas com agenda ESG) interessadas em associar sua marca à causa animal e patrocinar campanhas/feiras de adoção.

---

## 2. Problema e Proposta de Valor
Levantamentos do **Instituto Pet Brasil (IPB)** noticiados pela [CNN Brasil](https://www.cnnbrasil.com.br/nacional/quase-5-milhoes-de-pets-estao-em-situacao-de-vulnerabilidade-no-brasil/) e pelo portal [Cães & Gatos](https://caesegatos.com.br/brasil-tem-cerca-de-185-mil-animais-abandonados-ou-resgatados-apos-maus-tratos/) estimam cerca de **4,8 milhões de cães e gatos** em situação de vulnerabilidade no país (aproximadamente 60% cães e 40% gatos) e de **185 mil a cerca de 201 mil animais** sob tutela de ONGs e grupos de proteção mapeados (cerca de 60% resgatados por maus-tratos e 40% por abandono; [CNN Brasil — 185 mil animais](https://www.cnnbrasil.com.br/nacional/brasil-tem-quase-185-mil-animais-resgatados-por-ongs-diz-instituto/)). *(Nota de transparência: não há censo nacional obrigatório para todos os abrigos informais do Brasil; os números referem-se às entidades mapeadas pelos levantamentos do IPB).*

Na prática, abrigos perdem horas respondendo mensagens soltas em redes sociais sem saber se a pessoa tem estrutura para adotar, enquanto adotantes enfrentam formulários longos e desconexos ou não sabem do que um abrigo local precisa além da adoção:
- **O que o abrigo ganha:** perfil gratuito centralizado com animais e necessidades atuais, recebendo pedidos acompanhados do perfil do candidato e escolhendo para quem liberar o contato.
- **O que a pessoa ganha:** perfil reutilizável para informar o que busca e o que oferece, com mais transparência e proteção contra golpes.
- **O que o patrocinador ganha:** visibilidade direta em uma comunidade engajada com métricas agregadas de conexões e adoções apoiadas (sem venda de dados pessoais).

---

## 3. Concorrentes (Resumo de [PESQUISA.md](./PESQUISA.md))
A análise comparativa de 6 plataformas (`Adote Petz`, `Amigo Não se Compra`, `Instituto Ampara Animal`, `Adopets`, `melhoramigo.ai` e `I Love You, Pet`, a partir de levantamento inicial do [Olhar Digital](https://olhardigital.com.br/2025/02/15/internet-e-redes-sociais/caes-e-gatos-5-sites-para-voce-encontrar-animais-para-adocao/)) mostrou que o mercado atual se divide entre:
- **Vitrines simples ou formulários isolados** sem perfil reutilizável para quem adota (`Adote Petz`, `Ampara Animal`).
- **Divulgação aberta sem triagem** ou sem separação clara entre abrigo e pessoa física (`Amigo Não se Compra`).
- **Soluções encerradas ou internacionais:** a plataforma patrocinada pela Pedigree (`melhoramigo.ai`, [Fast Company Brasil](https://fastcompanybrasil.com/ia/com-felca-pedigree-aposta-em-ia-para-incentivar-adocao-responsavel/)) encerrou a operação interativa em 31/07/2026, e a `Adopets` ([Startupi](https://startupi.com.br/startup-adopets-500-mil-adotados/)) atua em modelo B2B pago focado em EUA, Canadá e Nova Zelândia.

Nosso diferencial ocupa esse vazio: **perfis estruturados para abrigo e pessoa, apoio além da adoção e contato liberado somente após o aceite do abrigo**.

---

## 4. Receita (Pós-MVP)
O acesso para abrigos e adotantes permanece **sempre gratuito** (regra do negócio: adoção nunca tem taxa comercial na plataforma). A sustentabilidade financeira após o MVP virá de:
1. **Patrocínio de eventos e campanhas:** espaços patrocinados para feiras locais de adoção e campanhas temáticas (ex.: adoção de cães idosos ou mutirões de lar temporário).
2. **Apoio institucional de marcas do setor pet:** selo de "Marca Apoiadora" com visibilidade na página inicial, eventos e relatórios agregados de impacto.

*(No MVP da semana não há cobrança nem transações financeiras no site, respeitando a restrição de uso não comercial do plano gratuito atual).*

---

## 5. Custos (Conferidos em 14/12/2026)
- **Hoje (MVP — R$ 0,00):** toda a stack roda em planos gratuitos sem cartão de crédito:
  - **GitHub** (repositório público, Issues, Projects e Actions), **Stitch** e **HeyGen** (plano gratuito com limite mensal de 3 vídeos de até 1 min, conforme [HeyGen Pricing](https://www.heygen.com/pricing)).
  - **Vercel Hobby:** **US$ 0/mês**, estritamente para uso pessoal e não comercial ([Vercel Hobby Plan](https://vercel.com/docs/plans/hobby) | [Vercel Pricing](https://vercel.com/pricing)).
  - **Supabase Free:** **US$ 0/mês** até 2 projetos ativos, 500 MB de banco, 1 GB de storage e 50 mil usuários ativos/mês (MAUs), com pausa após 1 semana sem uso ([Supabase Pricing](https://supabase.com/pricing)).
- **Quando houver patrocínio / operação comercial (preços oficiais vigentes sem projeção cambial inventada):**
  - **Vercel Pro:** a partir de **US$ 20/mês** por usuário (`seat`), obrigatório para uso comercial pelos termos da plataforma ([Vercel Pricing](https://vercel.com/pricing)).
  - **Domínio nacional (`.com.br` ou `.org.br`):** **R$ 40,00/ano** ([Registro.br — Preços](https://registro.br/dominio/precos/)).
  - **Supabase Pro** *(caso o tráfego/banco cresça ou exija operação contínua sem pausa por inatividade)*: a partir de **US$ 25/mês** por organização, com 8 GB de banco, 100 GB de storage e 100 mil MAUs ([Supabase Pricing](https://supabase.com/pricing)).

---

## 6. Métricas
Indicadores principais para acompanhar tração do produto e comprovar retorno ao patrocinador:
1. **Abrigos ativos cadastrados** (com pelo menos 1 animal ou necessidade publicada).
2. **Perfis de pessoas ativos** (buscando adoção ou oferecendo lar temporário, voluntariado ou doação).
3. **Conexões iniciadas e taxa de aceite** (pedidos de *"Tenho interesse"* que receberam aceite do abrigo).
4. **Adoções ou apoios concluídos** registrados pelos abrigos na plataforma.

---

## 7. Riscos e Mitigações
1. **Golpes e anúncios de venda disfarçados:** proibir comercialização no banco (`is_free = true`), exibir alerta educativo em `/` e `/sobre` contra cobrança antecipada de "taxa de frete" e prever moderação/denúncia pós-MVP.
2. **Exposição de dados pessoais (LGPD):** coletar o mínimo de dados, nunca exibir endereço completo do abrigo (apenas bairro e cidade) e proteger e-mail/WhatsApp via **RLS** no Supabase (`profile_contacts` liberado apenas quando `connections.status = 'aceita'`).
3. **Abandono ou baixa qualidade de perfis:** exigir confirmação de maioridade (`18+`) no cliente e no servidor, limitar fotos a **2 MB** e destacar abrigos atualizados recentemente.
