# Pesquisa de Referências e Concorrentes

Este documento reúne:
1. Referências visuais e funcionais analisadas pela dupla (**Thiago** e **Elisama**).
2. A matriz comparativa de concorrentes para identificar oportunidades e definir o diferencial em `docs/DIFERENCIAL.md`.
3. Registros de conversas com pessoas reais (adotantes e equipe/voluntários de abrigos).

---

## 1. Referência Visual Base — MiauMundo

- **Link:** https://miaumundo.netlify.app/
- **Uso no projeto:** Base visual (paleta, clima acolhedor e elementos educativos), com adaptações estruturais para o MVP profissional definido no briefing.
- **Prints:** Salvar capturas selecionadas em `docs/mockups/referencias/` (a definir).

### O que gostamos (para aproveitar)
1. **Paleta acolhedora e alto contraste:** fundo creme (`#fffdf7`) alternado com pêssego suave (`#fff4e8`), texto escuro de alta legibilidade (`#1f1a38` / `#474066`) e destaques quentes em coral (`#ff6b4a`) e teal (`#15b8a6`).
2. **Tipografia amigável:** títulos em `Fredoka` e corpo em `Plus Jakarta Sans`, equilibrando simpatia e clareza.
3. **Educação para adoção responsável:** Quiz *"Verdade ou Mito?"*, Checklist interativo de preparo com barra de progresso, alerta contra golpe de "taxa de frete" e seção de histórias reais.

### O que falta / o que adaptar para o nosso projeto
1. **Foco do MVP acima da dobra:** o topo atual destaca jogos e sorteador aleatório de fotos; no nosso projeto, a página inicial (`/`) deve explicar a conexão abrigo ↔ pessoa e destacar os botões **"Sou um abrigo"** e **"Quero adotar ou ajudar"**.
2. **Arquitetura multi-página e layout profissional:** quebrar a página única extensa (~8.749px no desktop / ~17.830px no mobile) nas rotas do MVP (`/`, `/abrigos`, `/animais`, `/conexoes`, `/painel`, `/sobre`, `/entrar`), corrigir a quebra de linha no header do desktop, trocar emojis por ícones vetoriais (`lucide-react`) e suavizar bordas/sombras pesadas no `shadcn/ui`.
3. **Fluxo real de abrigos, cães/gatos e privacidade:** incluir cães e gatos (não só gatos), cadastro de abrigos com suas necessidades, fichas de animais ligadas ao abrigo, perfil de quem busca/oferece e conexão com liberação de contato somente após aceite do abrigo.

---

## 2. Pesquisa Individual de Plataformas (3 sites por pessoa)

### Visitas do Thiago (3 sites)

#### Site 1: Adote Petz
- **Link:** https://www.adotepetz.com.br/ (rotas analisadas: `/quero-adotar`, `/ongs-parceiras`, `/quiz`, `/seja-nosso-parceiro`, `/institucional/historias-de-impacto`)
- **Print de referência:** *(salvar em `docs/mockups/referencias/` quando gerar os mockups)*
- **O que a ficha do animal mostra:** Abre em modal (sem URL própria do pet) com 1 foto, nome da ONG (texto simples, não clicável), nome, sexo, favoritar, peso, idade aproximada, microchip, espécie, porte, raça, local (loja Petz/cidade/UF), texto "Sobre o pet", compartilhar e botão `Quero adotar` (leva ao formulário `/quiz` em 9 etapas).
- **3 coisas de que gostei:**
  1. Filtros completos na busca (`/quero-adotar`): `Estado`, `Cidade`, `Loja Petz`, `ONG`, `Espécie`, `Idade`, `Porte` e `Sexo`.
  2. Informações objetivas na ficha do animal (microchip, peso, idade aproximada, raça e loja vinculada) + guia claro das 4 etapas da adoção.
  3. Outras formas de ajudar destacadas na home (apadrinhamento, lar temporário, voluntariado e doação de itens) e histórias de impacto de adotantes.
