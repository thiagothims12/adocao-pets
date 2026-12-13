# Plano de Negócio — Projeto SocialPet (`adocao-pets`)

> **Status:** Rascunho inicial para revisão da dupla e preparação do pitch (18/12/2026).
> **Regra de integridade:** nenhum dado numérico ou estatística de mercado entra sem fonte verificada com link. Onde houver `[A preencher com fonte verificada]`, a dupla deve pesquisar a referência real antes da apresentação.

---

## 1. Público
O projeto atende dois grupos que se conectam e um grupo financiador:
- **Usuários finais (uso gratuito):**
  - **Abrigos e ONGs independentes:** precisam dar visibilidade aos animais disponíveis e também pedir ajuda prática (lar temporário, voluntários e doações de itens) sem perder tempo filtrando contatos aleatórios.
  - **Pessoas interessadas em adotar ou ajudar:** querem encontrar animais compatíveis com sua rotina ou oferecer apoio (lar temporário, voluntariado, doação) em um ambiente organizado e seguro.
- **Pagadores (sustentabilidade futura):**
  - **Marcas do setor pet e patrocinadores locais** (fabricantes de ração, clínicas, pet shops, empresas com agenda ESG) interessadas em associar sua marca à causa animal e patrocinar campanhas/feiras de adoção.

---

## 2. Problema e Proposta de Valor
Hoje, abrigos perdem horas respondendo mensagens soltas em redes sociais sem saber se a pessoa tem estrutura para adotar, enquanto adotantes enfrentam formulários longos e desconexos ou têm dificuldade para saber do que um abrigo local realmente precisa além da adoção.
- **O que o abrigo ganha:** um perfil gratuito centralizado com seus animais e suas necessidades atuais, recebendo interesses já acompanhados do perfil do candidato e escolhendo para quem liberar o contato.
- **O que a pessoa ganha:** um perfil reutilizável para dizer o que busca e o que oferece, com mais transparência e segurança contra golpes.
- **O que o patrocinador ganha:** visibilidade direta em uma comunidade engajada de tutores e protetores com métricas reais de conexões e adoções apoiadas.

---

## 3. Concorrentes (Resumo de `docs/PESQUISA.md`)
A análise comparativa de 6 plataformas (`Adote Petz`, `Amigo Não se Compra`, `Instituto Ampara Animal`, `Adopets`, `melhoramigo.ai` e `I Love You, Pet`) mostrou que o mercado brasileiro atual se divide entre:
- **Vitrines simples** ou **formulários isolados** sem perfil reutilizável para quem adota (`Adote Petz`, `Ampara Animal`).
- **Divulgação aberta sem triagem** ou sem separação clara entre abrigo e pessoa física (`Amigo Não se Compra`).
- **Ferramentas descontinuadas ou internacionais:** a plataforma patrocinada `melhoramigo.ai` encerrou a operação em 31/07/2026, e a `Adopets` foca o mercado dos EUA/Canadá/Nova Zelândia em modelo B2B pago.

Nosso diferencial ocupa exatamente esse vazio: **perfis estruturados para abrigo e pessoa, apoio além da adoção e contato liberado somente após o aceite do abrigo**.

---

## 4. Receita (Pós-MVP)
O acesso para abrigos e adotantes permanece **sempre gratuito** (regra do negócio: adoção nunca tem taxa comercial na plataforma). A sustentabilidade financeira após o MVP virá de:
1. **Patrocínio de eventos e campanhas:** espaços patrocinados para feiras locais de adoção e campanhas temáticas (ex.: adoção de cães idosos ou mutirões de lar temporário).
2. **Apoio institucional de marcas do setor pet:** selo de "Marca Apoiadora" com visibilidade na página inicial, eventos e relatórios simples de impacto (acessos e conexões geradas — sem venda de dados pessoais).
*(Nota: no MVP da semana, não há cobrança nem transações financeiras no site; a hospedagem está na Vercel Hobby apenas para uso não comercial).*

---

## 5. Custos
- **Hoje (MVP — R$ 0,00):** toda a stack roda nos planos gratuitos de **GitHub**, **Vercel Hobby**, **Supabase Free**, **Stitch** e **HeyGen** (plano gratuito com limite mensal), sem cartão de crédito.
- **Quando houver patrocínio / operação comercial:**
  - Upgrade obrigatório da **Vercel** para o plano **Pro** (exigido pelos termos da plataforma para uso comercial).
  - Registro de **domínio próprio** (`.com.br` ou `.org.br`).
  - Eventual upgrade de banco/storage no **Supabase** caso ultrapasse os limites gratuitos (500 MB de banco, 1 GB de arquivos e 50 mil usuários ativos/mês).
  - *(Valores em reais a consultar nas páginas oficiais na véspera do pitch: `[A preencher com fonte verificada]`).*

---

## 6. Métricas
Indicadores principais para acompanhar tração e comprovar retorno ao patrocinador:
1. **Abrigos ativos cadastrados** (com pelo menos 1 animal ou necessidade publicada).
2. **Perfis de pessoas ativos** (buscando adoção ou oferecendo lar temporário/voluntariado/doação).
3. **Conexões iniciadas e taxa de aceite** (quantos pedidos de "Tenho interesse" viraram aceite pelo abrigo).
4. **Adoções ou apoios concluídos** registrados pelos abrigos.
*(Dados de mercado para o slide 2 do pitch — quantidade de animais em situação de rua/abrigos no Brasil: `[A preencher com fonte verificada com link antes do ensaio]`.)*

---

## 7. Riscos e Mitigações
1. **Golpes e anúncios de venda disfarçados:** proibir comercialização nas regras, exibir alerta educativo contra cobrança de "taxa de frete" e prever fluxo de denúncia/moderação pós-MVP.
2. **Exposição de dados pessoais (LGPD):** coletar o mínimo de dados, nunca exibir endereço completo do abrigo (apenas bairro e cidade) e manter contato privado protegido por RLS no Supabase até o aceite do abrigo.
3. **Baixa qualidade ou abandono de perfis:** validar maioridade (18+), limitar fotos a 2 MB e sinalizar quando um abrigo está com dados recentes no painel.
