# Guia de Setup Inicial e Fluxo Git — Elisama

> Há também uma versão formatada para envio em PDF em [Guia_Git_e_GitHub_SocialPet.pdf](./Guia_Git_e_GitHub_SocialPet.pdf).

## 1. Preparação única no seu computador

1. **Conta no GitHub:** crie ou acesse sua conta gratuita em `https://github.com` e envie seu nome de usuário para o Thiago.
2. **Aceitar o convite:** quando o Thiago te adicionar como colaboradora no repositório `adocao-pets`, aceite o convite no e-mail ou nas notificações do GitHub.
3. **Instalar o Git para Windows:** baixe em `https://git-scm.com/downloads/win` e instale mantendo as opções padrão.
4. **Configurar seu nome e e-mail (uma vez só):**
   ```powershell
   git config --global user.name "Elisama"
   git config --global user.email "seu-email-do-github@exemplo.com"
   ```
5. **Clonar o repositório:** abra o terminal na pasta onde deseja guardar o projeto e rode:
   ```powershell
   git clone https://github.com/USUARIO-DO-THIAGO/adocao-pets.git
   ```
   Em seguida, abra a pasta `adocao-pets` no **Antigravity**. Todas as regras (`GEMINI.md`, `.agents/rules/`) e documentos (`docs/`) já estarão carregados.

## 2. Ciclo de trabalho por ticket

1. Pegar a versão mais recente da `main`:
   ```powershell
   git checkout main
   git pull
   ```
2. Criar a branch do ticket (nunca editar direto na `main`):
   ```powershell
   git checkout -b feat/12-nome-da-tarefa
   ```
3. Trabalhar com o Antigravity (sempre pedindo o plano antes do código) e testar no celular e computador.
4. Salvar os commits na sua branch:
   ```powershell
   git add .
   git commit -m "feat(area): descricao curta"
   ```
5. Enviar para o GitHub e abrir o Pull Request citando `Closes #12`:
   ```powershell
   git push -u origin feat/12-nome-da-tarefa
   ```
6. Avisar o Thiago para revisar o Pull Request e aprovar na prévia da Vercel.