- **3 coisas que faltam:**
  1. Filtros travados em cascata: `Porte`, `Sexo`, `Espécie`, `Idade` e `ONG` só habilitam depois de selecionar `Estado` e `Cidade`.
  2. Sem página própria para cada abrigo/ONG (a lista `/ongs-parceiras` só expande em qual loja Petz a ONG atua, sem história, necessidades ou contato) e sem URL compartilhável por animal.
  3. Sem perfil reutilizável de quem adota e sem match bidirecional: o adotante preenche um questionário de 9 passos por vez e aguarda retorno em até 48h.

#### Site 2: Amigo Não se Compra
- **Link:** https://www.amigonaosecompra.com.br/ (rotas analisadas: `/quero-adotar?available=true`, `/pets/...`, perfil de divulgador, `/paginas/parcerias`, `/cadastro`)
- **Print de referência:** *(salvar em `docs/mockups/referencias/` quando gerar os mockups)*
- **O que a ficha do animal mostra:** Página própria (`/pets/...`) com galeria de até 8 fotos, `Espécie | Sexo | Idade | Porte`, cidade/estado, nome clicável do divulgador + data e visualizações, história narrativa e 12 tags detalhadas de temperamento, saúde e moradia (`Castrado`, `Vacinado`, `Vermifugado`, `Sociável com gatos/cachorros/crianças`, `Vive bem em apartamento/casa com quintal`), além de `Entrar em contato` e `Quero adotar`.
- **3 coisas de que gostei:**
  1. Ficha do animal muito completa em compatibilidade prática (tags de convivência e moradia + galeria de fotos + história).
  2. Página própria e clicável para cada divulgador (ex.: `/GicaMelo`), com histórico de `Animais divulgados` e `Animais adotados`.
  3. Página comercial/ESG dedicada a empresas parceiras (`/paginas/parcerias`), mostrando métricas de impacto e modelos de patrocínio/apoio.
- **3 coisas que faltam:**
  1. Na busca (`/quero-adotar`), faltam filtros por `Idade`, por `ONG/Abrigo` e pelas próprias tags de convivência/moradia que aparecem na ficha.
  2. Sem perfil estruturado do adotante (o `/cadastro` coleta apenas contato e interesse genérico) nem pré-triagem ou match antes de liberar o contato.
  3. Não separa visualmente abrigos/ONGs de pessoas físicas na busca e não possui agenda de eventos/feiras nem seção dedicada de histórias de adoção.

#### Site 3: Instituto Ampara Animal
- **Link:** https://institutoamparanimal.org.br/ (rotas analisadas: `/caes-e-gatos/`, `/adote/`, `/blog/`)
- **Print de referência:** *(salvar em `docs/mockups/referencias/` quando gerar os mockups)*
- **O que a ficha do animal mostra:** Não há ficha individual do animal. Na galeria `/caes-e-gatos/#adotar`, o hover mostra apenas nome e 1–2 linhas de descrição; clicar no botão de patinha abre o formulário único e genérico (`/adote/`), onde o interessado precisa digitar manualmente o nome do animal e preencher seus dados e endereço completo.
- **3 coisas de que gostei:**
  1. Credibilidade institucional e transparência (certificações, relatórios em `/transparencia/` e campanhas como *Amor sem medidas* para cães idosos/porte grande).
  2. Seção clara de patrocinadores na home dividida em três níveis (`Patrocínio`, `Parceria` e `Apoio`), além de vários formatos de ajuda (doação, apadrinhamento, voluntariado).
  3. Clareza sobre pré-requisitos da adoção responsável diretamente na página (`/adote/`: idade mínima, tela em janelas para gatos, entrevista e animais castrados/vacinados).
- **3 coisas que faltam:**
  1. Busca quase inexistente: apenas duas abas (`Cães` e `Gatos`), sem filtro por cidade, porte, idade, sexo ou temperamento.
  2. Sem ficha individual do animal (faltam idade, porte, cidade e status de vacinação/castração no card) e o formulário genérico obriga a redigitar o nome do pet.
  3. Apesar de atuar como "ONG mãe" apoiando outros protetores/abrigos, não oferece perfis públicos desses abrigos parceiros, perfil de adotante, match nem agenda pública de eventos de adoção.

