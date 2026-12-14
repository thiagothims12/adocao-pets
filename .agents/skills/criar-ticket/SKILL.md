---
name: criar-ticket
description: Recebe uma ideia ou item do mapa do site, escreve o ticket no modelo do projeto e cria a issue no GitHub (via gh CLI ou MCP do GitHub). Usar quando o pedido for criar um novo ticket, issue ou tarefa do backlog.
---

# Criar Ticket

## Passos
1. Ler `.github/ISSUE_TEMPLATE/ticket.md`, `docs/SITEMAP.md` e `docs/Knowledge Base.md`.
2. Estruturar o ticket com:
   - **O que precisa existir:** uma frase clara do ponto de vista de quem usa o site.
   - **Por quê:** qual problema real resolve.
   - **Critérios de aceite:** lista objetiva em checkboxes, incluindo obrigatoriamente `- [ ] Funciona no celular`.
   - **Referências:** mockup em `docs/mockups/...` e item correspondente de `docs/Knowledge Base.md`.
   - **Fora do escopo:** o que este ticket não inclui.
3. Escolher a etiqueta correta: `tela`, `dados`, `doc`, `teste`, `bug` (e `opcional` se não for do MVP).
4. **Antes de criar a issue no GitHub**, mostrar título, corpo e etiqueta para o usuário aprovar.
5. Após aprovação, criar a issue via MCP do GitHub ou `gh issue create` e informar o link gerado.
