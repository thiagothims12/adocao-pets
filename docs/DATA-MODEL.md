# Modelo de Dados e Regras de Acesso (RLS) — SocialPet

> Documento oficial da **Issue #14** alinhado à [Knowledge Base](./Knowledge%20Base.md) e às regras em [`.agents/rules/20-dados.md`](../.agents/rules/20-dados.md).
> Script SQL executável em [`supabase/migrations/001_initial_schema.sql`](../supabase/migrations/001_initial_schema.sql).

## 1. Visão Geral das Tabelas e Políticas RLS

Todas as tabelas possuem **Row Level Security (RLS)** ativada no Supabase. Nenhuma tabela fica sem regras explícitas de acesso.

| Tabela | O que guarda | Quem pode ler (`SELECT`) | Quem pode escrever (`INSERT` / `UPDATE` / `DELETE`) |
| --- | --- | --- | --- |
| `profiles` | Tipo da conta (`shelter` ou `seeker`), nome, cidade, estado, foto e bio | Todos (público) | Somente o próprio dono (`auth.uid() = id`) |
| `shelters` | Bairro (nunca endereço completo), capacidade, necessidades (`adotantes`, `lar_temporario`, `voluntarios`, `doacoes`) e descrição | Todos (público) | Somente o abrigo dono (`account_type = 'shelter'`) |
| `seekers` | Espécie/porte que a pessoa busca e o que oferece (`adotar`, `lar_temporario`, `voluntariado`, `doacao`) | Todos (público) | Somente a pessoa dona (`account_type = 'seeker'`) |
| `animals` | Nome, espécie, porte, idade, descrição, tags de saúde, status (`disponivel`, `em_processo`, `adotado`) e `is_free = true` | Todos (público) | Somente o abrigo dono (`auth.uid() = shelter_id`) |
| `animal_photos` | URL da imagem, `alt_text` obrigatório e ordem na galeria | Todos (público) | Somente o abrigo dono do animal |
| `connections` | Pessoa, abrigo, animal (opcional), tipo de interesse, mensagem, confirmação 18+ (`is_adult_confirmed = true`) e status (`pendente`, `aceita`, `recusada`) | **Somente a pessoa solicitante e o abrigo envolvido** (terceiros nunca veem) | Pessoa cria como `pendente` (e pode cancelar pendente); **somente o abrigo aceita ou recusa** |
| `profile_contacts` | E-mail e WhatsApp de contato | **Somente o dono OU a outra parte quando existe uma conexão `aceita`** entre os dois | Somente o próprio dono (`auth.uid() = profile_id`) |

## 2. Garantias de Negócio Aplicadas no Banco (Servidor)

1. **Adoção sempre gratuita (Regra #1):** a coluna `animals.is_free` exige `CHECK (is_free = true)`.
2. **Cadastro de animal exclusivo de abrigo (Regra #3):** `animals.shelter_id` referencia `shelters(profile_id)`, cuja inserção exige `account_type = 'shelter'`.
3. **Maioridade 18+ validada no banco (Regra #7):** `connections.is_adult_confirmed` exige `CHECK (is_adult_confirmed = true)`.
4. **Privacidade de endereço (Regra #8):** `shelters` armazena apenas `neighborhood` (bairro) e a cidade/estado em `profiles`; não existe coluna de endereço completo.
5. **Liberação de contato somente após aceite (Regra #6):** `profile_contacts` bloqueia qualquer leitura de e-mail/WhatsApp por terceiros ou por conexões `pendente`/`recusada`. Apenas quando `connections.status = 'aceita'` a outra parte passa a conseguir ler o contato.
6. **Acessibilidade obrigatória:** `animal_photos.alt_text` exige no mínimo 3 caracteres não vazios.

## 3. Storage de Imagens (`pet-photos`)

- **Bucket:** `pet-photos` (leitura pública para exibição nas telas).
- **Limite rígido no servidor:** `2097152` bytes (**2 MB**).
- **Formatos permitidos:** `image/jpeg`, `image/png` e `image/webp`.
- **Segurança de escrita:** cada usuário autenticado só pode enviar, alterar ou apagar arquivos dentro da sua própria pasta (`{auth.uid()}/arquivo.jpg`).

## 4. Como Aplicar no Projeto de Teste (`socialpet-dev`)

1. Acesse o painel do Supabase no projeto **`socialpet-dev`**.
2. Abra **SQL Editor → New query**.
3. Copie e cole todo o conteúdo de `supabase/migrations/001_initial_schema.sql` e clique em **Run**.
4. Confira em **Table Editor** se as 7 tabelas aparecem com o cadeado de **RLS enabled**, e em **Storage** se o bucket **`pet-photos`** foi criado com limite de 2 MB.
5. Em **Project Settings → API**, copie a **Project URL** e a chave pública **anon** para o arquivo local `.env.local` (ignorado pelo Git) e envie em mensagem privada para configurar na Vercel.