---

### Visitas da Elisama (3 sites)

#### Site 1: Adopets
- **Link:** https://www.adopets.com/ e matéria [Startupi — Adopets 500 mil adotados](https://startupi.com.br/startup-adopets-500-mil-adotados/)
- **Print de referência:** *(salvar em `docs/mockups/referencias/` quando gerar os mockups)*
- **O que é:** Software SaaS B2B criado por brasileiros com operação nos EUA, Canadá e Nova Zelândia para automatizar o processo de adoção em etapas dentro de abrigos.
- **3 coisas de que gostei:**
  1. Fluxo de adoção digitalizado por etapas (*Paperless Approval Workflow*), com status em tempo real para o adotante e respostas automáticas por fase (nova candidatura, em análise, aprovada, rejeitada).
  2. Ferramentas práticas para a equipe do abrigo: conversa interna privada por candidatura (*Team Collaboration*), cartões com QR code para feiras/abrigos e gestão de lares temporários.
  3. Campanhas de doação integradas diretamente no fluxo de adoção.
- **3 coisas que faltam:**
  1. Não atende abrigos brasileiros (site em inglês, atuação focada em EUA/Canadá/Nova Zelândia) e entrada fechada B2B (`GET A DEMO`), inviável para pequenas ONGs e protetores independentes sem custo.
  2. Sem camada social/comunitária (não possui feed de histórias pós-adoção ou rede entre adotantes e voluntários).
  3. Sem agenda pública de eventos de adoção nem espaço dedicado para marcas patrocinadoras.

#### Site 2: melhoramigo.ai (Pedigree)
- **Link:** https://melhoramigo.ai/ e matéria [Fast Company Brasil](https://fastcompanybrasil.com/ia/com-felca-pedigree-aposta-em-ia-para-incentivar-adocao-responsavel/)
- **Print de referência:** *(salvar em `docs/mockups/referencias/` quando gerar os mockups)*
- **Status observado:** A plataforma interativa esteve no ar até **31/07/2026** (hoje `melhoramigo.ai` exibe apenas uma landing estática de portfólio com vídeo demonstrativo e o relato de aumento de até 427% na busca por ONGs no período).
- **3 coisas de que gostei:**
  1. Assistente conversacional focado em compatibilidade entre estilo de vida/rotina do adotante e perfil do cão, buscando reduzir devoluções.
  2. Exemplo real de grande marca (Pedigree) patrocinando a causa com linguagem moderna e encaminhando interessados para ONGs próximas.
  3. Educava o interessado sobre entrevista, avaliação e etapas responsáveis antes de passar o contato/e-mail da ONG.
- **3 coisas que faltam:**
  1. Plataforma descontinuada após a campanha (não está mais ativa para uso contínuo de abrigos e adotantes).
  2. Escopo restrito a cães (não atendia gatos nem outros tipos de ajuda como lar temporário, voluntariado ou doações diretas por abrigo).
  3. Não oferecia catálogo aberto, perfil próprio do abrigo com suas necessidades, perfil persistente de adotante, histórias ou agenda de eventos.

#### Site 3: I Love You, Pet (ILY)
- **Link:** https://www.em.com.br/app/noticia/gerais/2023/01/24/interna_gerais,1448600/plataforma-mineira-ajuda-a-encontrar-pets-perdidos.shtml *(Nota: o link do Correio Braziliense sobre a Puppyfi deu timeout durante a inspeção e não pôde ser verificado diretamente; avaliamos o I Love You, Pet da mesma tabela).*
- **Print de referência:** *(salvar em `docs/mockups/referencias/` quando gerar os mockups)*
- **O que é:** Rede mineira gratuita (`ily.pet`) voltada a tutores, protetores e ONGs, com foco principal em busca de animais perdidos por CEP via WhatsApp e área de vitrine/prestação de contas para ONGs.
- **3 coisas de que gostei:**
  1. Perfil gratuito para ONGs funcionarem como vitrine de divulgação, adoção e prestação de contas.
  2. Validação de perfis por WhatsApp para reduzir fraudes e agilidade comunitária por proximidade (CEP).
  3. Transferência do perfil e do histórico completo do pet da ONG para o novo tutor quando a adoção é concluída.
