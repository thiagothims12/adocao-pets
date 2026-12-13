# Exercício: rede social de adoção de animais

Dec 11, 2026 · @Heitor Alves

## Visão geral

De sexta, 11 de dezembro, a sexta, 18 de dezembro de 2026, Elisama e Thiago constroem juntos uma mini rede social de adoção de animais e defendem, em um pitch, por que ela é diferente das que já existem. O site liga abrigos a pessoas: cada lado diz o que tem e o que busca, e o site mostra como os dois se conectam.

A entrega tem duas metades de mesmo peso: o site publicado, feito só com ferramentas gratuitas, e a apresentação para um patrocinador ou investidor, com um plano de negócio de uma página.

Os dois decidem entre si como dividir o trabalho. O mentor orienta quando pedirem, mas não distribui tarefas nem participa da execução.

O projeto fica em um repositório próprio no GitHub, fora do HSaaS, mas segue os mesmos hábitos de trabalho. Não precisa estar tudo funcionando na sexta: o esqueleto completo, com as partes principais funcionando, já cumpre o exercício.

### O que precisa existir no fim da semana

| Entrega | O que é | Onde fica |
| --- | --- | --- |
| Análise dos concorrentes | Comparação dos sites que já existem e o que falta neles | `docs/PESQUISA.md` |
| Diferencial | Uma frase e uma página explicando por que este site é diferente | `docs/DIFERENCIAL.md` |
| Mapa do site | Lista das páginas, com o que cada uma faz | `docs/SITEMAP.md` |
| Mockups | Desenho de cada tela do MVP, celular e computador | Stitch + `docs/mockups/` |
| Documentação | Regras de negócio, modelo de dados, estado do projeto | `README.md` e `docs/` |
| Regras e skills do agente | Como a IA deve programar neste projeto e as receitas reutilizáveis | `.agents/` |
| Kanban | Quadro com todos os tickets, do backlog ao pronto | GitHub Projects |
| Site publicado | Esqueleto com todas as rotas; cadastro de abrigo, de pessoa e de animais funcionando; conexão entre os dois em versão simples | Vercel |
| Testes | Um teste automático para cada fluxo principal | `tests/` |
| Plano de negócio | Uma página: público, problema, receita, custos, métricas | `docs/PLANO-DE-NEGOCIO.md` |
| Pitch | Apresentação de 5 a 10 minutos com demonstração do site | Slides + ensaio na sexta, 18 |
| Vídeo com avatar de IA | Apresentação de 1 a 2 minutos de cada um, com rosto e voz próprios gerados por IA | HeyGen, link no README |

### Regras do jogo

1. Nada pago. Se uma ferramenta pedir cartão de crédito, procurar outra.
2. Nenhum código sem ticket, e nenhuma tela sem mockup aprovado antes.
3. Sempre pedir o plano à IA antes de pedir o código. Ler o plano, corrigir, só então mandar executar.
4. Ninguém envia direto para a `main`. Todo trabalho entra por pull request revisado pelo outro.
5. Toda sessão começa lendo o handoff anterior e termina escrevendo um novo.
6. Quando travar por mais de 30 minutos, registrar a dúvida no ticket e pedir ajuda.

## O que já existe e onde está o diferencial

Sites de adoção já existem no Brasil, mas a maioria é vitrine: uma lista de animais e um formulário. As redes sociais de pets que apareceram nasceram para animais perdidos. Juntar adoção, histórias em foto, eventos e patrocínio em um só lugar ainda é um espaço pouco ocupado.

