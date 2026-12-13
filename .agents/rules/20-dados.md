# Regras de Dados, Segurança e Privacidade

- **Row Level Security (RLS):** toda tabela no Supabase deve possuir políticas explícitas de RLS documentadas em `docs/DATA-MODEL.md`. Nenhuma tabela fica sem regras de acesso.
- **Proteção de contato e privacidade:**
  - Guardar o mínimo de dados pessoais (nome, e-mail, cidade). Do abrigo, exibir bairro e cidade, nunca endereço completo.
  - O contato entre pessoa e abrigo só é liberado depois que o abrigo aceita a conexão (`connections`).
  - Quem demonstra interesse precisa confirmar ter 18 anos ou mais.
- **Validação no servidor:** validar todo formulário e entrada de dados no servidor, nunca apenas no cliente.
- **Upload de imagens:** aceitar apenas imagens de até **2 MB** e comprimir/validar antes do envio.
- **Segredos:** nunca escrever chaves, tokens ou senhas no código-fonte ou no repositório. Usar `.env.local` (listado no `.gitignore`) e variáveis de ambiente na Vercel. O MCP do Supabase deve apontar apenas para o projeto de teste.
