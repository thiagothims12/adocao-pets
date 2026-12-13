---
name: testar-fluxo
description: Abre o site (local ou prévia da Vercel), percorre um fluxo como usuário real em celular e desktop, coleta evidências e relata o que passou e o que falhou. Usar antes de abrir um Pull Request de tela ou validar um fluxo E2E.
---

# Testar Fluxo

## Passos
1. Identificar a URL alvo (local ou prévia da Vercel do PR) e os critérios de aceite do ticket.
2. Percorrer o fluxo completo como usuário real (visitante, pessoa ou abrigo) em viewport desktop e mobile (~390px).
3. Verificar obrigatoriamente:
   - Fidelidade ao mockup aprovado em `docs/mockups/`
   - Ausência de quebra ou scroll horizontal no celular
   - Funcionamento dos estados de carregando, vazio e erro
   - Regras de privacidade (ex.: endereço completo do abrigo oculto; contato liberado apenas após aceite)
4. Registrar passo a passo o que **passou** e o que **falhou** (com prints quando aplicável).
5. Não corrigir código automaticamente sem antes relatar as falhas e aprovar o plano de correção.
