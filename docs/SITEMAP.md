# Mapa do Site (Sitemap) — MVP

Este mapa organiza as rotas do **adocao-pets** para a entrega de sexta (18/12/2026), alinhado ao diferencial em [DIFERENCIAL.md](./DIFERENCIAL.md) e à divisão de pastas em [DIVISAO-TRABALHO.md](./DIVISAO-TRABALHO.md).

## Páginas do MVP

| Página | Rota | O que faz | Responsável | Meta para 18/12 |
| --- | --- | --- | --- | --- |
| **Início** | `/` | Explica a proposta em segundos (conexão abrigo ↔ pessoa) e destaca os dois botões: **"Sou um abrigo"** e **"Quero adotar ou ajudar"** | Thiago | Funcionando |
| **Cadastro e Login** | `/entrar` | Cria conta / faz login e escolhe o tipo de perfil (`abrigo` ou `pessoa`) | Elisama | Funcionando |
| **Abrigos** | `/abrigos` | Lista de abrigos com filtro por cidade e destaque das necessidades | Elisama | Funcionando |
| **Perfil do Abrigo** | `/abrigos/[id]` | Bairro/cidade (sem endereço completo), animais do abrigo e o que precisa (adotantes, lar temporário, voluntários, doações) | Elisama | Funcionando |
| **Animais** | `/animais` | Lista de cães e gatos disponíveis com filtros (cidade, espécie, porte) | Thiago | Funcionando |
| **Ficha do Animal** | `/animais/[id]` | Galeria de fotos, tags de saúde/convivência, história, vínculo com o abrigo e botão **"Tenho interesse"** | Thiago | Funcionando |
| **Perfil da Pessoa** | `/pessoas/[id]` | Cidade, o que busca (espécie, porte) e o que oferece (adotar, lar temporário, voluntariado, doação) | Thiago | Funcionando |
| **Meu Painel** | `/painel` | Editar próprio perfil; se for abrigo, cadastrar e gerenciar seus animais e fotos (até 2 MB) | Elisama | Funcionando |
| **Conexões** | `/conexoes` | Envio de interesse com confirmação 18+ (Thiago), lista de interesses enviados/recebidos, aceite/recusa pelo abrigo com liberação de contato (Elisama) | Thiago & Elisama | Versão simples |
| **Sugestões** | dentro de `/conexoes` | Bloco mostrando abrigos e animais compatíveis com o que a pessoa busca | Elisama | Esqueleto |
| **Sobre** | `/sobre` | Como funciona, regras de adoção gratuita, alerta contra golpes (ex.: taxa de frete) e quem faz | Thiago | Funcionando |

> **"Esqueleto"** significa que a rota/seção existe com o layout do mockup e dados de exemplo, mesmo sem cálculo automático completo.

## Estrutura Sugerida de Pastas (para evitar conflitos)

- `app/(publico)/` — rotas públicas (`/`, `/sobre`, `/animais`, `/animais/[id]`, `/pessoas/[id]`) — foco principal do **Thiago**
- `app/(conta)/` — autenticação e gestão de abrigo (`/entrar`, `/painel`, `/abrigos`, `/abrigos/[id]`) — foco principal da **Elisama**
- `app/conexoes/` — combinada por tickets separados (envio vs. aceite/sugestões)

## O que fica para depois do MVP (Backlog Pós-Semana)

- Feed de **Histórias** de quem adotou (inspirado na prova social do MiauMundo)
- **Eventos de adoção** com espaço para marca patrocinadora e mapa (OpenStreetMap/Leaflet)
- **Blog** com dicas e quiz educativo de adoção responsável
- **Animais perdidos e encontrados**
- **Mapa dos abrigos**
- **Painel de moderação** para denúncias
- Página **`/pitch`** com apresentação integrada no site
