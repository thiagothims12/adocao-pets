# Diferencial — Projeto SocialPet (`adocao-pets`)

## Frase do Diferencial

> **Para abrigos e pessoas que querem adotar ou ajudar**, que **perdem tempo em formulários soltos ou contatos expostos sem saber se há compatibilidade**, nosso site é **uma rede de conexão direta entre o que o abrigo precisa e o que a pessoa oferece**. Diferente de **Adote Petz e Amigo Não se Compra**, ele **dá perfil estruturado aos dois lados (adoção, lar temporário, voluntariado e doações) e só libera o contato após o aceite do abrigo**.

---

## Evidências da Pesquisa ([PESQUISA.md](./PESQUISA.md))

A análise comparativa de **6 plataformas** (`Adote Petz`, `Amigo Não se Compra`, `Instituto Ampara Animal`, `Adopets`, `melhoramigo.ai` e `I Love You, Pet`) mostrou três lacunas claras no mercado brasileiro:

1. **Perfil estruturado de quem adota e ajuda está quase ausente:**
   - **Adote Petz** não cria um perfil reutilizável: exige preencher um formulário (`/quiz`) de 9 etapas a cada interesse e aguardar até 48h.
   - **Amigo Não se Compra** coleta apenas dados básicos de contato no `/cadastro`, sem estruturar o que a pessoa busca ou oferece.
   - **Instituto Ampara Animal** usa um formulário genérico único (`/adote/`) onde é preciso digitar novamente o nome do pet.
   - **melhoramigo.ai** usava chat temporário focado apenas em cães e encerrou a operação interativa em 31/07/2026.
2. **Perfil gratuito de abrigo mostrando o que precisa hoje falta no Brasil:**
   - No **Adote Petz**, a página `/ongs-parceiras` lista apenas em qual loja Petz a ONG atua, sem espaço para necessidades reais.
   - No **Amigo Não se Compra**, perfis de ONGs e pessoas físicas ficam misturados como divulgadores genéricos.
   - A **Adopets** possui gestão completa para abrigos, mas foca o mercado internacional (EUA/Canadá/Nova Zelândia), em inglês e com modelo B2B fechado.
3. **Exposição de contato vs. opacidade:**
   - Sites de anúncio direto expõem contato antes de qualquer triagem; vitrines grandes jogam para formulários longos sem visibilidade.
   - Liberar o contato apenas depois do aceite do abrigo equilibra **agilidade na conexão** com **proteção de dados pessoais**.

*(Pendente de complemento opcional: registrar 2 a 3 conversas reais na seção 4 de `docs/PESQUISA.md` para reforçar o pitch com falas reais de adotantes e abrigos.)*

---

## O que do MVP prova o diferencial

1. **Perfil do Abrigo (`/abrigos/[id]`):** mostra bairro/cidade (sem expor endereço completo), os animais disponíveis e **o que o abrigo precisa** (adotantes, lar temporário, voluntários ou doações).
2. **Perfil da Pessoa (`/pessoas/[id]`):** mostra cidade, **o que busca** (espécie, porte) e **o que oferece** (adotar, ser lar temporário, voluntariado, doação).
3. **Fluxo de Conexão com Privacidade (`/conexoes`):**
   - A pessoa clica em **"Tenho interesse"** e confirma ter 18 anos ou mais.
   - Um terceiro usuário não consegue ver a conexão nem os dados privados de contato (protegido por RLS no Supabase).
   - O contato entre os dois lados **só aparece depois que o abrigo aceita** o pedido.
4. **Prova técnica no pitch:** os testes automáticos E2E (Playwright, fluxos 3 e 4) comprovam em execução real que os dados de contato permanecem protegidos até o aceite.
