# Design System (`DESIGN.md`) — Projeto SocialPet

Base visual inspirada no tom acolhedor do **MiauMundo**, adaptada para um padrão **profissional, acessível e consistente** usando **Tailwind CSS + shadcn/ui + Lucide Icons** (sem excesso de bordas pesadas ou emojis na interface).

---

## 1. Princípios Visuais

1. **Acolhedor, mas confiável:** cores quentes e humanas combinadas com tipografia clara e layout limpo para transmitir credibilidade a abrigos, adotantes e patrocinadores.
2. **Mobile-first real:** projetar primeiro para telas de `360px–390px` (botões com boa área de toque `>= 44px`, zero scroll horizontal, formulários confortáveis) e depois expandir para desktop (`max-w-6xl`).
3. **Sem poluição visual:** substituir bordas pretas de `3px` e sombras duras de `6px` por bordas sutis (`1px`) e sombras suaves (`shadow-sm` / `shadow-md`).
4. **Ícones vetoriais consistentes:** usar `lucide-react` em toda a navegação, badges e botões — evitar emojis no UI.
5. **Acessibilidade:** toda foto com texto alternativo (`alt`), contraste mínimo AA e foco visível em inputs/botões.

---

## 2. Paleta de Cores

| Token | Hex | Uso principal |
| --- | --- | --- |
| `--bg` | `#FFFDF7` | Fundo principal das páginas (creme claro) |
| `--bg-alt` | `#FFF4E8` | Fundo alternativo de seções em destaque (pêssego suave) |
| `--card` | `#FFFFFF` | Fundo de cards, formulários e modais |
| `--ink` | `#1F1A38` | Títulos, texto principal, labels importantes |
| `--body` | `#474066` | Textos corridos, descrições e subtítulos |
| `--muted` | `#6E678A` | Metadados, placeholders, legendas |
| `--border` | `#E8E1D9` | Bordas padrão de cards e inputs (`1px solid`) |
| `--primary` (Coral) | `#FF6B4A` | Botão de ação principal ("Quero adotar ou ajudar", "Tenho interesse") |
| `--primary-hover` | `#E64B2B` | Estado hover/ativo do botão primário |
| `--secondary` (Teal) | `#15B8A6` | Ação secundária ("Sou um abrigo", selos de verificação/aceite) |
| `--secondary-hover` | `#0F9183` | Estado hover do botão secundário |
| `--secondary-soft` | `#E6FAF7` | Fundo de badges de status positivo / contato liberado |
| `--warning` | `#FFD23F` | Selos de atenção / alerta educativo (com texto `#1F1A38`) |
| `--danger` | `#DC2626` | Erros de formulário, recusa e alertas críticos |

---

## 3. Tipografia (Google Fonts / `next/font/google`)

- **Títulos e Destaques:** `Fredoka` (pesos `500`, `600`, `700`)
  - `h1`: `text-3xl md:text-5xl font-semibold tracking-tight text-[#1F1A38]`
  - `h2`: `text-2xl md:text-3xl font-semibold text-[#1F1A38]`
  - `h3`: `text-lg md:text-xl font-semibold text-[#1F1A38]`
- **Corpo, Labels e Tabelas:** `Plus Jakarta Sans` (pesos `400`, `500`, `600`, `700`)
  - Corpo padrão: `text-base leading-relaxed text-[#474066]` (`16px`)
  - Texto secundário: `text-sm text-[#6E678A]`

---

## 4. Componentes, Raios e Sombras (`shadcn/ui`)

- **Raios de borda:**
  - Cards e seções destacadas: `rounded-2xl` (`16px`)
  - Inputs, selects e botões padrão: `rounded-xl` (`12px`)
  - Badges e tags de características: `rounded-full`
- **Elevação:**
  - Cards padrão: `border border-[#E8E1D9] bg-white shadow-sm`
  - Hover em cards clicáveis: `transition hover:shadow-md hover:border-[#FF6B4A]/40`
- **Cabeçalho (Header):**
  - Barra única no desktop (`whitespace-nowrap`, máximo 4–5 links diretos + botão de entrada/painel) para nunca quebrar em duas linhas.
  - No mobile, logo + botão de menu hambúrguer abrindo gaveta limpa (`Sheet` do shadcn/ui).
- **Rodapé (Footer):**
  - Fundo `#1F1A38` com texto claro, explicando a gratuidade da adoção, links para `/sobre`, aviso contra golpes ("taxa de frete") e política mínima de dados.

---

## 5. Estados Obrigatórios em Todas as Telas

Toda página que busca ou envia dados precisa implementar:
1. **Carregando (`loading`):** skeleton ou spinner acessível no padrão do card.
2. **Vazio (`empty`):** mensagem clara + CTA orientando o próximo passo (ex.: *"Nenhum animal encontrado com esses filtros. Limpar filtros"*).
3. **Erro (`error`):** alerta legível em português com opção de tentar novamente.