- **3 coisas que faltam:**
  1. Adoção secundária em relação a pets perdidos: não há busca avançada nem filtros por compatibilidade, porte ou perfil do animal.
  2. Sem perfil estruturado do adotante (o que busca e o que oferece) nem fluxo digital de candidatura e aceite dentro da plataforma.
  3. Sem feed de histórias, agenda de eventos de adoção nem modelo estruturado de patrocínio para sustentabilidade (mantida por recursos próprios e doações).

---

## 3. Tabela Comparativa de Concorrentes (6 plataformas analisadas)

Legenda: `Sim` | `Parcial` | `Não`. As colunas com mais `Não` e `Parcial` indicam as maiores oportunidades para o nosso diferencial.

| Concorrente | Busca de animais | Perfil de abrigo | Perfil de quem adota | Conexão entre os dois | Histórias | Eventos | Patrocínio |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Adote Petz** | Sim (travada por UF/cidade) | Parcial (só lista de lojas Petz) | Não (só formulário de 9 etapas por pedido) | Parcial (envia quiz e aguarda até 48h) | Sim | Parcial (espaços fixos em lojas) | Sim (logos de marcas parceiras) |
| **Amigo Não se Compra** | Parcial (sem idade, ONG ou tags) | Parcial (perfil unificado de divulgador) | Não (cadastro só com contato) | Não (contato direto sem match) | Não | Não | Sim (página `/paginas/parcerias`) |
| **Instituto Ampara Animal** | Parcial (só abas Cães / Gatos) | Não | Não | Não (formulário genérico) | Não | Parcial (só menção institucional) | Sim (Patrocínio / Parceria / Apoio) |
| **Adopets** *(EUA/CA/NZ)* | Sim (busca inteligente) | Sim (painel SaaS B2B) | Parcial (candidatura por etapa, sem perfil aberto de oferta) | Sim (etapas e status no app) | Não | Parcial (QR code em eventos, sem agenda pública) | Não |
| **melhoramigo.ai** *(encerrada 07/2026)* | Parcial (só cães via chat IA) | Não | Parcial (perguntas temporárias no chat) | Parcial (encaminhava e-mail da ONG) | Não | Não | Sim (campanha Pedigree) |
| **I Love You, Pet** | Parcial (vitrine focada em perdidos) | Parcial (vitrine + prestação de contas) | Não (cadastro de tutor/protetor para alertas) | Não (sem fluxo de match/triagem) | Não | Não | Não |

### O que a tabela revela (Principais Oportunidades)
1. **Perfil de quem adota e o que oferece (coluna quase zerada):** nenhuma plataforma brasileira ativa permite que uma pessoa tenha um perfil claro dizendo o que busca (espécie/porte) **e** o que oferece (adotar, lar temporário, voluntariado ou doação).
2. **Perfil completo do abrigo brasileiro (coluna fraca):** ou não existe (`Ampara`, `melhoramigo.ai`), ou é só loja (`Adote Petz`), ou mistura pessoa física com ONG (`Amigo Não se Compra`), ou custa/exige demo B2B em inglês (`Adopets`). Falta um espaço gratuito onde o abrigo diga **o que tem** e **o que precisa hoje**.
3. **Conexão em mão dupla com privacidade:** hoje os sites ou expõem o contato direto sem triagem (`Amigo Não se Compra`), ou jogam num formulário longo/genérico sem retorno claro (`Adote Petz`, `Ampara`). Conectar perfis e **só liberar o contato após o aceite do abrigo** resolve proteção de dados e triagem ao mesmo tempo.
4. **Histórias + Eventos + Patrocínio:** quase ninguém junta adoção + histórias reais + eventos em um só lugar conectado a marcas apoiadoras.

