-- ============================================================================
-- Projeto SocialPet (adocao-pets) — Issue #15
-- Seed idempotente: 5 abrigos, 20 animais (10 cães Dog CEO + 10 gatos The Cat API),
-- 20 fotos com alt_text em português, 1 pessoa de exemplo e 2 conexões (1 pendente, 1 aceita)
-- Executar no SQL Editor do Supabase APÓS 001_initial_schema.sql
-- ============================================================================

-- 1. Usuários de demonstração no auth.users (contas fictícias apenas para exibição no MVP)
insert into auth.users (
  id,
  instance_id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at
) values
  ('11111111-1111-4111-8111-000000000001', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'abrigo.patinhas@socialpet.demo', '', now(), '{"provider":"email","providers":["email"]}', '{"account_type":"shelter"}', now(), now()),
  ('11111111-1111-4111-8111-000000000002', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'abrigo.ronrom@socialpet.demo', '', now(), '{"provider":"email","providers":["email"]}', '{"account_type":"shelter"}', now(), now()),
  ('11111111-1111-4111-8111-000000000003', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'abrigo.esperanca@socialpet.demo', '', now(), '{"provider":"email","providers":["email"]}', '{"account_type":"shelter"}', now(), now()),
  ('11111111-1111-4111-8111-000000000004', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'abrigo.araucaria@socialpet.demo', '', now(), '{"provider":"email","providers":["email"]}', '{"account_type":"shelter"}', now(), now()),
  ('11111111-1111-4111-8111-000000000005', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'abrigo.sol@socialpet.demo', '', now(), '{"provider":"email","providers":["email"]}', '{"account_type":"shelter"}', now(), now()),
  ('22222222-2222-4222-8222-000000000001', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'camila.adotante@socialpet.demo', '', now(), '{"provider":"email","providers":["email"]}', '{"account_type":"seeker"}', now(), now())
on conflict (id) do nothing;

-- 2. Perfis públicos (5 abrigos + 1 pessoa de exemplo)
insert into public.profiles (id, account_type, full_name, city, state, bio) values
  ('11111111-1111-4111-8111-000000000001', 'shelter', 'Abrigo Patinhas do Bem', 'São Paulo', 'SP', 'Resgatamos cães e gatos na Zona Leste de São Paulo com foco em castração, recuperação e adoção responsável.'),
  ('11111111-1111-4111-8111-000000000002', 'shelter', 'Casa do Ronrom Felino', 'Rio de Janeiro', 'RJ', 'Espaço acolhedor dedicado a gatinhos resgatados e adoções seguras em apartamentos e casas teladas.'),
  ('11111111-1111-4111-8111-000000000003', 'shelter', 'Projeto Focinho Esperança', 'Belo Horizonte', 'MG', 'Coletivo de protetores independentes que prepara cães e gatos vacinados para famílias amorosas.'),
  ('11111111-1111-4111-8111-000000000004', 'shelter', 'Santuário Amigo Araucária', 'Curitiba', 'PR', 'Cuidamos de animais adultos e filhotes com acompanhamento veterinário e entrevistas de adoção consciente.'),
  ('11111111-1111-4111-8111-000000000005', 'shelter', 'Instituto Patas ao Sol', 'Recife', 'PE', 'ONG focada em resgates urbanos, feiras de adoção gratuitas e educação sobre guarda responsável.'),
  ('22222222-2222-4222-8222-000000000001', 'seeker', 'Camila Oliveira', 'São Paulo', 'SP', 'Moro em apartamento todo telado e busco um companheiro carinhoso para adoção responsável.')
on conflict (id) do nothing;

