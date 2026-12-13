# Regras de Git e Colaboração em Dupla

- **Proteção da `main`:** nunca fazer commit ou push direto na branch `main`. Todo trabalho entra via Pull Request revisado pelo outro integrante da dupla e com testes verdes.
- **Uma branch por ticket:** criar a branch a partir da `main` atualizada (`git pull`), nomeada com o número do ticket (ex.: `feat/12-ficha-do-animal`).
- **Commits pequenos e padronizados:** usar formato convencional `tipo(área): descrição` (ex.: `feat(animais): adiciona galeria de fotos`).
- **Pull Requests pequenos e rastreáveis:** citar o ticket no PR (ex.: `Closes #12`). Se um PR passar de um dia aberto, quebrar a tarefa.
- **Prevenção de conflitos:** arquivos compartilhados (layout geral, `docs/DESIGN.md`, tabelas do banco, `components/ui`) só devem ser alterados em ticket próprio combinado antes.
