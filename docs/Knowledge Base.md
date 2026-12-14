# Knowledge Base — Regras de Negócio

> Este documento é a fonte oficial das regras de negócio do **adocao-pets** (`Projeto SocialPet`). Sempre que uma regra mudar, atualizar este arquivo antes de alterar código ou testes.

## Regras Fundamentais do Produto

1. **Adoção sempre gratuita:** toda adoção anunciada na plataforma é 100% gratuita. Anúncio de venda ou cobrança indevida é proibido e passível de denúncia/remoção.
2. **Dois tipos de conta:** toda conta registrada pertence a um único tipo: **abrigo** (`shelter`) ou **pessoa** (`seeker`).
3. **Cadastro de animais exclusivo de abrigos:** somente contas do tipo **abrigo** podem cadastrar animais, e todo animal pertence obrigatoriamente a um abrigo.
4. **Necessidades do abrigo:** o abrigo informa publicamente o que precisa no momento: **adotantes**, **lar temporário**, **voluntários** ou **doações**.
5. **Oferta e busca da pessoa:** a pessoa informa em seu perfil o que **busca** (espécie, porte) e o que **oferece** (adotar, oferecer lar temporário, ser voluntária ou doar).
6. **Conexão controlada com privacidade:**
   - A conexão começa quando a pessoa clica em **"Tenho interesse"** (em um animal ou diretamente em um abrigo).
   - Os dados de contato de cada lado **só ficam visíveis após o abrigo aceitar** a solicitação.
   - Apenas a pessoa solicitante e o abrigo envolvido podem visualizar a conexão (regra aplicada via RLS no Supabase).
7. **Maioridade para interesse:** quem demonstra interesse em adotar ou ajudar precisa confirmar que tem **18 anos ou mais**.
8. **Mínimo de dados pessoais (LGPD / Privacidade):**
   - O site coleta e armazena o mínimo necessário (nome, e-mail e cidade).
   - Do abrigo, exibe publicamente apenas **bairro e cidade**, nunca o endereço completo.

## Regras Técnicas e de Segurança Relacionadas

- **Validação no servidor:** toda regra acima (tipo de conta, maioridade, tamanho de imagem, permissão de escrita) deve ser validada no servidor e nas políticas RLS do banco, nunca apenas no navegador.
- **Upload de mídia:** fotos de animais e perfis aceitam apenas imagens de até **2 MB**, comprimidas antes do envio.
- **Escopo fora do MVP da semana:** pagamentos/doações financeiras dentro do site, chat em tempo real e aplicativo nativo de celular estão fora de escopo nesta fase.