-- 3. Contatos protegidos por RLS (liberados apenas após aceite do abrigo)
insert into public.profile_contacts (profile_id, contact_email, contact_whatsapp) values
  ('11111111-1111-4111-8111-000000000001', 'contato.patinhas@socialpet.demo', '(11) 90000-0001'),
  ('11111111-1111-4111-8111-000000000002', 'contato.ronrom@socialpet.demo', '(21) 90000-0002'),
  ('11111111-1111-4111-8111-000000000003', 'contato.esperanca@socialpet.demo', '(31) 90000-0003'),
  ('11111111-1111-4111-8111-000000000004', 'contato.araucaria@socialpet.demo', '(41) 90000-0004'),
  ('11111111-1111-4111-8111-000000000005', 'contato.sol@socialpet.demo', '(81) 90000-0005'),
  ('22222222-2222-4222-8222-000000000001', 'camila.adotante@socialpet.demo', '(11) 90000-0099')
on conflict (profile_id) do nothing;

-- 4. Abrigos (somente bairro/cidade, nunca endereço completo)
insert into public.shelters (profile_id, neighborhood, capacity, needs, description) values
  ('11111111-1111-4111-8111-000000000001', 'Tatuapé', 35, array['adotantes', 'doacoes', 'voluntarios'], 'Precisamos principalmente de adotantes responsáveis, ração filhote/adulto e voluntários aos sábados.'),
  ('11111111-1111-4111-8111-000000000002', 'Tijuca', 24, array['adotantes', 'lar_temporario'], 'Buscamos lares temporários telados para filhotes em adaptação e adotantes apaixonados por felinos.'),
  ('11111111-1111-4111-8111-000000000003', 'Savassi', 28, array['adotantes', 'voluntarios', 'doacoes'], 'Aceitamos ajuda em feiras mensais, doação de areia higiênica e famílias prontas para adoção gratuita.'),
  ('11111111-1111-4111-8111-000000000004', 'Batel', 40, array['adotantes', 'lar_temporario', 'doacoes'], 'Temos cães de porte médio/grande muito dóceis e gatinhos sociáveis prontos para ganhar um lar.'),
  ('11111111-1111-4111-8111-000000000005', 'Boa Viagem', 30, array['adotantes', 'voluntarios'], 'Precisamos de voluntários para passeios, fotografia dos animais e adotantes comprometidos.')
on conflict (profile_id) do nothing;

-- 5. Pessoa interessada de exemplo
insert into public.seekers (profile_id, looking_for_species, looking_for_size, offers, housing_notes) values
  ('22222222-2222-4222-8222-000000000001', array['gato', 'cachorro'], array['pequeno', 'medio'], array['adotar', 'lar_temporario', 'doacao'], 'Apartamento amplo com todas as janelas e sacada teladas; trabalho híbrido.')
on conflict (profile_id) do nothing;

