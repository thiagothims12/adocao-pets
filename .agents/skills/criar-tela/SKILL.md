---
name: criar-tela
description: Cria ou altera uma página do site de adoção a partir de um ticket aprovado. Usar quando o pedido for implementar, montar ou ajustar uma tela, página ou componente visual.
---

# Criar Tela

## Antes de escrever código
1. Ler o ticket indicado e seus critérios de aceite.
2. Abrir o mockup correspondente em `docs/mockups/`. Se não houver mockup aprovado, parar e pedir para gerar/aprovar antes.
3. Ler `docs/DESIGN.md` e `docs/SITEMAP.md`.
4. Apresentar um plano curto: arquivos que serão criados ou alterados, componentes de `components/` reaproveitados, dados necessários. Esperar aprovação do usuário.

## Ao implementar
- Começar pelo layout de celular (`360px–390px`) e depois adaptar para telas maiores.
- Reaproveitar componentes de `components/` e `shadcn/ui` antes de criar novos.
- Usar ícones `lucide-react` (evitar emojis na interface).
- Toda imagem deve ter texto alternativo (`alt`).
- Implementar estados obrigatórios: **carregando**, **vazio** e **erro**.
- Não alterar arquivos fora da pasta da página sem avisar.

## Antes de encerrar
1. Rodar o projeto e verificar a página no celular e no desktop.
2. Conferir cada critério de aceite do ticket, um por um.
3. Atualizar `docs/Component Status.md`.
4. Resumir o que foi feito e o que ficou pendente.

## Não fazer
- Não inventar cores ou fontes fora do `docs/DESIGN.md`.
- Não criar tabela nova no banco neste ticket: mudanças de banco pertencem a ticket próprio.
