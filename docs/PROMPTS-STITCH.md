# Prompts Prontos para o Stitch (Mockups do MVP)

Use estes prompts diretamente em **[stitch.withgoogle.com](https://stitch.withgoogle.com)** para gerar os mockups em **celular** e **computador**. Depois de gerar e revisar em dupla, salve as imagens aprovadas em `docs/mockups/`.

> **Identidade visual aplicada (adaptada do MiauMundo para `docs/DESIGN.md`):**
> Fundo creme `#FFFDF7`, blocos de destaque pêssego `#FFF4E8`, cards brancos com borda sutil `#E8E1D9` e cantos arredondados suaves, texto escuro `#1F1A38`, botão principal coral `#FF6B4A`, ação secundária teal `#15B8A6`, tipografia amigável e moderna (`Fredoka` nos títulos + `Plus Jakarta Sans` no texto), ícones lineares limpos (sem emojis excessivos).

---

## Telas do Thiago (Lado A)

### 1. Página Inicial (`/`) — Celular e Desktop
```text
Crie a página inicial de uma rede social brasileira de adoção de animais chamada "Adoção Pets", em português do Brasil, versão celular e desktop.
Estilo acolhedor, profissional e limpo: fundo creme claro (#FFFDF7), seções alternadas em pêssego bem suave (#FFF4E8), títulos amigáveis arredondados em roxo escuro (#1F1A38), cards brancos com borda fina e cantos arredondados, ícones lineares minimalistas (sem emojis).
Cabeçalho simples em 1 linha com logotipo de pata/casa, links "Animais", "Abrigos", "Sobre" e botão "Entrar".
Na dobra principal (Hero): título explicando em uma frase que conectamos abrigos (o que têm e o que precisam) a pessoas (o que buscam e o que oferecem), com dois botões grandes lado a lado: botão primário coral (#FF6B4A) "Quero adotar ou ajudar" e botão secundário teal (#15B8A6) "Sou um abrigo".
Abaixo: seção "Como funciona em 3 passos" (1. Abrigo publica animais e necessidades; 2. Pessoa mostra o que busca e oferece; 3. Contato só abre após aceite do abrigo), seguida de 3 cards de animais em destaque e um banner discreto de "Adoção 100% gratuita e segura".
Rodapé escuro (#1F1A38) com links institucionais e alerta contra golpes.
```

### 2. Lista de Animais (`/animais`) — Celular e Desktop
```text
Crie a tela "Animais para adoção" de um site brasileiro de adoção de cães e gatos, em português do Brasil, versão celular e desktop.
Mesmo estilo acolhedor e limpo: fundo #FFFDF7, texto #1F1A38, botões #FF6B4A, cards brancos com borda fina e cantos arredondados, sem emojis.
Topo com título "Encontre um novo amigo" e barra de filtros simples em linha (ou gaveta no celular): Cidade, Espécie (Cão / Gato) e Porte (Pequeno / Médio / Grande).
Grade de cards de animais (1 coluna no celular, 3 colunas no desktop): foto em destaque 4:3, badge discreto de espécie/porte, nome do animal, idade aproximada, cidade/bairro, nome clicável do abrigo responsável e botão "Ver ficha".
Inclua também um exemplo pequeno do estado vazio ("Nenhum animal encontrado com esses filtros" + botão "Limpar filtros").
```

### 3. Ficha do Animal (`/animais/[id]`) — Celular e Desktop
```text
Crie a tela "Ficha do animal" de um site brasileiro de adoção responsável, em português do Brasil, versão celular e desktop.
Fundo #FFFDF7, cards brancos com borda sutil #E8E1D9, títulos em #1F1A38, CTA principal em coral #FF6B4A e selo teal #15B8A6.
No celular: galeria de fotos deslizante no topo com 3 bolinhas indicadoras. Abaixo: nome do animal, tags limpas de Espécie, Porte, Idade, Sexo e Cidade/Bairro, além de tags de saúde e convivência (Castrado, Vacinado, Sociável com crianças, Bom para apartamento).
Bloco "Sobre o animal" com história curta.
Card do abrigo responsável clicável (mostrando nome do abrigo, bairro/cidade — sem endereço completo — e o que o abrigo precisa hoje, ex.: "Precisa de lar temporário e ração").
Botão grande fixo no rodapé do celular (e destacado no card lateral do desktop): "Tenho interesse" em coral #FF6B4A, com nota discreta abaixo: "Exige confirmação de 18+ anos. Seu contato só aparece após aceite do abrigo."
```

### 4. Perfil da Pessoa (`/pessoas/[id]`) — Celular e Desktop
```text
Crie a tela "Perfil da pessoa" de uma rede social brasileira de adoção e voluntariado animal, em português do Brasil, versão celular e desktop.
Fundo #FFFDF7, cards brancos com borda sutil, texto #1F1A38, destaques coral #FF6B4A e teal #15B8A6.
Cabeçalho do perfil com avatar circular, nome da pessoa, cidade/UF e apresentação curta (sem expor e-mail ou telefone publicamente).
Dois blocos principais bem claros lado a lado (empilhados no celular):
1. "O que busca": tags limpas com espécie desejada, porte e perfil de convivência.
2. "Como quer ajudar (o que oferece)": badges indicando Adotar, Lar temporário, Voluntariado ou Doação de itens.
Abaixo, aviso discreto de privacidade mostrando que dados de contato ficam protegidos até o aceite mútuo com um abrigo.
```

---

## Telas da Elisama (Lado B — para combinarem depois no Stitch)

### 5. Cadastro e Login (`/entrar`)
```text
Crie a tela "Entrar ou criar conta" de um site brasileiro de adoção animal, em português do Brasil, celular e desktop.
Card centralizado branco sobre fundo #FFFDF7 com abas "Entrar" e "Criar conta". No cadastro, destaque dois cartões grandes de escolha obrigatória do tipo de conta: "Quero adotar ou ajudar (Pessoa)" e "Represento um abrigo (Abrigo/ONG)", seguidos de campos simples (Nome, E-mail, Cidade, Senha) e botão principal coral #FF6B4A.
```

### 6. Lista de Abrigos (`/abrigos`) e Perfil do Abrigo (`/abrigos/[id]`)
```text
Crie as telas de Abrigos em português do Brasil (fundo #FFFDF7, cards brancos com borda fina, coral #FF6B4A e teal #15B8A6):
- Lista (/abrigos): filtro por cidade e cards de abrigos mostrando nome, bairro/cidade e tags do que o abrigo precisa hoje (Adotantes, Lar temporário, Voluntários, Doações).
- Perfil (/abrigos/[id]): cabeçalho do abrigo (apenas bairro e cidade, nunca endereço completo), resumo das necessidades atuais com botão "Tenho interesse em ajudar", e grade com os animais cadastrados por esse abrigo.
```

### 7. Meu Painel (`/painel`) e Conexões (`/conexoes`)
```text
Crie as telas autenticadas em português do Brasil (fundo #FFFDF7, cards limpos shadcn/ui, coral #FF6B4A e teal #15B8A6):
- Meu Painel (/painel): editar dados do próprio perfil; se for abrigo, formulário para cadastrar animal com upload de fotos (aviso de limite 2 MB por foto) e lista dos animais já publicados.
- Conexões (/conexoes): abas "Interesses enviados/recebidos" com status (Aguardando, Aceito, Recusado), botões "Aceitar" (teal) e "Recusar" para o abrigo, card de contato liberado apenas quando o status for "Aceito", e uma seção inferior "Sugestões para você" com 3 cards de animais/abrigos compatíveis.
```