-- 6. 20 Animais de exemplo (4 por abrigo: 10 cães + 10 gatos; adoção sempre gratuita)
insert into public.animals (id, shelter_id, name, species, size, age_label, description, health_tags, status, is_free) values
  -- Abrigo 1: Patinhas do Bem (São Paulo - SP)
  ('33333333-3333-4333-8333-000000000001', '11111111-1111-4111-8111-000000000001', 'Pipoca', 'cachorro', 'medio', '2 anos', 'Alegre, ama passear no parque e se dá super bem com crianças e outros cães.', array['vacinado', 'castrado', 'vermifugado'], 'disponivel', true),
  ('33333333-3333-4333-8333-000000000002', '11111111-1111-4111-8111-000000000001', 'Thor', 'cachorro', 'grande', '3 anos', 'Gigante gentil, calmo dentro de casa e extremamente leal à família.', array['vacinado', 'castrado'], 'disponivel', true),
  ('33333333-3333-4333-8333-000000000003', '11111111-1111-4111-8111-000000000001', 'Lua', 'gato', 'pequeno', '1 ano', 'Gatinha curiosa, adora sonecas no sol e ronrona assim que ganha carinho na cabeça.', array['vacinado', 'castrado', 'fiv_felv_negativo'], 'disponivel', true),
  ('33333333-3333-4333-8333-000000000004', '11111111-1111-4111-8111-000000000001', 'Nuvem', 'gato', 'pequeno', '8 meses', 'Brincalhão, ama bolinhas de lã e água fresquinha na fonte.', array['vacinado', 'castrado'], 'disponivel', true),

  -- Abrigo 2: Casa do Ronrom Felino (Rio de Janeiro - RJ)
  ('33333333-3333-4333-8333-000000000005', '11111111-1111-4111-8111-000000000002', 'Amora', 'gato', 'pequeno', '2 anos', 'Carinhosa e tranquila, ideal para apartamento telado com rotina calma.', array['vacinado', 'castrado', 'fiv_felv_negativo'], 'disponivel', true),
  ('33333333-3333-4333-8333-000000000006', '11111111-1111-4111-8111-000000000002', 'Chico', 'gato', 'medio', '3 anos', 'Gato super companheiro, adora ficar perto de quem trabalha no computador.', array['vacinado', 'castrado'], 'disponivel', true),
  ('33333333-3333-4333-8333-000000000007', '11111111-1111-4111-8111-000000000002', 'Mel', 'gato', 'pequeno', '6 meses', 'Filhotinha cheia de energia que já usa a caixa de areia direitinho.', array['vacinado', 'vermifugado'], 'disponivel', true),
  ('33333333-3333-4333-8333-000000000008', '11111111-1111-4111-8111-000000000002', 'Bento', 'cachorro', 'medio', '2 anos', 'Resgatado junto com os gatinhos do abrigo, convive pacificamente com felinos!', array['vacinado', 'castrado'], 'disponivel', true),

  -- Abrigo 3: Projeto Focinho Esperança (Belo Horizonte - MG)
  ('33333333-3333-4333-8333-000000000009', '11111111-1111-4111-8111-000000000003', 'Floco', 'cachorro', 'grande', '1 ano e meio', 'Cãozinho peludo e sorridente que adora correr e receber abraços.', array['vacinado', 'castrado', 'vermifugado'], 'disponivel', true),
  ('33333333-3333-4333-8333-000000000010', '11111111-1111-4111-8111-000000000003', 'Shadow', 'cachorro', 'grande', '4 anos', 'Muito inteligente, aprende comandos rápido e ama caminhadas matinais.', array['vacinado', 'castrado'], 'disponivel', true),
  ('33333333-3333-4333-8333-000000000011', '11111111-1111-4111-8111-000000000003', 'Pudim', 'gato', 'medio', '1 ano', 'Doce e observador, adora caixas de papelão e sachê de frango.', array['vacinado', 'castrado'], 'disponivel', true),
  ('33333333-3333-4333-8333-000000000012', '11111111-1111-4111-8111-000000000003', 'Mimi', 'gato', 'pequeno', '2 anos', 'Tímida nos primeiros minutos, depois vira o maior grude do sofá.', array['vacinado', 'castrado', 'fiv_felv_negativo'], 'disponivel', true),

  -- Abrigo 4: Santuário Amigo Araucária (Curitiba - PR)
  ('33333333-3333-4333-8333-000000000013', '11111111-1111-4111-8111-000000000004', 'Zeca', 'cachorro', 'medio', '3 anos', 'Farejador nato, muito dócil e companheiro para famílias ativas.', array['vacinado', 'castrado'], 'disponivel', true),
  ('33333333-3333-4333-8333-000000000014', '11111111-1111-4111-8111-000000000004', 'Barão', 'cachorro', 'grande', '5 anos', 'Cão adulto sereno, perfeito para quem prefere um amigo calmo e carinhoso.', array['vacinado', 'castrado', 'vermifugado'], 'disponivel', true),
  ('33333333-3333-4333-8333-000000000015', '11111111-1111-4111-8111-000000000004', 'Biscoito', 'gato', 'medio', '1 ano e meio', 'Adora escalar arranhadores altos e acompanhar tudo pela janela telada.', array['vacinado', 'castrado'], 'disponivel', true),
  ('33333333-3333-4333-8333-000000000016', '11111111-1111-4111-8111-000000000004', 'Estrela', 'gato', 'pequeno', '9 meses', 'Gatinha brincalhona que adora outros gatos e sonecas em cobertores macios.', array['vacinado', 'castrado'], 'disponivel', true),

  -- Abrigo 5: Instituto Patas ao Sol (Recife - PE)
  ('33333333-3333-4333-8333-000000000017', '11111111-1111-4111-8111-000000000005', 'Brutus', 'cachorro', 'grande', '4 anos', 'Apesar do nome forte, é um doce que só quer cafuné atrás das orelhas.', array['vacinado', 'castrado'], 'disponivel', true),
  ('33333333-3333-4333-8333-000000000018', '11111111-1111-4111-8111-000000000005', 'Lili', 'cachorro', 'pequeno', '2 anos', 'Pequenina, se adapta super bem a apartamentos e ama colo.', array['vacinado', 'castrado', 'vermifugado'], 'disponivel', true),
  ('33333333-3333-4333-8333-000000000019', '11111111-1111-4111-8111-000000000005', 'Fred', 'cachorro', 'medio', '1 ano', 'Super sociável, adora brincar de bolinha e aprender novos truques.', array['vacinado', 'castrado'], 'disponivel', true),
  ('33333333-3333-4333-8333-000000000020', '11111111-1111-4111-8111-000000000005', 'Cacau', 'gato', 'pequeno', '1 ano', 'Gatinho esperto, carinhoso e pronto para encher a casa de ronrons.', array['vacinado', 'castrado', 'fiv_felv_negativo'], 'disponivel', true)
