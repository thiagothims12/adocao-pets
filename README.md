# adocao-pets — Rede Social de Adoção de Animais (Projeto SocialPet)

Mini rede social que conecta **abrigos** (o que têm e o que precisam) a **pessoas** (o que buscam e o que oferecem: adoção, lar temporário, voluntariado e doações), desenvolvida com ferramentas 100% gratuitas.

- **Dupla:** Thiago Marque Soares e Elisama
- **Período do exercício:** 11/12/2026 a 18/12/2026
- **Site publicado (Vercel Hobby):** https://adocao-pets-olive.vercel.app/

## Stack (100% gratuita)
- **Frontend:** Next.js, TypeScript, Tailwind CSS, shadcn/ui
- **Banco, Autenticação e Storage:** Supabase (plano gratuito com RLS obrigatório)
- **Hospedagem:** Vercel Hobby (prévia automática por Pull Request)
- **Testes E2E:** Playwright + GitHub Actions
- **Design/Mockups:** Stitch (`docs/mockups/` e `docs/DESIGN.md`)

## Documentação do Projeto
- [Briefing completo](./Exercicio%20rede%20social%20de%20adocao%20de%20animais.md)
- [Memória do Projeto (`Project Memory`)](./docs/Project%20Memory.md)
- [Divisão de Trabalho](./docs/DIVISAO-TRABALHO.md)
- [Pesquisa de Concorrentes e Referências](./docs/PESQUISA.md)
- [Guia Git e GitHub para a Dupla (Markdown)](./docs/GUIA-ELISAMA.md) | [Versão PDF](./docs/Guia_Git_e_GitHub_SocialPet.pdf)

## Como rodar o projeto (após setup do Next.js)
1. Clonar o repositório:
   ```bash
   git clone https://github.com/thiagothims12/adocao-pets.git
   cd adocao-pets
   ```
2. Instalar dependências:
   ```bash
   npm install
   ```
3. Configurar `.env.local` a partir do modelo `.env.example` (nunca enviar chaves ao GitHub).
4. Iniciar servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

## Vídeos de Apresentação com Avatar de IA (Google Flow / HeyGen)
> *Aviso de transparência: os vídeos individuais de apresentação abaixo foram gerados com auxílio de inteligência artificial.*

- **Thiago:** [Assistir no Google Drive (Google Flow, 1m20s)](https://drive.google.com/file/d/1TSYs0xPFkKPS5hEXA5d-qcX0Brw91K8P/view?usp=sharing)
- **Elisama:** [Assistir no HeyGen](https://app.heygen.com/videos/conhe-a-o-ado-o-pets-por-elisama-alves-fd239126ab1140d8a2573ecb65c95164)