| Plataforma | O que faz | O que observar |
| --- | --- | --- |
| [Adote Petz](https://adotepetz.com.br) | Reúne cães e gatos de ONGs e protetores; o interessado preenche um formulário e agenda visita | Filtros de busca e o formulário de interesse |
| [Amigo Não Se Compra](https://amigonaosecompra.com.br) | Cadastro gratuito de animais por ONGs, protetores e pessoas; botão "quero adotar" | Como qualquer pessoa anuncia um animal |
| [Adopets](https://startupi.com.br/startup-adopets-500-mil-adotados/) | Startup que simplifica o processo de adoção para abrigos | O processo de adoção em etapas |
| [I Love You, Pet](https://www.em.com.br/app/noticia/gerais/2023/01/24/interna_gerais,1448600/plataforma-mineira-ajuda-a-encontrar-pets-perdidos.shtml) | Perfis de tutores, protetores e ONGs; animais perdidos e vitrine de adoção | Perfil de ONG com prestação de contas |
| [Puppyfi](https://blogs.correiobraziliense.com.br/maisbichos/rede-social-pra-pets/) | Rede social com curtidas, comentários e fotos, voltada a perdidos e adoção | O formato de feed |
| [Instituto Ampara Animal](https://institutoamparanimal.org.br) | ONG com área de adoção e eventos divulgados nas redes sociais | Como divulgam feiras de adoção |
| [melhoramigo.ai](https://fastcompanybrasil.com/ia/com-felca-pedigree-aposta-em-ia-para-incentivar-adocao-responsavel/) | Plataforma da Pedigree que conecta pessoas a animais de ONGs | Exemplo de marca patrocinando a causa |

Fonte da lista de sites: [Olhar Digital](https://olhardigital.com.br/2025/02/15/internet-e-redes-sociais/caes-e-gatos-5-sites-para-voce-encontrar-animais-para-adocao/) e as matérias ligadas em cada linha.

### Primeira tarefa de pesquisa

Antes de desenhar qualquer tela, cada um visita três sites da tabela e registra em `docs/PESQUISA.md`: três coisas de que gostou, três que faltam e um print de cada tela que quer usar como referência.

## Diferencial, pitch e plano de negócio

O diferencial é decisão da dupla, não vem pronto neste guia. Na sexta, 18, eles apresentam o site como se falassem com um patrocinador: qual problema resolvem, por que ninguém resolve do mesmo jeito e por que vale apoiar.

### Como chegar ao diferencial

1. Montar em `docs/PESQUISA.md` uma tabela com cinco concorrentes nas linhas e as funções nas colunas: busca de animais, perfil de abrigo, perfil de quem adota, conexão entre os dois, histórias, eventos, patrocínio.
2. Marcar o que cada um tem. As colunas quase vazias são as oportunidades.
3. Conversar com duas ou três pessoas reais: alguém que adotou, alguém que trabalha ou ajuda em abrigo. Perguntar o que foi mais difícil.
4. Escolher uma oportunidade só e escrever a frase: "Para \[quem\], que \[problema\], nosso site é \[o quê\]. Diferente de \[concorrente\], ele \[diferencial\]."
5. Registrar em `docs/DIFERENCIAL.md` a frase, as evidências da pesquisa e o que do MVP prova o diferencial.

Hipóteses para discutir, não para copiar: conexão por perfil (o que o abrigo precisa encontra o que a pessoa oferece), ajuda além da adoção (lar temporário, voluntariado, doação), histórias de quem adotou como prova social, eventos de adoção com espaço para a marca patrocinadora.

### Roteiro do pitch

| Slide | Pergunta que responde |
| --- | --- |
| 1. Problema | O que acontece hoje com abrigos e com quem quer adotar ou ajudar? |
| 2. Quem sofre | Quem são as pessoas e os abrigos, e quantos são? |
| 3. O que já existe | Quais sites existem e onde eles param? |
| 4. Nossa solução | Qual é a frase do diferencial? |
| 5. Demonstração | Como funciona, ao vivo, no site publicado? |
| 6. Como se sustenta | De onde vem o dinheiro: patrocínio, eventos, marcas parceiras? |
| 7. O pedido | O que pedimos ao patrocinador e o que ele recebe em troca? |
| 8. Próximos passos | O que será feito nos próximos três meses com esse apoio? |

Todo número do pitch precisa de fonte com link. Se não achar o dado, dizer que não achou em vez de inventar.

### Plano de negócio em uma página

Salvar em `docs/PLANO-DE-NEGOCIO.md`, com um parágrafo curto por item:

- **Público:** quem usa (abrigos, adotantes, voluntários) e quem paga (patrocinadores)
- **Problema e proposta de valor:** o que cada público ganha
- **Concorrentes:** resumo da tabela de pesquisa
- **Receita:** de onde pode vir, por exemplo patrocínio de eventos, marcas do setor pet, apoiadores
- **Custos:** zero hoje; listar o que passa a custar quando houver patrocínio (hospedagem paga, domínio)
- **Métricas:** abrigos cadastrados, conexões feitas, adoções concluídas
- **Riscos:** moderação de conteúdo, proteção de dados pessoais, golpes

Os slides podem ser feitos em qualquer ferramenta gratuita, ou como uma página `/pitch` dentro do próprio site.

### Apresentação com avatar de IA

Cada um entrega um vídeo de 1 a 2 minutos apresentado pelo próprio avatar, com imagem e voz geradas por IA. O objetivo é conhecer a ferramenta na prática. Os dois vídeos abrem a apresentação da sexta, 18, antes do pitch.

A ferramenta sugerida é o [HeyGen](https://www.heygen.com/pricing). O plano gratuito, conferido em 11 de dezembro de 2026, dá 3 vídeos por mês de até 1 minuto cada, com marca d'água, 1 avatar próprio e 1 clone de voz, sem pedir cartão. Como cada vídeo para em 1 minuto, quem quiser chegar a 2 minutos gera duas partes e junta em um editor de vídeo gratuito.

São só 3 vídeos por conta, então o texto precisa estar ensaiado antes de gerar.

1. Cada um cria a própria conta.
2. Gravar o vídeo de referência que a ferramenta pede: boa luz, fundo neutro, olhando para a câmera, falando com calma.
3. Criar o clone de voz a partir dessa gravação.
4. Escrever o roteiro. Um minuto de fala são cerca de 130 a 150 palavras.
5. Gerar um teste curto na segunda, 14, para ver se o rosto e a voz ficaram naturais.
6. Gerar o vídeo final na quinta, 17, e colocar o link no README.

Sugestão de roteiro para o vídeo: quem sou, qual foi a minha parte no projeto, o que aprendi e o que faria diferente.

Três cuidados:

- Só o próprio rosto e a própria voz. Nunca criar avatar de outra pessoa.
- Dizer na abertura ou na legenda que o vídeo foi gerado por IA.
- Ler, antes de enviar a gravação, o que a ferramenta faz com a imagem e a voz de quem se cadastra.

## Caixa de ferramentas gratuita

Tudo abaixo tem plano gratuito suficiente para o exercício. Os limites foram conferidos em dezembro de 2026 e mudam com frequência: vale reabrir a página de preços antes de começar.

### Base do projeto

| Camada | Ferramenta | O que o plano grátis dá | Atenção |
| --- | --- | --- | --- |
| Editor com IA | [Antigravity](https://antigravity.google/docs/plans) | Plano individual sem custo, com limite de uso semanal | Cada um usa a própria conta Google. Se o limite acabar, o dia segue com documentação, revisão e testes manuais |
| Código | Next.js, TypeScript, Tailwind, shadcn/ui | Código aberto | Mesma base do HSaaS, o que facilita levar o projeto para lá depois |
| Banco, login e fotos | [Supabase](https://supabase.com/pricing) | 500 MB de banco, 1 GB de arquivos, 5 GB de tráfego, 50 mil usuários ativos por mês, 2 projetos | O projeto pausa após 1 semana sem uso. Comprimir as fotos antes de enviar |
| Publicação | [Vercel Hobby](https://vercel.com/docs/plans/hobby) | Hospedagem grátis com endereço `.vercel.app` | Só para uso pessoal e não comercial. Se o site passar a ter patrocínio, precisa do plano Pro |
| Repositório, tickets e Kanban | GitHub (Issues, Projects, Actions) | Grátis | Repositório público, sem nenhuma senha dentro |
| Mockups | [Stitch](https://stitch.withgoogle.com) | Gera telas a partir de texto, com conta Google | Não confirmei o limite gratuito atual. Alternativa sem custo: pedir ao Antigravity mockups em HTML dentro de `docs/mockups/` |
| Testes | Playwright | Código aberto | Roda no computador e no GitHub Actions |
| Avatar e voz | HeyGen | 3 vídeos por mês de até 1 minuto, 1 avatar próprio, 1 clone de voz | Vídeo sai com marca d'água. Cada um usa a própria conta |

### MCPs: as mãos do agente

Um MCP conecta o agente do Antigravity a um serviço externo. Sem MCP, a IA só escreve texto; com MCP, ela cria o ticket, a tabela ou o teste de verdade.

| MCP | Para que usar no exercício | Como conectar |
| --- | --- | --- |
| [GitHub](https://github.com/github/github-mcp-server) | Criar e mover tickets, abrir pull requests, ler comentários de revisão | Servidor remoto do próprio GitHub em `https://api.githubcopilot.com/mcp/`, com login ou token |
| [Supabase](https://supabase.com/docs/guides/ai-tools/mcp) | Criar tabelas, rodar SQL, consultar a documentação | `https://mcp.supabase.com/mcp`, sempre com `project_ref` do projeto de teste |
| [Stitch](https://codelabs.developers.google.com/design-to-code-with-antigravity-stitch?hl=pt-br) | Ler os mockups e extrair cores, fontes e layout | Loja de MCP do Antigravity, buscar "Stitch", instalar e colar a chave de API |
| Context7 | Buscar documentação atualizada de Next.js, Supabase e Tailwind | `https://mcp.context7.com/mcp`; a chave gratuita aumenta o limite |
| Playwright | Abrir o site, clicar, preencher formulários e tirar prints | `npx @playwright/mcp@latest` |

No Antigravity, a loja de MCP abre pelo menu "..." no topo do painel do agente. Depois de instalar cada um, testar com uma pergunta simples, como "liste meus projetos do Stitch" ou "liste as issues abertas do repositório".

Duas regras de segurança valem desde o primeiro dia: nenhum token ou chave vai para o GitHub (ficam em `.env.local`, listado no `.gitignore`), e o MCP do Supabase só aponta para o projeto de teste.

### APIs gratuitas

| API | Uso no site | Chave |
| --- | --- | --- |
| [Dog CEO](https://dog.ceo/dog-api/) | Fotos de cães para os dados de exemplo | Não precisa |
| [The Cat API](https://thecatapi.com) | Fotos de gatos para os dados de exemplo | Gratuita |
| [ViaCEP](https://viacep.com.br) | Preencher cidade e estado a partir do CEP no cadastro | Não precisa |
| IBGE Localidades | Lista de estados e cidades para o filtro de busca | Não precisa |
| OpenStreetMap com Leaflet | Mapa do local dos eventos | Não precisa |

As fotos dessas APIs servem só para popular o site durante o desenvolvimento. Animais reais entram com fotos enviadas pelos usuários.

## Mapa do site

O MVP é uma mini rede social com dois tipos de perfil, abrigo e pessoa. Cada um mostra o que tem e o que busca, e o site liga os dois. Este mapa é o ponto de partida: a dupla ajusta depois de definir o diferencial.

### Páginas do MVP

| Página | Rota | O que faz | Meta para sexta, 18 |
| --- | --- | --- | --- |
| Início | `/` | Explica a proposta e leva para "Sou um abrigo" ou "Quero adotar ou ajudar" | Funcionando |
| Cadastro e login | `/entrar` | Cria a conta e escolhe o tipo: abrigo ou pessoa | Funcionando |
| Abrigos | `/abrigos` | Lista de abrigos com filtro por cidade | Funcionando |
| Perfil do abrigo | `/abrigos/[id]` | Onde fica, os animais que tem e o que precisa: adotantes, lar temporário, voluntários, doações | Funcionando |
| Animais | `/animais` e `/animais/[id]` | Lista e ficha de cada animal, ligada ao abrigo | Funcionando |
| Perfil da pessoa | `/pessoas/[id]` | Cidade, o que busca (espécie, porte) e o que oferece (adotar, abrigar por um tempo, ser voluntária, doar) | Funcionando |
| Meu painel | `/painel` | Editar o próprio perfil; o abrigo cadastra seus animais | Funcionando |
| Conexões | `/conexoes` | Botão "Tenho interesse", lista de interesses enviados e recebidos, aceite pelo abrigo | Versão simples |
| Sugestões | dentro de `/conexoes` | Mostra abrigos e animais que combinam com o que a pessoa busca | Esqueleto |
| Sobre | `/sobre` | Como funciona e quem faz | Funcionando |

"Esqueleto" quer dizer: a página existe, tem o layout do mockup e dados de exemplo, mas ainda não calcula nada de verdade.

### O que pode entrar depois

- Histórias: feed de fotos de quem adotou
- Eventos de adoção, com espaço para o patrocinador
- Blog com dicas de cuidado e adoção responsável
- Animais perdidos e encontrados
- Mapa dos abrigos
- Painel de moderação para ocultar conteúdo denunciado
- Página `/pitch` com a apresentação

Se o diferencial escolhido depender de um desses itens, ele sobe para o MVP e outro item desce.

### O que pode sair se o tempo apertar

- Sugestões automáticas: ficam só no mockup
- Lista geral de animais: os animais aparecem apenas no perfil do abrigo
- Filtros além de cidade

### Fora do escopo desta semana

Pagamentos e doações pelo site, chat em tempo real e aplicativo de celular.

### Divisão do trabalho

A divisão é combinada entre Elisama e Thiago no primeiro dia e registrada no Kanban, com o nome de cada um nos tickets. Três jeitos comuns de dividir, para escolherem ou misturarem:

- **Por página:** cada um é dono de um conjunto de telas, do mockup ao teste
- **Por camada:** um cuida de telas e visual, o outro de banco, login e regras de acesso
- **Em par:** os dois na mesma tarefa, um conduzindo o agente e o outro revisando, trocando a cada ticket

## Trabalho em dupla no GitHub

Os dois trabalham no mesmo repositório, cada um em sua branch, e todo código chega à `main` por pull request aprovado pelo outro. É assim que o trabalho paralelo vira um só no merge.

### Preparação, uma vez só

1. Um dos dois cria o repositório público `adocao-pets` (ou o nome que escolherem) com README, `.gitignore` de Node e licença MIT.
2. Convida o outro como colaborador, com permissão de escrita.
3. Em Settings, Branches, protege a `main`: exigir pull request, exigir 1 aprovação, exigir que os testes passem.
4. Cria o quadro em Projects, no modelo Board, ligado ao repositório.
5. Conecta o repositório à Vercel. A partir daí, cada pull request ganha um endereço de prévia para o revisor abrir e testar.
6. Cada um clona o repositório e abre a pasta no Antigravity.

O repositório é público porque o plano gratuito do GitHub aplica a proteção de branch em repositórios públicos, e porque o projeto vira portfólio dos dois.

### Ciclo de cada ticket

1. Mover o ticket para "Em andamento" e colocar o próprio nome.
2. Atualizar a `main` local com `git pull`.
3. Criar a branch com o número do ticket: `feat/12-ficha-do-animal`.
4. Pedir o plano ao agente, revisar, mandar executar.
5. Testar no navegador, no celular e no computador.
6. Fazer commits pequenos, no padrão do HSaaS: `feat(animais): adiciona galeria de fotos`.
7. Abrir o pull request citando o ticket (`Closes #12`) e mover para "Em revisão".
8. O outro abre a prévia da Vercel, lê o código, comenta ou aprova.
9. Com aprovação e testes verdes, fazer o merge e apagar a branch.

### Como evitar conflito

- Combinar no início do dia quem mexe em cada pasta. Por exemplo, um em `app/(publico)/` e o outro em `app/(conta)/`.
- Arquivos compartilhados (layout geral, `DESIGN.md`, tabelas do banco, componentes de `components/ui`) só mudam em ticket próprio, avisado ao outro antes.
- Pull requests pequenos: uma tela ou uma função por vez. Um pull request aberto há mais de um dia é sinal de ticket grande demais.
- Começar o dia sempre com `git pull` na `main`.
- Se aparecer conflito, resolver juntos em chamada na primeira vez. É a parte mais valiosa do aprendizado.

### Revisão: o que olhar no pull request do outro

- A tela bate com o mockup aprovado?
- Funciona no celular?
- O critério de aceite do ticket foi cumprido, item por item?
- Há alguma chave, senha ou dado pessoal no código?
- Entendi o que o código faz? Se não, perguntar no próprio pull request.

## Documentação e regras do projeto

A documentação segue o padrão do HSaaS em versão reduzida: uma pasta `docs/` que diz o que o produto é, em que estado está e o que aconteceu em cada sessão. A regra de lá vale aqui: se não está escrito, não existe.

### Estrutura de pastas

```
adocao-pets/
├── README.md                  como rodar o projeto
├── .agents/
│   ├── rules/                 regras que o agente sempre segue
│   ├── skills/                receitas que o agente usa quando precisa
│   └── workflows/             comandos /session-start e /session-end
├── .github/
│   ├── ISSUE_TEMPLATE/        modelo de ticket
│   └── workflows/             testes automáticos no pull request
├── docs/
│   ├── Painel.md              página de entrada, com links para tudo
│   ├── PESQUISA.md            concorrentes, referências e prints
│   ├── DIFERENCIAL.md         a frase do diferencial e as evidências
│   ├── PLANO-DE-NEGOCIO.md    plano de uma página
│   ├── SITEMAP.md             páginas e rotas
│   ├── DESIGN.md              cores, fontes, componentes
│   ├── DATA-MODEL.md          tabelas e quem pode ver o quê
│   ├── Knowledge Base.md      regras de negócio
│   ├── Component Status.md    situação de cada tela
│   ├── Project Memory.md      estado atual e próximos passos
│   ├── Diario/                uma nota por sessão de trabalho
│   └── mockups/               imagens das telas aprovadas
├── app/                       páginas
├── components/                peças reutilizáveis
└── tests/                     testes automáticos
```

### O que cada documento herda do HSaaS

| Documento | Pergunta que responde | Quando atualizar |
| --- | --- | --- |
| `Knowledge Base.md` | Quais são as regras do negócio? | Sempre que uma regra mudar |
| `Component Status.md` | Qual tela está pronta, em andamento ou com problema? | No fim de cada ticket |
| `Project Memory.md` | Onde paramos e o que vem agora? | No fim de cada sessão |
| `Diario/AAAA-MM-DD - Resumo.md` | O que foi feito hoje, por quem, com quais dúvidas? | No fim de cada sessão, sem exceção |

### Regras de negócio para começar a Knowledge Base

1. Adoção é sempre gratuita. Anúncio de venda é proibido e pode ser denunciado.
2. Toda conta é de um tipo: abrigo ou pessoa.
3. Só abrigo cadastra animal, e todo animal pertence a um abrigo.
4. O abrigo informa o que precisa: adotantes, lar temporário, voluntários ou doações.
5. A pessoa informa o que busca e o que oferece.
6. A conexão começa quando a pessoa clica em "Tenho interesse". O contato de cada lado só aparece para o outro depois que o abrigo aceita.
7. Quem demonstra interesse confirma que tem 18 anos ou mais.
8. O site guarda o mínimo de dados pessoais: nome, e-mail e cidade. Do abrigo, mostra bairro e cidade, não o endereço completo.

Elisama e Thiago revisam essa lista no primeiro dia, tiram o que não concordam e acrescentam o que faltar.

### Tabelas iniciais do banco

| Tabela | Guarda | Quem pode ler | Quem pode escrever |
| --- | --- | --- | --- |
| `profiles` | Tipo da conta (abrigo ou pessoa), nome, cidade, foto, apresentação | Todos | O dono da conta |
| `shelters` | Bairro, capacidade, o que o abrigo precisa | Todos | O abrigo |
| `seekers` | O que a pessoa busca e o que oferece | Todos | A pessoa |
| `animals` | Nome, espécie, porte, idade, descrição, status, abrigo | Todos | O abrigo dono do animal |
| `animal_photos` | Fotos de cada animal | Todos | O abrigo dono do animal |
| `connections` | Pessoa, abrigo, animal (opcional), tipo de interesse, mensagem, situação | Só a pessoa e o abrigo envolvidos | A pessoa cria; o abrigo aceita ou recusa |

As duas últimas colunas viram regras de acesso no Supabase (RLS). Nenhuma tabela fica sem essas regras.

### Regras do agente

As regras ficam em `.agents/rules/`, um arquivo curto por assunto. Criar pelo painel de personalização do Antigravity, que já define quando cada regra é aplicada.

| Arquivo | Conteúdo |
| --- | --- |
| `00-projeto.md` | Stack do projeto, idioma (texto do site em português, código em inglês), estrutura de pastas, sempre apresentar um plano antes de alterar arquivos |
| `10-telas.md` | Seguir `docs/DESIGN.md`, desenhar primeiro para celular, toda foto com texto alternativo, usar os componentes existentes antes de criar novos |
| `20-dados.md` | Toda tabela com regra de acesso, validar todo formulário no servidor, aceitar só imagens de até 2 MB, nunca escrever chave ou senha no código |
| `30-git.md` | Uma branch por ticket, commits pequenos no padrão `tipo(área): descrição`, nunca enviar direto para a `main` |
| `40-documentacao.md` | Ao terminar um ticket, atualizar `Component Status.md`; ao mudar regra de negócio, atualizar `Knowledge Base.md` |

## Skills

Uma skill é uma pasta com um arquivo `SKILL.md` que ensina o agente a fazer um tipo de tarefa sempre do mesmo jeito. No Antigravity, as skills do projeto ficam em `.agents/skills/<nome>/SKILL.md`, e o agente escolhe a skill sozinho quando o pedido combina com a descrição dela ([guia do Google](https://codelabs.developers.google.com/getting-started-with-antigravity-skills)).

A diferença para as outras peças: regra vale sempre, skill entra quando o assunto aparece, workflow roda quando alguém digita o comando, e MCP é a conexão com o serviço externo.

### Skills para copiar do HSaaS

Estas já existem na pasta `skills/` do HSaaS e funcionam em qualquer projeto. Copiar para `.agents/skills/` do repositório novo:

| Skill | Quando o agente usa |
| --- | --- |
| `brainstorming` | Antes de qualquer tela ou função nova, para explorar a ideia |
| `writing-plans` | Para escrever o plano de implementação de um ticket |
| `frontend-design` | Ao criar ou ajustar o visual de uma tela |
| `test-driven-development` | Ao escrever função com regra de negócio |
| `webapp-testing` | Ao testar o site no navegador |
| `systematic-debugging` | Quando algo quebra e a causa não é óbvia |
| `requesting-code-review` | Antes de abrir o pull request |
| `verification-before-completion` | Antes de dizer que um ticket está pronto |
| `skill-creator` | Para criar as skills próprias abaixo |

### Skills que eles criam

Criar uma skill própria é parte do exercício. Usar a `skill-creator` e pedir ao agente que escreva, depois ler e corrigir à mão.

| Skill | O que faz | Dia |
| --- | --- | --- |
| `criar-ticket` | Recebe uma ideia, escreve o ticket no modelo do projeto e cria a issue pelo MCP do GitHub | 1 |
| `pesquisar-referencia` | Busca na internet como outros sites resolvem uma tela e registra em `docs/PESQUISA.md` com link e print | 1 |
| `criar-tela` | Lê o ticket, o mockup e o `DESIGN.md`, apresenta o plano, cria a página e atualiza o `Component Status.md` | 2 |
| `testar-fluxo` | Abre o site, percorre um fluxo como usuário, tira prints e relata o que passou e o que falhou | 3 |
| `encerrar-sessao` | Escreve a nota do dia em `docs/Diario/` e atualiza `Project Memory.md` e o Kanban | 1 |

### Exemplo completo: `criar-tela`

```markdown
---
name: criar-tela
description: Cria ou altera uma página do site de adoção a partir de um ticket. Usar quando o pedido for implementar, montar ou ajustar uma tela, página ou componente visual.
---

# Criar tela

## Antes de escrever código
1. Ler o ticket indicado e seus critérios de aceite.
2. Abrir o mockup correspondente em docs/mockups/.
3. Ler docs/DESIGN.md e docs/SITEMAP.md.
4. Apresentar um plano curto: arquivos que serão criados ou alterados,
   componentes reaproveitados, dados necessários. Esperar aprovação.

## Ao implementar
- Começar pelo layout de celular e depois ajustar para telas maiores.
- Reaproveitar componentes de components/ antes de criar novos.
- Toda imagem com texto alternativo.
- Estados obrigatórios: carregando, vazio e erro.
- Não alterar arquivos fora da pasta da página sem avisar.

## Antes de encerrar
1. Rodar o projeto e abrir a página no navegador.
2. Conferir cada critério de aceite do ticket, um por um.
3. Atualizar docs/Component Status.md.
4. Resumir o que foi feito e o que ficou pendente.

## Não fazer
- Não inventar cores ou fontes fora do DESIGN.md.
- Não criar tabela nova no banco: isso é outro ticket.
```

### Workflows de início e fim de sessão

O HSaaS abre e fecha cada sessão com um workflow. Aqui ficam dois arquivos em `.agents/workflows/`:

- `/session-start`: ler `docs/Project Memory.md`, a última nota de `docs/Diario/` e os tickets em andamento; dizer em três linhas onde o trabalho parou.
- `/session-end`: mover os tickets no Kanban, atualizar `Component Status.md` e `Project Memory.md`, escrever a nota do dia. Nenhuma tela é marcada como pronta sem teste.

## Kanban e tickets

O quadro fica no GitHub Projects e cada ticket é uma issue. Assim o agente consegue criar e mover tickets pelo MCP do GitHub, e o ticket se liga sozinho ao pull request que o resolve.

### Colunas

| Coluna | Significado | Regra |
| --- | --- | --- |
| Backlog | Ideias e tarefas ainda sem detalhe | Qualquer um adiciona |
| A fazer | Ticket com critério de aceite e mockup, pronto para começar | Só entra com o modelo preenchido |
| Em andamento | Alguém está trabalhando agora | No máximo 1 ticket por pessoa |
| Em revisão | Pull request aberto, esperando o outro | Revisar antes de pegar ticket novo |
| Concluído | Merge feito e testado na prévia | Só entra com os critérios conferidos |

### Modelo de ticket

Salvar em `.github/ISSUE_TEMPLATE/ticket.md`:

```markdown
---
name: Ticket
about: Tela, função, documento ou teste
---

## O que precisa existir
Uma frase, do ponto de vista de quem usa o site.

## Por quê
Qual problema isso resolve.

## Critérios de aceite
- [ ] ...
- [ ] ...
- [ ] Funciona no celular

## Referências
Mockup: docs/mockups/...
Regra de negócio: Knowledge Base, item ...

## Fora do escopo
O que este ticket não inclui.
```

Etiquetas: `tela`, `dados`, `doc`, `teste`, `bug`, e `opcional` para o que não é do MVP.

### Backlog inicial

O backlog abaixo é o ponto de partida. A primeira tarefa com o MCP do GitHub é pedir ao agente que crie essas issues usando a skill `criar-ticket`, e depois revisar cada uma.

| Ticket | Tipo | Dia |
| --- | --- | --- |
| Tabela de concorrentes e pesquisa de referências | doc | Sex 11 |
| Repositório, proteção da `main` e quadro | dados | Sex 11 |
| Divisão do trabalho combinada e registrada | doc | Sex 11 |
| Skills `criar-ticket` e `encerrar-sessao` | doc | Sex 11 |
| Frase do diferencial e `DIFERENCIAL.md` | doc | Seg 14 |
| Mapa do site e regras de negócio revisados | doc | Seg 14 |
| Mockups: início, abrigos, perfil do abrigo, animais | tela | Seg 14 |
| Mockups: login, perfil da pessoa, painel, conexões | tela | Seg 14 |
| `DESIGN.md`, regras do agente e skill `criar-tela` | doc | Seg 14 |
| Projeto Next.js com todas as rotas vazias e menu | tela | Ter 15 |
| Publicação na Vercel com prévia por pull request | dados | Ter 15 |
| Projeto no Supabase, tabelas e regras de acesso | dados | Ter 15 |
| Dados de exemplo: 5 abrigos e 20 animais | dados | Ter 15 |
| Cadastro e login com escolha do tipo de conta | tela | Qua 16 |
| Perfil do abrigo e lista de abrigos | tela | Qua 16 |
| Perfil da pessoa: o que busca e o que oferece | tela | Qua 16 |
| Painel: editar perfil e cadastrar animal com fotos | tela | Qua 16 |
| Lista e ficha de animais | tela | Qua 16 |
| Botão "Tenho interesse" e lista de conexões | tela | Qui 17 |
| Abrigo aceita ou recusa; contato liberado | tela | Qui 17 |
| Esqueleto das sugestões | tela | Qui 17 |
| Página inicial e Sobre | tela | Qui 17 |
| Testes automáticos dos quatro fluxos | teste | Qui 17 |
| Plano de negócio de uma página | doc | Qui 17 |
| Slides do pitch e ensaio | doc | Sex 18 |
| Revisão no celular, correções e README final | bug | Sex 18 |
| Avatar e clone de voz criados, com vídeo de teste (Seg 14) e vídeo final de cada um (Qui 17) | doc | Seg 14 e Qui 17 |

A coluna de dono não existe aqui de propósito: cada ticket recebe um responsável no próprio GitHub, conforme a divisão que os dois combinarem.

## Roteiro dia a dia

O exercício começa na sexta, 11 de dezembro, e a entrega é na sexta, 18. São seis dias úteis, com o fim de semana como reserva. Os dois primeiros dias não têm código do site: quem pesquisa e desenha antes refaz menos.

| Dia | Foco | Entrega que fecha o dia |
| --- | --- | --- |
| Sex 11 | Descoberta e preparação | Repositório, quadro, tabela de concorrentes, divisão combinada |
| Sáb 12 e Dom 13 | Reserva | Opcional: conversar com quem adotou ou ajuda em abrigo |
| Seg 14 | Diferencial e design | `DIFERENCIAL.md`, mockups aprovados, `DESIGN.md`, regras do agente |
| Ter 15 | Esqueleto | Site no ar com todas as rotas vazias, banco criado |
| Qua 16 | Cadastros | Login, perfil de abrigo, perfil de pessoa e animais funcionando |
| Qui 17 | Conexão e testes | Interesse e aceite funcionando, testes, plano de negócio |
| Sex 18 | Pitch e entrega | Correções, README, apresentação |

Todo dia começa com `/session-start` e 10 minutos de conversa entre os dois, e termina com `/session-end`.

### Sexta, 11: descoberta e preparação

- [ ] Criar contas: GitHub, Google (Antigravity e Stitch), Supabase, Vercel
- [ ] Instalar Antigravity, Node.js e Git
- [ ] Criar o repositório, proteger a `main`, criar o quadro
- [ ] Instalar os MCPs do GitHub e do Context7 e testar cada um
- [ ] Copiar as skills do HSaaS para `.agents/skills/`
- [ ] Visitar os concorrentes e montar a tabela em `docs/PESQUISA.md`
- [ ] Combinar a divisão do trabalho e os horários em comum
- [ ] Criar as skills `criar-ticket` e `encerrar-sessao`
- [ ] Pedir ao agente que crie as issues do backlog e revisar uma por uma

Aprendizado do dia: o que é repositório, issue, MCP e skill.

### Segunda, 14: diferencial e design

- [ ] Escolher a oportunidade e escrever a frase do diferencial
- [ ] Ajustar o mapa do site e as regras de negócio ao diferencial
- [ ] Escrever, para cada tela, um parágrafo descrevendo o que ela mostra
- [ ] Gerar os mockups no Stitch, versão celular e computador
- [ ] Trocar os mockups: cada um comenta as telas do outro
- [ ] Exportar as imagens para `docs/mockups/` e gerar o `docs/DESIGN.md` pelo MCP do Stitch
- [ ] Escrever as regras em `.agents/rules/` e criar a skill `criar-tela`
- [ ] Completar cada ticket de tela com o mockup e os critérios de aceite

* [ ] Cada um cria o avatar e o clone de voz e gera um vídeo de teste curto

Aprendizado do dia: descrever uma tela com precisão é metade do trabalho de construí-la.

### Terça, 15: esqueleto

- [ ] Criar o projeto Next.js com TypeScript e Tailwind e instalar o shadcn/ui
- [ ] Criar todas as rotas do mapa do site com um título e nada mais
- [ ] Montar cabeçalho, menu e rodapé
- [ ] Publicar na Vercel e abrir o site no celular
- [ ] Criar o projeto no Supabase e instalar o MCP dele
- [ ] Criar as tabelas e as regras de acesso; registrar em `docs/DATA-MODEL.md`
- [ ] Popular 5 abrigos e 20 animais de exemplo
- [ ] Instalar o Playwright, criar a skill `testar-fluxo` e ligar os testes ao GitHub Actions

Aprendizado do dia: primeiro pull request, primeira revisão, primeiro merge.

### Quarta, 16: cadastros

- [ ] Cadastro e login com escolha do tipo de conta
- [ ] Perfil do abrigo com o que ele precisa; lista de abrigos por cidade
- [ ] Perfil da pessoa com o que busca e o que oferece
- [ ] Painel: editar perfil e cadastrar animal com fotos
- [ ] Lista e ficha de animais
- [ ] Testar: um cria um abrigo com animais e o outro o encontra como pessoa

Aprendizado do dia: como a tela conversa com o banco e por que as regras de acesso importam.

### Quinta, 17: conexão e testes

- [ ] Botão "Tenho interesse" e lista de conexões enviadas e recebidas
- [ ] Abrigo aceita ou recusa; contato aparece só depois do aceite
- [ ] Esqueleto das sugestões, com dados de exemplo
- [ ] Página inicial e Sobre
- [ ] Testes automáticos dos quatro fluxos principais
- [ ] Escrever o plano de negócio e o rascunho dos slides

* [ ] Cada um gera o vídeo final com o avatar, de 1 a 2 minutos

Aprendizado do dia: regra de negócio vira código e precisa de teste.

### Sexta, 18: pitch e entrega

- [ ] Percorrer o site inteiro no celular e corrigir o que for grave
- [ ] Atualizar `Component Status.md` e escrever o README final
- [ ] Fechar os slides e ensaiar duas vezes, com cronômetro
- [ ] Apresentar: primeiro os dois vídeos com avatar, depois o pitch de 5 a 10 minutos com demonstração ao vivo e perguntas
- [ ] Retrospectiva: o que funcionou, o que travou, o que fariam diferente

Aprendizado do dia: pronto é o que foi testado, documentado e defendido.

## Testes e definição de pronto

Um ticket só vai para "Concluído" quando passa pelos sete itens abaixo. É a mesma regra do HSaaS: nenhuma tela marcada como pronta sem teste.

1. Todos os critérios de aceite do ticket conferidos, um por um.
2. A tela bate com o mockup.
3. Funciona no celular e no computador.
4. Estados de carregando, vazio e erro existem.
5. O fluxo foi testado na prévia da Vercel, não só no computador de quem fez.
6. O pull request foi aprovado pelo outro.
7. `Component Status.md` atualizado.

### Três níveis de teste

| Nível | Como | Quando |
| --- | --- | --- |
| Manual | Quem fez percorre a tela seguindo os critérios de aceite | Em todo ticket |
| Agente no navegador | A skill `testar-fluxo` abre o site, age como usuário, tira prints e relata | Antes de abrir o pull request de uma tela |
| Automático | Testes Playwright em `tests/`, rodando no GitHub Actions a cada pull request | Para os quatro fluxos principais |

### Os quatro fluxos que precisam de teste automático

1. Visitante abre a lista de abrigos, filtra por cidade, abre um perfil e a ficha de um animal.
2. Abrigo cria conta, preenche o perfil e cadastra um animal com foto.
3. Pessoa cria conta, diz o que busca e demonstra interesse; o abrigo vê o interesse; um terceiro usuário não vê.
4. Abrigo aceita o interesse e só então o contato aparece para os dois lados.

O terceiro e o quarto fluxos são os mais importantes: provam que os dados pessoais estão protegidos, e isso entra no pitch como argumento de confiança.

## Prompts prontos para o Antigravity

Os prompts abaixo são pontos de partida. O hábito a criar é sempre o mesmo: dizer o que ler, o que entregar e pedir o plano antes da execução.

### Pesquisa de referências

```
Pesquise na internet como três sites de adoção de animais apresentam a ficha
de um animal. Para cada um, registre em docs/PESQUISA.md: link, o que a ficha
mostra, o que funciona bem e o que falta. No fim, sugira os campos que a nossa
ficha deve ter. Não escreva código.
```

### Criar os tickets do backlog

```
Leia docs/SITEMAP.md e docs/Knowledge Base.md. Usando a skill criar-ticket e o
MCP do GitHub, crie uma issue para cada página do MVP, no modelo de
.github/ISSUE_TEMPLATE/ticket.md, com etiqueta "tela". Antes de criar, me
mostre a lista de títulos e critérios de aceite para eu aprovar.
```

### Descrição de tela para o Stitch

```
Tela "Ficha do animal" de um site de adoção, em português, para celular.
No topo, galeria de fotos deslizante. Abaixo: nome, espécie, porte, idade e
cidade em etiquetas. Depois a história do animal em texto, o nome de quem
cuida dele e um botão grande "Quero adotar" fixo no rodapé. Estilo acolhedor,
fundo claro, cantos arredondados, uma cor de destaque quente.
```

### Extrair o design

```
Use o MCP do Stitch para ler o projeto do site de adoção. Extraia paleta de
cores, tipografia, espaçamentos e os componentes que se repetem, e gere
docs/DESIGN.md. Não crie nenhum outro arquivo.
```

### Implementar uma tela

```
Implemente o ticket #12 (Ficha do animal) usando a skill criar-tela.
Leia o ticket, o mockup em docs/mockups/ficha-animal.png e docs/DESIGN.md.
Me apresente o plano e espere minha aprovação antes de alterar arquivos.
```

### Criar tabelas com segurança

```
Leia docs/DATA-MODEL.md. Usando o MCP do Supabase, proponha o SQL para criar
a tabela connections com as regras de acesso descritas: só quem pediu e
o abrigo envolvido podem ler. Me mostre o SQL e explique cada regra em
uma linha antes de executar.
```

### Testar um fluxo

```
Use a skill testar-fluxo. Abra a prévia deste pull request, crie uma conta de
teste, cadastre um animal com foto e confira se ele aparece na lista. Tire um
print de cada etapa e me diga o que passou e o que falhou. Não corrija nada
ainda.
```

### Entender o que foi feito

```
Explique o que este arquivo faz como se eu estivesse começando a programar.
Depois me faça três perguntas para conferir se eu entendi.
```

### Ensaiar o pitch

```
Leia docs/DIFERENCIAL.md e docs/PLANO-DE-NEGOCIO.md. Faça o papel de um
patrocinador cético do setor pet. Me faça as dez perguntas mais difíceis que
você faria antes de apoiar este projeto, uma de cada vez, e depois de cada
resposta minha diga o que ficou fraco. Não invente dados: se eu citar um
número sem fonte, cobre a fonte.
```

### Encerrar a sessão

```
/session-end
```

## Depois da semana

### Levar o projeto para o HSaaS

O projeto nasce fora do HSaaS e pode entrar depois como mais um aplicativo do monorepo, em `apps/`. Três cuidados desde o início mantêm esse caminho aberto:

- Mesma base técnica do HSaaS: Next.js e TypeScript.
- Mesmos nomes de documentos em `docs/`, para a pasta encaixar no vault sem renomear nada.
- Nenhuma chave ou endereço fixo no código; tudo em variáveis de ambiente.

Na hora do merge, o repositório entra com o histórico preservado e o acesso ao banco é adaptado ao padrão do monorepo. Isso é um ticket à parte, com plano de implementação.

### Patrocínio e eventos

O pitch da sexta, 18, já defende o patrocínio no papel. Para ele virar realidade no site, os próximos passos possíveis são:

- Página de apoiadores com logotipo e link
- Evento patrocinado em destaque na página inicial
- Relatório simples para o patrocinador: visitas ao evento e adoções ligadas a ele
- Perfil de ONG parceira, que organiza as feiras

Antes de aceitar o primeiro patrocínio, três pendências: passar a Vercel para o plano Pro, publicar termos de uso e política de privacidade, e definir quem modera o conteúdo.

### Evolução do aprendizado

- Semana 2: escolher duas páginas opcionais do mapa do site e repetir o ciclo completo sem ajuda
- Criar uma skill nova a partir de um problema que se repetiu na primeira semana
- Trocar os papéis: cada um pega o tipo de tarefa que evitou na primeira semana

## Fontes

- [Authoring Google Antigravity Skills](https://codelabs.developers.google.com/getting-started-with-antigravity-skills), Google Codelabs
- [Design para código com Antigravity e Stitch MCP](https://codelabs.developers.google.com/design-to-code-with-antigravity-stitch?hl=pt-br), Google Codelabs
- [Preços do Supabase](https://supabase.com/pricing)
- [Cães e gatos: 5 sites para encontrar animais para adoção](https://olhardigital.com.br/2025/02/15/internet-e-redes-sociais/caes-e-gatos-5-sites-para-voce-encontrar-animais-para-adocao/), Olhar Digital
- Estrutura de documentos, workflows e skills: repositório HSaaS (`docs/`, `.agents/workflows/`, `skills/`)

Os limites do plano gratuito do Antigravity, a regra de uso não comercial da Vercel e os endereços dos MCPs vieram de resultados de busca, sem abrir cada página oficial. Conferir antes de depender deles.
