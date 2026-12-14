---
name: encerrar-sessao
description: Fecha uma sessão de trabalho atualizando Component Status.md, Knowledge Base.md (se aplicável), Project Memory.md e criando a nota do dia em docs/Diario/. Usar no fim de cada sessão ou ao rodar /session-end.
---

# Encerrar Sessão

## Passos
1. Verificar `git status` e confirmar em qual branch o trabalho está.
2. Conferir se alguma tela mudou de status — nunca marcar como **Pronta** sem teste em celular/computador e prévia da Vercel aprovada. Atualizar `docs/Component Status.md` se aplicável.
3. Atualizar `docs/Project Memory.md` com onde paramos e os próximos passos exatos.
4. Criar a nota do dia em `docs/Diario/AAAA-MM-DD - Resumo.md` listando:
   - Participantes e branch
   - O que foi feito
   - Dúvidas, bloqueios ou pendências para a próxima sessão
5. Lembrar a dupla de atualizar os cards no Kanban do GitHub e abrir/revisar o Pull Request pendente.