---

## 4. Conversas com Pessoas Reais (2 a 3 entrevistas)

Pergunta central: *"O que foi mais difícil no processo de adoção ou na rotina do abrigo?"*

- **Pessoa 1 (adotante / interessado em adotar — Richard Casablanca, entrevista em 15/12/2026, conduzida por Elisama):**
  - **Relato:** *"Acho que o mais difícil é encontrar os animais disponíveis para adoção e conseguir contato com os abrigos. Muitas vezes, a gente precisa procurar em vários lugares e nem sempre tem retorno. Fora que alguns processos de adoção são bem burocráticos e demorados. Entendo que todo esse cuidado é necessário para garantir que o animal tenha um bom lar, mas acho que poderia ser um pouco mais simples. Ter uma rede social que reunisse tudo isso em um só lugar ajudaria bastante!"*
  - **Aprendizados validados para o MVP:**
    1. **Dispersão de informações:** interessados precisam procurar em vários lugares diferentes para achar pets disponíveis.
    2. **Falta de retorno e burocracia excessiva:** abrigos demoram a responder ou exigem processos longos sem acompanhamento claro do status.
    3. **Validação da proposta:** centralizar abrigos, animais disponíveis e um fluxo simples de interesse com resposta transparente (mantendo segurança para o bem-estar do animal) atende diretamente à dor real de quem quer adotar.
- **Pessoa 2 (adotante / interessada em adotar — Nathany Cristina, entrevista em 15/12/2026, conduzida por Elisama):**
  - **Relato:** *"O mais difícil foi encontrar informações claras sobre os animais disponíveis e conseguir contato com os responsáveis pela adoção. Acho que falta facilitar essa comunicação entre abrigos e pessoas interessadas em adotar."*
  - **Aprendizados validados para o MVP:**
    1. **Falta de clareza na ficha do animal:** reforça a importância de fichas completas e objetivas (foto, espécie, porte, idade, saúde e abrigo responsável em `/animais/[id]`).
    2. **Comunicação travada entre abrigos e adotantes:** valida diretamente a nossa proposta de centralizar perfis dos dois lados e organizar a conexão em `/conexoes` com aceite claro pelo abrigo.
- **Pessoa 3 (opcional — abrigo/protetor):** *(espaço aberto caso queiram incluir mais um depoimento)*

---

## 5. Síntese de Campos Sugeridos para o Nosso MVP

Com base no que funcionou melhor nos concorrentes (especialmente **Adote Petz**, **Amigo Não se Compra**, **Adopets** e **I Love You, Pet**) e nas regras da `Knowledge Base`:

- **Ficha do animal (`/animais/[id]`):**
  - Galeria de fotos (até 2 MB por imagem)
  - Nome, espécie (`Cão` / `Gato`), porte (`Pequeno` / `Médio` / `Grande`), idade aproximada, sexo e status (`Disponível` / `Em conversa` / `Adotado`)
  - Cidade e bairro (ligado ao perfil clicável do abrigo dono do animal)
  - Tags objetivas de saúde e convivência (castrado, vacinado, sociável com cães/gatos/crianças, indicado para apartamento ou casa)
  - História curta do animal
  - Botão **"Tenho interesse"** (com confirmação de 18+ anos; contato liberado apenas após aceite do abrigo)
- **Perfil do abrigo (`/abrigos/[id]`):**
  - Nome, apresentação, cidade e bairro (nunca endereço completo), capacidade aproximada
  - **Necessidades atuais em destaque:** adotantes, lar temporário, voluntários e doações de itens
  - Lista dos animais do abrigo
- **Perfil da pessoa (`/pessoas/[id]`):**
  - Nome, cidade, apresentação curta
  - **O que busca:** espécie, porte, perfil desejado
  - **O que oferece:** adoção, lar temporário, voluntariado ou doação
