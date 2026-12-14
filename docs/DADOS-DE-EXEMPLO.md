# Dados de Exemplo (Seed) — Issue #15

Script idempotente localizado em [`supabase/seed.sql`](../supabase/seed.sql) para popular o banco de teste (`socialpet-dev`) durante o desenvolvimento e a demonstração do MVP.

## O que é inserido

- **5 abrigos brasileiros** (com bairro e cidade apenas, respeitando a privacidade da Knowledge Base):
  1. **Abrigo Patinhas do Bem** — Tatuapé, São Paulo/SP
  2. **Casa do Ronrom Felino** — Tijuca, Rio de Janeiro/RJ
  3. **Projeto Focinho Esperança** — Savassi, Belo Horizonte/MG
  4. **Santuário Amigo Araucária** — Batel, Curitiba/PR
  5. **Instituto Patas ao Sol** — Boa Viagem, Recife/PE
- **20 animais disponíveis para adoção gratuita** (`is_free = true`, 4 por abrigo):
  - **10 cães** com fotos reais da API pública gratuita **Dog CEO** (`images.dog.ceo`)
  - **10 gatos** com fotos reais da API pública gratuita **The Cat API** (`cdn2.thecatapi.com`)
  - Todas as 20 imagens possuem `alt_text` descritivo em português.
- **1 pessoa de exemplo** (*Camila Oliveira*, São Paulo/SP) e **2 conexões de exemplo** (1 `aceita` e 1 `pendente`, ambas com confirmação 18+ ativa).

## Como executar no Supabase

1. Certifique-se de já ter rodado `supabase/migrations/001_initial_schema.sql`.
2. No painel do Supabase, abra **SQL Editor → + New query**.
3. Cole o conteúdo de `supabase/seed.sql` e clique em **Run**.
4. Confira em **Table Editor**: `shelters` terá **5 linhas**, `animals` terá **20 linhas** e `animal_photos` terá **20 linhas**.
