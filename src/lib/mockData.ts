// Mock data for development (sem conexão com database)

export const mockCategories = [
  { id: '1', name: 'Tecnologia', slug: 'tecnologia' },
  { id: '2', name: 'Negócios', slug: 'negocios' },
  { id: '3', name: 'Educação', slug: 'educacao' },
  { id: '4', name: 'Entretenimento', slug: 'entretenimento' },
  { id: '5', name: 'Esportes', slug: 'esportes' },
  { id: '6', name: 'Jogos', slug: 'jogos' },
  { id: '7', name: 'Música', slug: 'musica' },
  { id: '8', name: 'Vendas', slug: 'vendas' },
];

export const mockGroups = [
  {
    id: '1',
    user_id: 'user-1',
    name: 'Programadores Brasil',
    slug: 'programadores-brasil',
    description: 'Grupo para programadores discutirem tecnologia, compartilharem conhecimento e networking.',
    category_id: '1',
    category: mockCategories[0],
    group_type: 'whatsapp' as const,
    invite_link: 'https://chat.whatsapp.com/example1',
    image_url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop',
    is_boosted: true,
    boost_expires_at: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'approved',
    created_at: new Date().toISOString(),
    rules: 'Respeite todos os membros',
    predefined_rules: ['Proibido conteúdo adulto', 'Proibido uso de palavrões'],
    auto_renew: false,
    views: 1250,
    clicks: 340,
  },
  {
    id: '2',
    user_id: 'user-1',
    name: 'Empreendedores Digital',
    slug: 'empreendedores-digital',
    description: 'Comunidade de empreendedores digitais compartilhando estratégias, dicas e oportunidades de negócios.',
    category_id: '2',
    category: mockCategories[1],
    group_type: 'telegram' as const,
    invite_link: 'https://t.me/example2',
    image_url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    is_boosted: true,
    boost_expires_at: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'approved',
    created_at: new Date().toISOString(),
    rules: '',
    predefined_rules: ['Proibido conteúdo adulto', 'Proibido enviar links'],
    auto_renew: true,
    views: 890,
    clicks: 210,
  },
  {
    id: '3',
    user_id: 'user-2',
    name: 'Estudantes de TI',
    slug: 'estudantes-ti',
    description: 'Grupo para estudantes de Tecnologia da Informação trocarem experiências e materiais de estudo.',
    category_id: '3',
    category: mockCategories[2],
    group_type: 'discord' as const,
    invite_link: 'https://discord.gg/example3',
    image_url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&h=600&fit=crop',
    is_boosted: false,
    status: 'approved',
    created_at: new Date().toISOString(),
    rules: '',
    predefined_rules: ['Proibido menor idade', 'Proibido floodar'],
  },
  {
    id: '4',
    user_id: 'user-2',
    name: 'Filmes e Séries',
    slug: 'filmes-series',
    description: 'Discussões sobre os melhores filmes e séries, recomendações e análises.',
    category_id: '4',
    category: mockCategories[3],
    group_type: 'whatsapp' as const,
    invite_link: 'https://chat.whatsapp.com/example4',
    image_url: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&h=600&fit=crop',
    is_boosted: false,
    status: 'approved',
    created_at: new Date().toISOString(),
    rules: '',
    predefined_rules: ['Proibido conteúdo adulto'],
  },
  {
    id: '5',
    user_id: 'user-2',
    name: 'Futebol Brasil',
    slug: 'futebol-brasil',
    description: 'Tudo sobre futebol brasileiro: notícias, debates, campeonatos e muito mais!',
    category_id: '5',
    category: mockCategories[4],
    group_type: 'telegram' as const,
    invite_link: 'https://t.me/example5',
    image_url: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800&h=600&fit=crop',
    is_boosted: true,
    boost_expires_at: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'approved',
    created_at: new Date().toISOString(),
    rules: '',
    predefined_rules: ['Proibido conteúdo agressivo', 'Proibido uso de palavrões'],
    auto_renew: false,
    views: 2340,
    clicks: 670,
  },
  {
    id: '6',
    user_id: 'user-2',
    name: 'Gamers Unite',
    slug: 'gamers-unite',
    description: 'Comunidade de jogadores para formar squads, compartilhar dicas e discutir os melhores games.',
    category_id: '6',
    category: mockCategories[5],
    group_type: 'discord' as const,
    invite_link: 'https://discord.gg/example6',
    image_url: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop',
    is_boosted: false,
    status: 'approved',
    created_at: new Date().toISOString(),
    rules: '',
    predefined_rules: ['Proibido menor idade'],
  },
];