on conflict (id) do nothing;

-- 7. 20 Fotos reais das APIs gratuitas Dog CEO (cães) e The Cat API (gatos) com alt_text acessível
insert into public.animal_photos (id, animal_id, url, alt_text, position) values
  ('44444444-4444-4444-8444-000000000001', '33333333-3333-4333-8333-000000000001', 'https://images.dog.ceo/breeds/mudhol-indian/indian-mudhol.jpg', 'Foto de Pipoca, cachorro de porte médio disponível para adoção em São Paulo', 0),
  ('44444444-4444-4444-8444-000000000002', '33333333-3333-4333-8333-000000000002', 'https://images.dog.ceo/breeds/newfoundland/n02111277_8930.jpg', 'Foto de Thor, cachorro de porte grande e pelagem escura disponível para adoção', 0),
  ('44444444-4444-4444-8444-000000000003', '33333333-3333-4333-8333-000000000003', 'https://cdn2.thecatapi.com/images/b5h.jpg', 'Foto de Lua, gatinha de porte pequeno disponível para adoção em São Paulo', 0),
  ('44444444-4444-4444-8444-000000000004', '33333333-3333-4333-8333-000000000004', 'https://cdn2.thecatapi.com/images/MTkyMzUxMA.jpg', 'Foto de Nuvem, gatinho jovem e brincalhão disponível para adoção', 0),
  ('44444444-4444-4444-8444-000000000005', '33333333-3333-4333-8333-000000000005', 'https://cdn2.thecatapi.com/images/dlf.jpg', 'Foto de Amora, gatinha carinhosa disponível para adoção no Rio de Janeiro', 0),
  ('44444444-4444-4444-8444-000000000006', '33333333-3333-4333-8333-000000000006', 'https://cdn2.thecatapi.com/images/dr4.jpg', 'Foto de Chico, gato adulto companheiro disponível para adoção', 0),
  ('44444444-4444-4444-8444-000000000007', '33333333-3333-4333-8333-000000000007', 'https://cdn2.thecatapi.com/images/d6e.jpg', 'Foto de Mel, gatinha filhote disponível para adoção responsável', 0),
  ('44444444-4444-4444-8444-000000000008', '33333333-3333-4333-8333-000000000008', 'https://images.dog.ceo/breeds/waterdog-spanish/20180706_194432.jpg', 'Foto de Bento, cachorro de porte médio amigo de gatos disponível no Rio de Janeiro', 0),
  ('44444444-4444-4444-8444-000000000009', '33333333-3333-4333-8333-000000000009', 'https://images.dog.ceo/breeds/samoyed/n02111889_9533.jpg', 'Foto de Floco, cachorro branco peludo disponível para adoção em Belo Horizonte', 0),
  ('44444444-4444-4444-8444-000000000010', '33333333-3333-4333-8333-000000000010', 'https://images.dog.ceo/breeds/groenendael/n02105056_4407.jpg', 'Foto de Shadow, cachorro preto de porte grande disponível para adoção', 0),
  ('44444444-4444-4444-8444-000000000011', '33333333-3333-4333-8333-000000000011', 'https://cdn2.thecatapi.com/images/dsn.jpg', 'Foto de Pudim, gato tranquilo disponível para adoção em Belo Horizonte', 0),
  ('44444444-4444-4444-8444-000000000012', '33333333-3333-4333-8333-000000000012', 'https://cdn2.thecatapi.com/images/99k.jpg', 'Foto de Mimi, gatinha dócil disponível para adoção consciente', 0),
  ('44444444-4444-4444-8444-000000000013', '33333333-3333-4333-8333-000000000013', 'https://images.dog.ceo/breeds/coonhound/n02089078_445.jpg', 'Foto de Zeca, cachorro de porte médio disponível para adoção em Curitiba', 0),
  ('44444444-4444-4444-8444-000000000014', '33333333-3333-4333-8333-000000000014', 'https://images.dog.ceo/breeds/leonberg/n02111129_4366.jpg', 'Foto de Barão, cachorro adulto de porte grande disponível em Curitiba', 0),
  ('44444444-4444-4444-8444-000000000015', '33333333-3333-4333-8333-000000000015', 'https://cdn2.thecatapi.com/images/c8b.jpg', 'Foto de Biscoito, gato jovem disponível para adoção em Curitiba', 0),
  ('44444444-4444-4444-8444-000000000016', '33333333-3333-4333-8333-000000000016', 'https://cdn2.thecatapi.com/images/4g3.gif', 'Foto de Estrela, gatinha brincalhona disponível para adoção', 0),
  ('44444444-4444-4444-8444-000000000017', '33333333-3333-4333-8333-000000000017', 'https://images.dog.ceo/breeds/bouvier/n02106382_2553.jpg', 'Foto de Brutus, cachorro carinhoso de porte grande disponível em Recife', 0),
  ('44444444-4444-4444-8444-000000000018', '33333333-3333-4333-8333-000000000018', 'https://images.dog.ceo/breeds/pekinese/n02086079_1591.jpg', 'Foto de Lili, cachorrinha de porte pequeno disponível para adoção em Recife', 0),
  ('44444444-4444-4444-8444-000000000019', '33333333-3333-4333-8333-000000000019', 'https://images.dog.ceo/breeds/spaniel-welsh/n02102177_453.jpg', 'Foto de Fred, cachorro jovem e sociável disponível para adoção', 0),
  ('44444444-4444-4444-8444-000000000020', '33333333-3333-4333-8333-000000000020', 'https://cdn2.thecatapi.com/images/4pn.gif', 'Foto de Cacau, gatinho esperto disponível para adoção em Recife', 0)
on conflict (id) do nothing;

-- 8. 2 Conexões de exemplo (1 pendente e 1 aceita) para demonstração e testes de RLS
insert into public.connections (id, seeker_id, shelter_id, animal_id, interest_type, message, is_adult_confirmed, status) values
  ('55555555-5555-4555-8555-000000000001', '22222222-2222-4222-8222-000000000001', '11111111-1111-4111-8111-000000000001', '33333333-3333-4333-8333-000000000003', 'adotar', 'Olá! Meu apartamento é todo telado e me apaixonei pela Lua. Posso agendar uma conversa?', true, 'aceita'),
  ('55555555-5555-4555-8555-000000000002', '22222222-2222-4222-8222-000000000001', '11111111-1111-4111-8111-000000000002', '33333333-3333-4333-8333-000000000005', 'lar_temporario', 'Tenho disponibilidade para oferecer lar temporário seguro em apartamento telado.', true, 'pendente')
on conflict (id) do nothing;
