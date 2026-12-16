# Project Memory — Projeto SocialPet

**Última atualização:** 2026-12-15 (fim de sessão — MVP integrado em produção, entrevistas registradas e vídeo do Thiago gerado no Google Flow)
**Prazo final combinado:** Sexta-feira, **18/12/2026** (com meta interna de ensaio antes da banca)
**Status atual:** Todo o MVP (Lado A + Lado B + extras de marca e interatividade) está mesclado na `main` até o **PR #60**, publicado na Vercel Hobby (`https://adocao-pets-olive.vercel.app/`), conectado ao Supabase populado (`#14` e `#15`) e validado no Playwright + GitHub Actions.

## Onde paramos
- **Mesclados na `main` (até PR #60):**
  - **Base, dados e entrega:** documentação, mockups (`#1`, `#2`, `#30`), schema + RLS + Storage 2 MB (`#32` / `#14`), seed de 5 abrigos e 20 animais (`#37` / `#15`), plano de negócio (`#39` / `#26`), pitch `/pitch` (`#40` / `#27`) e 2 entrevistas reais com adotantes em `docs/PESQUISA.md` (`#59` / `#3`).
  - **Lado A + Lado B completos:** `/` e `/sobre` (`#34` / `#24`), `/animais` e `/animais/[id]` (`#35` / `#20`), `/pessoas/[id]` (`#36` / `#18`), `/conexoes` envio 18+ (`#38` / `#21`), `/entrar` (`#42` / `#16`), `/abrigos` e `/abrigos/[id]` (`#44` / `#17`), `/painel` (`#45` / `#19`), aceite/recusa com RLS + sugestões em `/conexoes` (`#48` / `#22`, `#23`) e testes E2E Playwright dos 4 fluxos (`#41`, `#46`, `#49`).
  - **Correções de autenticação, E2E em produção e marca (`#28`, `#27`, `#29`):**
    - Redirecionamento de confirmação de e-mail para URL atual (`#50`), fluxo completo "Esqueci minha senha" (`#51`) e 5 correções pós-teste E2E em produção (`#52`: formatação de tags de saúde, links de sugestões por espécie, `whitespace-nowrap` em `/entrar`, refresh de token em `/conexoes` e mensagem amigável quando abrigo tenta aplicar).
    - Novo logo vetorial + favicon SVG (`#55`), mockup e motion 3D de abertura do logo na página inicial (`#56`, `#57`), Espaço Pet `/diversao` + animações globais de clique (`#53`, `#54`) e pop-up `AdoptMePopup` ("Me adote!") na Home (`#60`).
    - Atualização do `/pitch`, `docs/PITCH.md` e roteiros (`docs/ROTEIRO-VIDEO-THIAGO.md` e `docs/ROTEIRO-VIDEO-ELISAMA.md`) para 8 blocos no Google Flow (`#58`).
- **Vídeo individual do Thiago (`#29`):**
  - Cena `Untitled Scene 12-15 15:30:58` concluída no Google Flow com **8 blocos contínuos (`01:20:00` / 80s)** mantendo visual uniforme (blazer preto sobre camiseta preta no escritório), salva com `570 créditos` restantes e baixada localmente em `videos/Thiago-Apresentacao-SocialPet-Flow-80s.mp4` (arquivo local, fora do Git).

## Próximos passos (Issues abertas: `#25`, `#27`, `#28`, `#29`)
1. **Vídeos finais e links no `README.md` (`#29` e `#28`):** gerar o vídeo individual da Elisama usando `docs/ROTEIRO-VIDEO-ELISAMA.md`, hospedar ambos (ex.: Google Drive ou YouTube não listado) e incluir os links no `README.md`.
2. **Conferência final no celular em produção (`#28`):** validar visualmente a Home com o pop-up `AdoptMePopup` (`#60`) em dispositivo móvel e desktop após a última publicação na Vercel.
3. **Ensaio do pitch em dupla (`#27`):** fazer ensaio cronometrado de 5–10 min usando `/pitch`, `docs/PLANO-DE-NEGOCIO.md` e demonstração ao vivo no site publicado.
4. **Fechamento do Kanban (`#25`, `#27`, `#28`, `#29`):** revisar o PR de fechamento desta sessão e encerrar as issues restantes assim que os itens acima forem validados.