export const mockBoostPlans = [
  {
    id: '1',
    name: 'Bronze',
    duration_hours: 24,
    price: 9.90,
    credits_cost: 10,
    is_active: true,
  },
  {
    id: '2',
    name: 'Prata',
    duration_hours: 72,
    price: 24.90,
    credits_cost: 30,
    is_active: true,
  },
  {
    id: '3',
    name: 'Ouro',
    duration_hours: 168,
    price: 49.90,
    credits_cost: 70,
    is_active: true,
  },
];

export const mockBlogPosts = [
  {
    id: '1',
    title: '10 Dicas para Crescer seu Grupo do WhatsApp',
    slug: '10-dicas-crescer-grupo-whatsapp',
    excerpt: 'Aprenda estratégias comprovadas para aumentar o engajamento e número de membros no seu grupo.',
    content: `# 10 Dicas para Crescer seu Grupo do WhatsApp

## Introdução

Crescer um grupo do WhatsApp de forma orgânica pode ser desafiador, mas com as estratégias certas, você pode aumentar significativamente o número de membros e o engajamento. Neste artigo, vamos compartilhar 10 dicas comprovadas para fazer seu grupo crescer.

## 1. Defina um Propósito Claro

Tenha uma descrição clara do grupo que explique exatamente o que os membros podem esperar. Grupos com propósito bem definido atraem pessoas mais engajadas.

## 2. Crie Regras Claras

Estabeleça regras desde o início. Isso mantém a ordem e garante que todos saibam o que é permitido ou não.

## 3. Publique Conteúdo de Valor

Compartilhe conteúdo relevante e útil regularmente. Evite spam e foque em qualidade sobre quantidade.

## 4. Seja Consistente

Mantenha uma frequência consistente de postagens. Grupos ativos atraem mais membros e mantêm o engajamento alto.

## 5. Promova em Outras Redes

Compartilhe o link do seu grupo em outras redes sociais, como Instagram, Facebook e Twitter.

## 6. Use Plataformas de Divulgação

Cadastre seu grupo em plataformas especializadas em divulgação de grupos, como o Só Grupos TOP.

## 7. Incentive a Participação

Faça perguntas, crie enquetes e incentive os membros a compartilharem suas opiniões e experiências.

## 8. Organize Eventos Virtuais

Lives, webinars e encontros virtuais aumentam o senso de comunidade e mantêm os membros engajados.

## 9. Reconheça Membros Ativos

Destaque e agradeça membros que contribuem ativamente. Isso incentiva mais participação.

## 10. Monitore e Ajuste

Analise o que funciona e o que não funciona. Esteja disposto a ajustar sua estratégia conforme necessário.

## Conclusão

Crescer um grupo do WhatsApp leva tempo e dedicação, mas seguindo essas dicas, você estará no caminho certo para construir uma comunidade engajada e em constante crescimento.`,
    image_url: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=800&h=600&fit=crop',
    published: true,
    views: 1520,
    created_at: new Date('2024-01-15').toISOString(),
    updated_at: new Date('2024-01-20').toISOString(),
  },
  {
    id: '2',
    title: 'Como Moderar um Grupo Grande',
    slug: 'como-moderar-grupo-grande',
    excerpt: 'Estratégias eficazes de moderação para manter a ordem em grupos com muitos membros.',
    content: `# Como Moderar um Grupo Grande

## O Desafio da Moderação em Escala

Moderar um grupo com centenas ou milhares de membros é uma tarefa completamente diferente de gerenciar um pequeno grupo. Aqui estão as melhores práticas para manter a ordem.

## Monte uma Equipe de Moderadores

Você não pode fazer tudo sozinho. Recrute moderadores confiáveis e distribua responsabilidades.

## Estabeleça Regras Claras

As regras devem ser:
- Específicas e detalhadas
- Visíveis para todos
- Aplicadas de forma consistente

## Use Ferramentas de Automação

Aproveite bots e ferramentas automatizadas para:
- Filtrar spam
- Dar boas-vindas a novos membros
- Responder perguntas frequentes

## Defina Consequências

Estabeleça um sistema claro de advertências e punições para violações de regras.

## Mantenha a Comunicação

Mantenha um canal aberto com seus moderadores e membros. Transparência é essencial.

## Conclusão

Moderar um grupo grande requer planejamento, equipe e ferramentas adequadas. Com as estratégias certas, você pode manter a ordem e criar uma comunidade saudável.`,
    image_url: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=600&fit=crop',
    published: true,
    views: 980,
    created_at: new Date('2024-02-01').toISOString(),
    updated_at: new Date('2024-02-05').toISOString(),
  },
  {
    id: '3',
    title: 'Telegram vs WhatsApp: Qual o Melhor para Grupos?',
    slug: 'telegram-vs-whatsapp-grupos',
    excerpt: 'Compare as duas plataformas e descubra qual é a melhor opção para o seu tipo de comunidade.',
    content: `# Telegram vs WhatsApp: Qual o Melhor para Grupos?

## Introdução

Escolher entre Telegram e WhatsApp para criar sua comunidade é uma decisão importante. Vamos comparar as principais diferenças.

## Limite de Membros

- **WhatsApp**: até 1.024 membros
- **Telegram**: até 200.000 membros

## Recursos Administrativos

O Telegram oferece ferramentas muito mais avançadas para administradores, incluindo permissões granulares e bots.

## Privacidade

O Telegram permite criar grupos e canais públicos, enquanto o WhatsApp é mais focado em privacidade.

## Conclusão

Para grupos menores e mais pessoais, WhatsApp é excelente. Para comunidades grandes e públicas, Telegram é a melhor escolha.`,
    image_url: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=800&h=600&fit=crop',
    published: true,
    views: 2340,
    created_at: new Date('2024-02-10').toISOString(),
    updated_at: new Date('2024-02-12').toISOString(),
  },
];

export const mockSeoSettings = {
  site_title: "Só Grupos TOP - Descubra os Melhores Grupos",
  site_description: "Encontre e participe das melhores comunidades no WhatsApp, Telegram e Discord. Milhares de grupos organizados por categoria. Cadastre seu grupo gratuitamente!",
  site_keywords: "grupos whatsapp, grupos telegram, grupos discord, comunidades online, cadastrar grupo, grupos brasil, divulgar grupo",
  og_image: "https://sogrupos.com.br/og-image.jpg",
  google_analytics_id: "",
  facebook_pixel_id: "",
  google_search_console_verification: "",
  robots_txt_content: `User-agent: *
Allow: /
Disallow: /admin
Disallow: /dashboard
Disallow: /profile
Disallow: /auth
Disallow: /boost-group
Disallow: /credits

Sitemap: https://sogrupos.com.br/sitemap.xml`,
  sitemap_enabled: true,
};

export const mockUser = {
  id: 'user-1',
  full_name: 'João Silva',
  email: 'joao@example.com',
  phone_number: '+5511999999999',
  avatar_url: '',
  role: 'admin',
  credits: 50,
  is_banned: false,
};
