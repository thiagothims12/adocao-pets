# Regras de Telas e Interface

- **Mockup obrigatório:** nenhuma tela pode ser implementada sem um mockup aprovado em `docs/mockups/` e sem um ticket correspondente.
- **Fidelidade ao Design:** seguir estritamente cores, tipografia, espaçamentos e padrões definidos em `docs/DESIGN.md` e rotas em `docs/SITEMAP.md`.
- **Mobile-first:** desenhar e implementar primeiro para celular e depois adaptar para telas maiores (desktop).
- **Reaproveitamento:** reutilizar componentes existentes em `components/` (e shadcn/ui) antes de criar novos componentes.
- **Acessibilidade e mídia:** toda imagem deve ter texto alternativo (`alt`) descritivo.
- **Estados obrigatórios:** toda tela que consome dados deve tratar os estados de **carregando**, **vazio** e **erro**.
