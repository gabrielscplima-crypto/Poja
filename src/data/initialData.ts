import {
  BloxFruitsSubFilter,
  CustomerReview,
  FaqItem,
  GameShortcut,
  GameTab,
  Order,
  Product,
  ProductCategory,
  StaffRole,
} from '../types/store';

export const HERO_BANNER_IMAGE =
  '/src/assets/images/hero_natal_blox_store_1797565108516.jpg';

export const GAME_TABS: GameTab[] = [
  'Todos',
  'Blox Fruits',
  'Vox Seas',
  'Murder Mystery 2',
  '99 Noites',
  'Roube Um Ovo',
  'Outros Jogos',
];

export const BLOX_FRUITS_CATEGORIES: ProductCategory[] = [
  'Contas Level Max',
  'Frutas Míticas',
  'Skins de Frutas',
  'Raça V4',
  'Gamepasses',
];

export const BLOX_FRUITS_SUBFILTERS: BloxFruitsSubFilter[] = [
  'Tudo de Blox Fruits',
  'Contas Level Max',
  'Frutas Míticas',
  'Skins de Frutas',
  'Raça V4',
  'Gamepasses',
];

export const FEATURED_GAME_BANNERS: GameShortcut[] = [
  {
    id: 'game-contas-blox',
    title: 'CONTAS DE BLOX FRUITS',
    imageUrl: '/assets/theblox/banner_contas_blox.png',
    targetGame: 'Blox Fruits',
    targetSubFilter: 'Contas Level Max',
  },
  {
    id: 'game-gp-blox',
    title: 'GAMEPASS BLOX FRUITS',
    imageUrl: '/assets/theblox/banner_gamepass_blox.png',
    targetGame: 'Blox Fruits',
    targetSubFilter: 'Gamepasses',
  },
  {
    id: 'game-vox-seas',
    title: 'VOX SEAS',
    imageUrl: '/assets/theblox/banner_vox_seas.png',
    targetGame: 'Vox Seas',
  },
  {
    id: 'game-roube-ovo',
    title: 'ROUBE UM OVO',
    imageUrl: '/assets/theblox/banner_roube_ovo.png',
    targetGame: 'Roube Um Ovo',
  },
  {
    id: 'game-mm2',
    title: 'MURDER MYSTERY 2',
    imageUrl: '/assets/theblox/banner_mm2.png',
    targetGame: 'Murder Mystery 2',
  },
  {
    id: 'game-99-noites',
    title: '99 NOITES NA FLORESTA',
    imageUrl: '/assets/theblox/banner_99_noites.png',
    targetGame: '99 Noites',
  },
];

export const ALL_GAMES_MODAL_LIST: GameShortcut[] = [
  {
    id: 'modal-blox-contas',
    title: 'BLOX FRUITS — CONTAS',
    imageUrl: '/assets/theblox/banner_contas_blox.png',
    targetGame: 'Blox Fruits',
    targetSubFilter: 'Contas Level Max',
  },
  {
    id: 'modal-blox-gp',
    title: 'BLOX FRUITS — GAMEPASS',
    imageUrl: '/assets/theblox/banner_gamepass_blox.png',
    targetGame: 'Blox Fruits',
    targetSubFilter: 'Gamepasses',
  },
  {
    id: 'modal-vox-seas',
    title: 'VOX SEAS',
    imageUrl: '/assets/theblox/banner_vox_seas.png',
    targetGame: 'Vox Seas',
  },
  {
    id: 'modal-mm2',
    title: 'MURDER MYSTERY 2',
    imageUrl: '/assets/theblox/banner_mm2.png',
    targetGame: 'Murder Mystery 2',
  },
  {
    id: 'modal-99-noites',
    title: '99 NOITES NA FLORESTA',
    imageUrl: '/assets/theblox/banner_99_noites.png',
    targetGame: '99 Noites',
  },
  {
    id: 'modal-roube-ovo',
    title: 'ROUBE UM OVO',
    imageUrl: '/assets/theblox/banner_roube_ovo.png',
    targetGame: 'Roube Um Ovo',
  },
  {
    id: 'modal-slayers2',
    title: 'SLAYERS 2',
    imageUrl: '/assets/theblox/jogo_slayers2.png',
    targetGame: 'Outros Jogos',
    targetSearch: 'SLAYERS 2',
  },
  {
    id: 'modal-anime-piece',
    title: 'ANIME PIECE',
    imageUrl: '/assets/theblox/jogo_anime_piece.png',
    targetGame: 'Outros Jogos',
    targetSearch: 'ANIME PIECE',
  },
  {
    id: 'modal-shindo',
    title: 'SHINDO LIFE',
    imageUrl: '/assets/theblox/jogo_shindo_life.png',
    targetGame: 'Outros Jogos',
    targetSearch: 'SHINDO LIFE',
  },
  {
    id: 'modal-jardim2',
    title: 'CRESCER UM JARDIM 2',
    imageUrl: '/assets/theblox/jogo_jardim2.png',
    targetGame: 'Outros Jogos',
    targetSearch: 'JARDIM 2',
  },
  {
    id: 'modal-adopt',
    title: 'ADOPT ME!',
    imageUrl: '/assets/theblox/jogo_adopt_me.png',
    targetGame: 'Outros Jogos',
    targetSearch: 'ADOPT ME',
  },
  {
    id: 'modal-hospital',
    title: 'HOSPITAL DE ANIMAIS',
    imageUrl: '/assets/theblox/jogo_hospital_animais.png',
    targetGame: 'Outros Jogos',
    targetSearch: 'HOSPITAL DE ANIMAIS',
  },
  {
    id: 'modal-fuga',
    title: 'FUGA DE TECLADO',
    imageUrl: '/assets/theblox/jogo_fuga_teclado.png',
    targetGame: 'Outros Jogos',
    targetSearch: 'FUGA DE TECLADO',
  },
  {
    id: 'modal-fish',
    title: 'FISH IT!',
    imageUrl: '/assets/theblox/jogo_fish_it.png',
    targetGame: 'Outros Jogos',
    targetSearch: 'FISH IT',
  },
  {
    id: 'modal-brainrot',
    title: 'ROUBE UM BRAINROT',
    imageUrl: '/assets/theblox/jogo_roube_brainrot.png',
    targetGame: 'Outros Jogos',
    targetSearch: 'BRAINROT',
  },
  {
    id: 'modal-pixel',
    title: 'ANIME PIXEL LEGENDS',
    imageUrl: '/assets/theblox/jogo_anime_pixel.png',
    targetGame: 'Outros Jogos',
    targetSearch: 'ANIME PIXEL',
  },
];

export const STAFF_CREDENTIALS: Record<
  StaffRole,
  { password: string; summary: string }
> = {
  Dono: {
    password: '1428',
    summary: 'Acesso total: gerenciar produtos, pedidos, avaliações e alistamentos.',
  },
  Gerente: {
    password: '1567',
    summary: 'Adicionar e excluir produtos, ver alistamentos e gerenciar pedidos.',
  },
  Admin: {
    password: '1717',
    summary: 'Gerenciar avaliações, acompanhar pedidos PIX e ver alistamentos.',
  },
  Moderador: {
    password: '909090',
    summary: 'Aprovar ou remover avaliações de clientes e acompanhar pedidos PIX.',
  },
};

export const COUPONS: Record<string, number> = {
  NATAL: 10,
  BLOX10: 10,
};

export const INITIAL_PRODUCTS: Product[] = [
  // ================= BLOX FRUITS — CONTAS LEVEL MAX (8 contas!) =================
  {
    id: 'prod-conta-fruta-mitica-max',
    title: 'FRUTA MÍTICA INVENTÁRIO + LEVEL MAX + GODHUMAN',
    description:
      'Conta Level Max (2650+) com Estilo Godhuman e 1 Fruta Mítica garantida no inventário.',
    category: 'Contas Level Max',
    oldPrice: 8.43,
    price: 5.9,
    imageUrl: '/assets/theblox/conta_fruta_mitica_max.png',
    badge: 'Mais vendido',
    hasBakedBadge: true,
    createdAt: 1734400001000,
  },
  {
    id: 'prod-conta-godhuman-max',
    title: 'CONTAS DE BLOX FRUITS LEVEL MAX + GODHUMAN',
    description:
      'Conta Level Max pronta para PvP e farm com Godhuman liberado e entrega automática via PIX.',
    category: 'Contas Level Max',
    oldPrice: 16.0,
    price: 5.9,
    imageUrl: '/assets/theblox/conta_godhuman_max.png',
    badge: 'Entrega automática',
    hasBakedBadge: true,
    createdAt: 1734400002000,
  },
  {
    id: 'prod-conta-2-frutas-miticas',
    title: '2 FRUTAS MÍTICAS + GODHUMAN + LEVEL MAX',
    description:
      'Conta Level Max com Estilo Godhuman e 2 frutas míticas raras no inventário sem vínculo.',
    category: 'Contas Level Max',
    oldPrice: 24.0,
    price: 19.9,
    imageUrl: '/assets/theblox/conta_2_frutas_miticas.png',
    badge: 'Entrega automática',
    hasBakedBadge: true,
    createdAt: 1734400003000,
  },
  {
    id: 'prod-conta-4-frutas-miticas',
    title: '4-6 FRUTAS MÍTICAS + GODHUMAN + LEVEL MAX',
    description:
      'Conta premium Level Max com Godhuman e de 4 a 6 frutas míticas armazenadas no inventário.',
    category: 'Contas Level Max',
    oldPrice: 49.84,
    price: 31.9,
    imageUrl: '/assets/theblox/conta_4_frutas_miticas.png',
    badge: 'Entrega automática',
    hasBakedBadge: true,
    createdAt: 1734400004000,
  },
  {
    id: 'prod-conta-kitsune-cdk-soul',
    title: 'CONTA LEVEL MAX + KITSUNE EQUIPADA + CDK + SOUL GUITAR',
    description:
      'Conta 2600 completa com Kitsune equipada, Cursed Dual Katana, Soul Guitar e Godhuman.',
    category: 'Contas Level Max',
    oldPrice: 89.9,
    price: 49.9,
    imageUrl: '/src/assets/images/roblox_conta_level_max_1797561158328.jpg',
    badge: 'Mais vendido',
    hasBakedBadge: false,
    createdAt: 1734400004100,
  },
  {
    id: 'prod-conta-dragon-sanguine',
    title: 'CONTA LEVEL MAX + DRAGON REWORK + SANGUINE ART + CDK',
    description:
      'Conta end-game com Dragon Rework, estilo Sanguine Art, CDK masterizada e sem e-mail vinculado.',
    category: 'Contas Level Max',
    oldPrice: 109.9,
    price: 64.9,
    imageUrl: '/src/assets/images/roblox_fruta_dragon_1797561159233.jpg',
    badge: 'Entrega automática',
    hasBakedBadge: false,
    createdAt: 1734400004200,
  },
  {
    id: 'prod-conta-v4-full-50m',
    title: 'CONTA LEVEL MAX + RAÇA V4 FULL GEAR + 50M BELI',
    description:
      'Conta com Raça V4 todas as engrenagens liberadas, 50 milhões de Beli e 50k fragmentos.',
    category: 'Contas Level Max',
    oldPrice: 69.9,
    price: 39.9,
    imageUrl: '/src/assets/images/roblox_raca_v4_1797561161713.jpg',
    badge: 'Entrega automática',
    hasBakedBadge: false,
    createdAt: 1734400004300,
  },
  {
    id: 'prod-conta-buddha-shark-anchor',
    title: 'CONTA LEVEL MAX + BUDDHA DESPERTADA + SHARK ANCHOR',
    description:
      'Conta focada em farm e Sea Events com Buddha V2 despertada, Shark Anchor e Godhuman.',
    category: 'Contas Level Max',
    oldPrice: 44.9,
    price: 24.9,
    imageUrl: '/assets/theblox/conta_godhuman_max.png',
    badge: 'Entrega automática',
    hasBakedBadge: true,
    createdAt: 1734400004400,
  },

  // ================= BLOX FRUITS — GAMEPASSES =================
  {
    id: 'prod-gp-fruit-storage',
    title: '+1 ESPAÇO NO BAÚ (FRUIT STORAGE)',
    description:
      'Gamepass +1 Fruit Storage enviado via Gift para armazenar frutas repetidas no inventário.',
    category: 'Gamepasses',
    oldPrice: 25.0,
    price: 18.99,
    imageUrl: '/assets/theblox/gp_fruit_storage.png',
    badge: 'Entrega automática',
    hasBakedBadge: false,
    createdAt: 1734400004900,
  },
  {
    id: 'prod-gp-darkblade',
    title: 'COMPRAR DARK BLADE (YORU)',
    description:
      'Espada mítica Dark Blade enviada via Gift diretamente na sua conta Roblox em minutos.',
    category: 'Gamepasses',
    oldPrice: 67.0,
    price: 56.79,
    imageUrl: '/src/assets/images/roblox_gamepass_darkblade_1797561160115.jpg',
    badge: 'Entrega automática',
    hasBakedBadge: false,
    createdAt: 1734400005000,
  },
  {
    id: 'prod-gp-2x-maestria',
    title: 'COMPRAR 2X MAESTRIA',
    description:
      'Gamepass 2x Maestria permanente para upar frutas, espadas e estilos duas vezes mais rápido.',
    category: 'Gamepasses',
    oldPrice: 24.0,
    price: 20.99,
    imageUrl: '/assets/theblox/gp_2x_maestria.png',
    badge: 'Mais vendido',
    hasBakedBadge: true,
    createdAt: 1734400006000,
  },
  {
    id: 'prod-gp-2x-dinheiro',
    title: 'COMPRAR 2X DINHEIRO',
    description:
      'Gamepass 2x Money permanente para dobrar todos os Belis ganhos em missões, baús e bosses.',
    category: 'Gamepasses',
    oldPrice: 24.0,
    price: 20.99,
    imageUrl: '/assets/theblox/gp_2x_dinheiro.png',
    badge: 'Entrega automática',
    hasBakedBadge: true,
    createdAt: 1734400007000,
  },
  {
    id: 'prod-gp-fruit-notifier',
    title: 'GAMEPASS NOTIFICADOR DE FRUTAS',
    description:
      'Receba alerta e distância exata sempre que uma fruta nascer no servidor. Envio via Gift.',
    category: 'Gamepasses',
    oldPrice: 99.9,
    price: 64.9,
    imageUrl: 'svg:fruit-notifier',
    badge: 'Entrega automática',
    hasBakedBadge: false,
    createdAt: 1734400008000,
  },

  // ================= BLOX FRUITS — FRUTAS PERMANENTES & MÍTICAS =================
  {
    id: 'prod-fruta-buddha-perm',
    title: 'COMPRAR BUDDHA PERMANENTE',
    description:
      'Fruta Lendária Buddha permanente entregue na sua conta via sistema oficial de presente.',
    category: 'Frutas Míticas',
    oldPrice: 80.75,
    price: 76.9,
    imageUrl: '/assets/theblox/fruta_buddha_perm.png',
    badge: 'Lendária',
    hasBakedBadge: true,
    createdAt: 1734400009000,
  },
  {
    id: 'prod-fruta-dragon-perm',
    title: 'COMPRAR DRAGON PERMANENTE',
    description:
      'Fruta Mítica Dragon Rework permanente com envio imediato direto na sua conta.',
    category: 'Frutas Míticas',
    oldPrice: 250.0,
    price: 237.9,
    imageUrl: '/assets/theblox/fruta_dragon_perm.png',
    badge: 'Mítica',
    hasBakedBadge: true,
    createdAt: 1734400010000,
  },
  {
    id: 'prod-fruta-portal-perm',
    title: 'COMPRAR PORTAL PERMANENTE',
    description:
      'Fruta Lendária Portal permanente ideal para locomoção instantânea entre ilhas e PvP.',
    category: 'Frutas Míticas',
    oldPrice: 122.0,
    price: 99.74,
    imageUrl: '/assets/theblox/fruta_portal_perm.png',
    badge: 'Lendária',
    hasBakedBadge: true,
    createdAt: 1734400011000,
  },
  {
    id: 'prod-fruta-magnetic-perm',
    title: 'COMPRAR MAGNETIC PERMANENTE',
    description:
      'Fruta Mítica Magnetic permanente liberada para equipar a qualquer momento no inventário.',
    category: 'Frutas Míticas',
    oldPrice: 189.9,
    price: 173.9,
    imageUrl: '/assets/theblox/fruta_magnetic_perm.png',
    badge: 'Mítica',
    hasBakedBadge: true,
    createdAt: 1734400012000,
  },
  {
    id: 'prod-fruta-kitsune-perm',
    title: 'FRUTA MÍTICA KITSUNE PERMANENTE',
    description:
      'Fruta Kitsune permanente com velocidade máxima e dano absurdo. Envio imediato via Gift.',
    category: 'Frutas Míticas',
    oldPrice: 129.9,
    price: 79.9,
    imageUrl: '/src/assets/images/roblox_fruta_kitsune_1797561158906.jpg',
    badge: 'Entrega automática',
    hasBakedBadge: false,
    createdAt: 1734400013000,
  },
  // ================= BLOX FRUITS — SKINS DE FRUTAS =================
  {
    id: 'prod-skin-hellfire',
    title: 'HELLFIRE — BLOX FRUITS',
    description:
      'Skin exclusiva Hellfire com efeitos flamejantes sombrios para destaque máximo no servidor.',
    category: 'Skins de Frutas',
    oldPrice: 56.9,
    price: 25.9,
    imageUrl: '/assets/theblox/skin_hellfire.png',
    badge: 'Novo',
    hasBakedBadge: true,
    createdAt: 1734400018000,
  },
  {
    id: 'prod-skin-arcsteel-magnet',
    title: 'ARCSTEEL MAGNET — BLOX FRUITS',
    description:
      'Skin Mítica Arcsteel Magnet com visual cibernético exclusivo e entrega rápida via trade.',
    category: 'Skins de Frutas',
    oldPrice: 319.9,
    price: 178.9,
    imageUrl: '/assets/theblox/skin_arcsteel_magnet.png',
    badge: 'Mítica',
    hasBakedBadge: true,
    createdAt: 1734400019000,
  },
  {
    id: 'prod-skin-yellow-light',
    title: 'SOLAR LIGHT — BLOX FRUITS',
    description:
      'Skin Mítica Solar Light dourada com partículas luminosas e envio rápido via trade seguro.',
    category: 'Skins de Frutas',
    oldPrice: 49.9,
    price: 36.9,
    imageUrl: '/assets/theblox/skin_yellow_light.png',
    badge: 'Mítica',
    hasBakedBadge: true,
    createdAt: 1734400019500,
  },
  {
    id: 'prod-skin-yeti-fiend',
    title: 'YETI FIEND — BLOX FRUITS',
    description:
      'Skin exclusiva Yeti Fiend com visual feroz de gelo e chifres dourados.',
    category: 'Skins de Frutas',
    oldPrice: 94.9,
    price: 81.9,
    imageUrl: '/assets/theblox/skin_yeti_fiend.png',
    badge: 'Entrega automática',
    hasBakedBadge: true,
    createdAt: 1734400020000,
  },

  // ================= BLOX FRUITS — RAÇA V4 =================
  {
    id: 'prod-raca-v4-full-gear',
    title: 'DESPERTAR RAÇA V4 FULL GEAR (ANGEL / SHARK / CYBORG)',
    description:
      'Despertar completo Raça V4 com todas as engrenagens liberadas e domínio máximo.',
    category: 'Raça V4',
    oldPrice: 59.9,
    price: 34.9,
    imageUrl: '/src/assets/images/roblox_raca_v4_1797561161713.jpg',
    badge: 'Entrega automática',
    hasBakedBadge: false,
    createdAt: 1734400021000,
  },
  {
    id: 'prod-raca-v4-draco-ghoul',
    title: 'TRIAL RAÇA V4 (DRACO / GHOUL / MINK) FULL',
    description:
      'Serviço completo de Trials V4 até o nível máximo da sua raça favorita no Third Sea.',
    category: 'Raça V4',
    oldPrice: 49.9,
    price: 29.9,
    imageUrl: '/src/assets/images/roblox_raca_v4_1797561161713.jpg',
    badge: 'Mais vendido',
    hasBakedBadge: false,
    createdAt: 1734400021050,
  },

  // ================= VOX SEAS (ABA PRÓPRIA — FRUTAS E CONTAS DE VOX SEAS) =================
  {
    id: 'prod-vox-elastico-perm',
    title: 'ELÁSTICO PERMANENTE (VOX SEAS)',
    description:
      'Fruta Lendária Elástico permanente no Vox Seas com entrega segura e rápida na sua conta.',
    category: 'Vox Seas',
    oldPrice: 79.3,
    price: 71.29,
    imageUrl: '/assets/theblox/fruta_elastico_perm.png',
    badge: 'Lendária',
    hasBakedBadge: true,
    createdAt: 1734400021100,
  },
  {
    id: 'prod-vox-storm-perm',
    title: 'STORM PERMANENTE (VOX SEAS)',
    description:
      'Fruta meta Storm permanente no Vox Seas com habilidades elétricas AoE de alto impacto.',
    category: 'Vox Seas',
    oldPrice: 118.8,
    price: 106.89,
    imageUrl: '/assets/theblox/fruta_storm_perm.png',
    badge: 'Entrega automática',
    hasBakedBadge: true,
    createdAt: 1734400021200,
  },
  {
    id: 'prod-vox-toxina-perm',
    title: 'TOXINA PERMANENTE (VOX SEAS)',
    description:
      'Fruta Lendária Toxina (Poison) permanente no Vox Seas para combos devastadores em PvP.',
    category: 'Vox Seas',
    oldPrice: 132.0,
    price: 118.79,
    imageUrl: '/assets/theblox/fruta_toxina_perm.png',
    badge: 'Lendária',
    hasBakedBadge: true,
    createdAt: 1734400021300,
  },
  {
    id: 'prod-vox-zen-perm',
    title: 'ZEN PERMANENTE (VOX SEAS)',
    description:
      'Fruta Lendária Zen permanente no Vox Seas com entrega direta e garantia total da loja.',
    category: 'Vox Seas',
    oldPrice: 105.7,
    price: 95.09,
    imageUrl: '/assets/theblox/fruta_zen_perm.png',
    badge: 'Lendária',
    hasBakedBadge: true,
    createdAt: 1734400021400,
  },
  {
    id: 'prod-vox-conta-max',
    title: 'CONTA VOX SEAS LEVEL MAX + ESPADA MÍTICA',
    description:
      'Conta nível máximo no Vox Seas com espada Dark Blade / Umbral Fang e entrega imediata via PIX.',
    category: 'Vox Seas',
    oldPrice: 34.9,
    price: 19.9,
    imageUrl: '/assets/theblox/banner_vox_seas.png',
    badge: 'Entrega automática',
    hasBakedBadge: false,
    createdAt: 1734400021500,
  },
  {
    id: 'prod-vox-fruta-raca-v2',
    title: 'CONTA VOX SEAS + FRUTA MÍTICA + RAÇA V2',
    description:
      'Conta avançada no Vox Seas com fruta rara (Orbit/Eclipse) e Raça V2 (Wyrmborn/Beastborn).',
    category: 'Vox Seas',
    oldPrice: 49.9,
    price: 29.9,
    imageUrl: '/src/assets/images/roblox_conta_level_max_1797561158328.jpg',
    badge: 'Mais vendido',
    hasBakedBadge: false,
    createdAt: 1734400021600,
  },

  // ================= ROUBE UM OVO (ABA SEPARADA) =================
  {
    id: 'prod-ovo-60-70b',
    title: 'CONTA ROUBE UM OVO [60B À 70B/s]',
    description:
      'Conta pronta no jogo Roube Um Ovo gerando entre 60B e 70B por segundo.',
    category: 'Roube Um Ovo',
    oldPrice: 28.9,
    price: 14.9,
    imageUrl: '/assets/theblox/ovo_60_70b.png',
    badge: 'Entrega automática',
    hasBakedBadge: true,
    createdAt: 1734400022000,
  },
  {
    id: 'prod-ovo-70-80b',
    title: 'CONTA ROUBE UM OVO [70B À 80B/s]',
    description:
      'Conta evoluída em Roube Um Ovo gerando de 70B a 80B/s com envio imediato.',
    category: 'Roube Um Ovo',
    oldPrice: 30.9,
    price: 15.9,
    imageUrl: '/assets/theblox/ovo_70_80b.png',
    badge: 'Entrega automática',
    hasBakedBadge: true,
    createdAt: 1734400023000,
  },
  {
    id: 'prod-ovo-80-90b',
    title: 'CONTA ROUBE UM OVO [80B À 90B/s]',
    description:
      'Conta avançada em Roube Um Ovo gerando de 80B a 90B/s pronta para jogar.',
    category: 'Roube Um Ovo',
    oldPrice: 32.9,
    price: 16.9,
    imageUrl: '/assets/theblox/ovo_80_90b.png',
    badge: 'Entrega automática',
    hasBakedBadge: true,
    createdAt: 1734400024000,
  },
  {
    id: 'prod-ovo-90-100b',
    title: 'CONTA ROUBE UM OVO [90B À 100B/s]',
    description:
      'Conta top tier em Roube Um Ovo gerando até 100B/s com entrega automática via PIX.',
    category: 'Roube Um Ovo',
    oldPrice: 34.9,
    price: 17.9,
    imageUrl: '/assets/theblox/ovo_90_100b.png',
    badge: 'Entrega automática',
    hasBakedBadge: true,
    createdAt: 1734400025000,
  },

  // ================= MURDER MYSTERY 2 (ABA SEPARADA) =================
  {
    id: 'prod-mm2-1-godly',
    title: '1 GODLY SURPRESA — MM2',
    description:
      'Receba 1 arma Godly aleatória garantida no Murder Mystery 2 via trade rápido.',
    category: 'Murder Mystery 2',
    oldPrice: 8.3,
    price: 7.9,
    imageUrl: '/assets/theblox/mm2_1_godly.png',
    badge: 'Combo',
    hasBakedBadge: true,
    createdAt: 1734400026000,
  },
  {
    id: 'prod-mm2-2-godlys',
    title: '2 GODLYS SURPRESA — MM2',
    description:
      'Pacote combo com 2 armas Godly sortidas para sua coleção no Murder Mystery 2.',
    category: 'Murder Mystery 2',
    oldPrice: 14.6,
    price: 13.9,
    imageUrl: '/assets/theblox/mm2_2_godlys.png',
    badge: 'Combo',
    hasBakedBadge: true,
    createdAt: 1734400027000,
  },
  {
    id: 'prod-mm2-3-godlys',
    title: '3 GODLYS SURPRESA — MM2',
    description:
      'Combo com 3 armas Godly garantidas no Murder Mystery 2 com desconto especial.',
    category: 'Murder Mystery 2',
    oldPrice: 21.89,
    price: 19.9,
    imageUrl: '/assets/theblox/mm2_3_godlys.png',
    badge: 'Combo',
    hasBakedBadge: true,
    createdAt: 1734400028000,
  },
  {
    id: 'prod-mm2-icewing',
    title: 'ICEWING — MM2',
    description:
      'Foice lendária Ancient Icewing no Murder Mystery 2 com envio rápido via trade.',
    category: 'Murder Mystery 2',
    oldPrice: 11.0,
    price: 9.9,
    imageUrl: '/assets/theblox/mm2_icewing.png',
    badge: 'Mais vendido',
    hasBakedBadge: true,
    createdAt: 1734400029000,
  },

  // ================= 99 NOITES NA FLORESTA (ABA SEPARADA) =================
  {
    id: 'prod-noites-20-diamantes',
    title: '20 DIAMANTES — 99 NOITES',
    description:
      'Pacote com 20 diamantes entregues diretamente na sua conta em 99 Noites na Floresta.',
    category: '99 Noites',
    oldPrice: 5.05,
    price: 4.79,
    imageUrl: '/assets/theblox/noites_20_diamantes.png',
    badge: 'Entregue na sua conta',
    hasBakedBadge: true,
    createdAt: 1734400030000,
  },
  {
    id: 'prod-noites-100-diamantes',
    title: '100 DIAMANTES — 99 NOITES',
    description:
      'Pacote com 100 diamantes para desbloquear itens e classes em 99 Noites na Floresta.',
    category: '99 Noites',
    oldPrice: 19.85,
    price: 18.9,
    imageUrl: '/assets/theblox/noites_100_diamantes.png',
    badge: 'Entregue na sua conta',
    hasBakedBadge: true,
    createdAt: 1734400031000,
  },
  {
    id: 'prod-noites-250-diamantes',
    title: '250 DIAMANTES — 99 NOITES',
    description:
      'Saco com 250 diamantes enviados direto na sua conta em 99 Noites na Floresta.',
    category: '99 Noites',
    oldPrice: 49.35,
    price: 46.9,
    imageUrl: '/assets/theblox/noites_250_diamantes.png',
    badge: 'Entregue na sua conta',
    hasBakedBadge: true,
    createdAt: 1734400032000,
  },
  {
    id: 'prod-noites-700-diamantes',
    title: '700 DIAMANTES — 99 NOITES',
    description:
      'Super pacote com 700 diamantes entregues na hora em 99 Noites na Floresta.',
    category: '99 Noites',
    oldPrice: 123.8,
    price: 117.9,
    imageUrl: '/assets/theblox/noites_700_diamantes.png',
    badge: 'Entregue na sua conta',
    hasBakedBadge: true,
    createdAt: 1734400033000,
  },

  // ================= OUTROS JOGOS (+10 JOGOS DO CATÁLOGO) =================
  {
    id: 'prod-outro-slayers2',
    title: 'SLAYERS 2 — CONTA CLÃ SUPREMO + RESPIRAÇÃO',
    description:
      'Conta forte em Slayers 2 com clã lendário, respiração despertada e itens raros.',
    category: 'Outros Jogos',
    oldPrice: 39.9,
    price: 24.9,
    imageUrl: '/assets/theblox/jogo_slayers2.png',
    badge: 'Entrega automática',
    hasBakedBadge: false,
    createdAt: 1734400034000,
  },
  {
    id: 'prod-outro-anime-piece',
    title: 'ANIME PIECE — CONTA LEVEL MAX + ESPADA MÍTICA',
    description:
      'Conta evoluída em Anime Piece com fruta mítica, espada rara e bônus de gemas.',
    category: 'Outros Jogos',
    oldPrice: 34.9,
    price: 19.9,
    imageUrl: '/assets/theblox/jogo_anime_piece.png',
    badge: 'Mais vendido',
    hasBakedBadge: false,
    createdAt: 1734400035000,
  },
  {
    id: 'prod-outro-shindo-life',
    title: 'SHINDO LIFE — CONTA BLOODLINE RARA + SPINS',
    description:
      'Conta com Bloodlines míticas desbloqueadas, modos Bijuu e reserva de Spins.',
    category: 'Outros Jogos',
    oldPrice: 29.9,
    price: 17.9,
    imageUrl: '/assets/theblox/jogo_shindo_life.png',
    badge: 'Entrega automática',
    hasBakedBadge: false,
    createdAt: 1734400036000,
  },
  {
    id: 'prod-outro-jardim2',
    title: 'CRESCER UM JARDIM 2 — PACOTE PETS MÍTICOS',
    description:
      'Combo com pets míticos e sementes raras para multiplicar seus ganhos em Crescer Um Jardim 2.',
    category: 'Outros Jogos',
    oldPrice: 22.9,
    price: 12.9,
    imageUrl: '/assets/theblox/jogo_jardim2.png',
    badge: 'Entrega automática',
    hasBakedBadge: false,
    createdAt: 1734400037000,
  },
  {
    id: 'prod-outro-adopt-me',
    title: 'ADOPT ME! — PET LENDÁRIO RIDE & FLY',
    description:
      'Pet Lendário com poções Ride e Fly entregues via trade seguro dentro do Adopt Me!.',
    category: 'Outros Jogos',
    oldPrice: 29.9,
    price: 18.9,
    imageUrl: '/assets/theblox/jogo_adopt_me.png',
    badge: 'Mais vendido',
    hasBakedBadge: false,
    createdAt: 1734400038000,
  },
  {
    id: 'prod-outro-hospital',
    title: 'HOSPITAL DE ANIMAIS — MOEDAS + PET VIP',
    description:
      'Pacote de recursos e pet VIP exclusivo para evoluir rápido no Hospital de Animais.',
    category: 'Outros Jogos',
    oldPrice: 19.9,
    price: 11.9,
    imageUrl: '/assets/theblox/jogo_hospital_animais.png',
    badge: 'Entrega automática',
    hasBakedBadge: false,
    createdAt: 1734400039000,
  },
  {
    id: 'prod-outro-fuga',
    title: 'FUGA DE TECLADO DE VELOCIDADE — VIP + TRAILS',
    description:
      'Desbloqueio de itens especiais, trilhas raras e multiplicadores em Fuga de Teclado.',
    category: 'Outros Jogos',
    oldPrice: 18.9,
    price: 9.9,
    imageUrl: '/assets/theblox/jogo_fuga_teclado.png',
    badge: 'Entrega automática',
    hasBakedBadge: false,
    createdAt: 1734400040000,
  },
  {
    id: 'prod-outro-fish-it',
    title: 'FISH IT! — VARA MÍTICA + PEIXES SECRETOS',
    description:
      'Equipamento lendário de pesca e peixes de alto valor entregues via trade em Fish It!.',
    category: 'Outros Jogos',
    oldPrice: 24.9,
    price: 14.9,
    imageUrl: '/assets/theblox/jogo_fish_it.png',
    badge: 'Entrega automática',
    hasBakedBadge: false,
    createdAt: 1734400041000,
  },
  {
    id: 'prod-outro-brainrot',
    title: 'ROUBE UM BRAINROT — CONTA PERSONAGENS SECRETOS',
    description:
      'Conta com personagens Secret e Mythic gerando alto lucro por segundo em Roube Um Brainrot.',
    category: 'Outros Jogos',
    oldPrice: 32.9,
    price: 18.9,
    imageUrl: '/assets/theblox/jogo_roube_brainrot.png',
    badge: 'Mais vendido',
    hasBakedBadge: false,
    createdAt: 1734400042000,
  },
  {
    id: 'prod-outro-anime-pixel',
    title: 'ANIME PIXEL LEGENDS — CONTA RANK S + GEMAS',
    description:
      'Conta forte em Anime Pixel Legends com heróis míticos Rank S e pacote de gemas.',
    category: 'Outros Jogos',
    oldPrice: 27.9,
    price: 15.9,
    imageUrl: '/assets/theblox/jogo_anime_pixel.png',
    badge: 'Entrega automática',
    hasBakedBadge: false,
    createdAt: 1734400043000,
  },
];

export const INITIAL_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'LucasM_BR',
    productPurchased: 'FRUTA MÍTICA INVENTÁRIO + LEVEL MAX + GODHUMAN',
    rating: 5,
    comment:
      'Paguei no PIX e recebi os dados da conta na hora. Veio exatamente com Godhuman e fruta mítica no inventário!',
    approved: true,
    createdAt: '16/12/2026',
  },
  {
    id: 'rev-2',
    author: 'KauanPvP99',
    productPurchased: 'COMPRAR DRAGON PERMANENTE',
    rating: 5,
    comment:
      'Muito rápido! O cupom NATAL funcionou certinho no checkout e o gift caiu em menos de 3 minutos na minha conta.',
    approved: true,
    createdAt: '15/12/2026',
  },
  {
    id: 'rev-3',
    author: 'Rafael_Zoro',
    productPurchased: 'ICEWING — MM2',
    rating: 5,
    comment:
      'Comprei minha Icewing do MM2 e 2x Maestria juntos. Atendimento excelente e entrega super rápida.',
    approved: true,
    createdAt: '14/12/2026',
  },
  {
    id: 'rev-4',
    author: 'MatheusBlox',
    productPurchased: '250 DIAMANTES — 99 NOITES',
    rating: 5,
    comment:
      'Terceira vez que compro na Blox Story. Preço justo e entrega automática no PIX sem enrolação.',
    approved: true,
    createdAt: '12/12/2026',
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'PED-8492',
    customerEmail: 'lucasm.br@gmail.com',
    customerNick: 'LucasM_BR',
    items: [
      {
        productId: 'prod-conta-fruta-mitica-max',
        title: 'FRUTA MÍTICA INVENTÁRIO + LEVEL MAX + GODHUMAN',
        quantity: 1,
        unitPrice: 5.9,
      },
    ],
    subtotal: 5.9,
    discountPercent: 10,
    couponCode: 'NATAL',
    total: 5.31,
    pixCode: '19989336165',
    status: 'Entregue',
    createdAt: '17/12/2026 14:22',
    delivery: {
      username: 'BloxStory_49210',
      password: 'BxKm84#29z',
      collectedItemsNote:
        'Conta simulada criada · Itens coletados no jogo (FRUTA MÍTICA INVENTÁRIO + LEVEL MAX + GODHUMAN) · Usuário e senha prontos',
      generatedAt: '17/12/2026 14:25',
      emailDispatchedAt: '17/12/2026 14:25',
      message:
        'Olá, LucasM_BR!\n\nSeu pagamento via PIX foi confirmado pelo administrador da BLOX STORY (Pedido PED-8492).\nNossa equipe preparou a conta com os itens do seu pedido já coletados no inventário:\n\n• 1x FRUTA MÍTICA INVENTÁRIO + LEVEL MAX + GODHUMAN\n\n=== DADOS DE ACESSO DA CONTA ===\nUsuário: BloxStory_49210\nSenha: BxKm84#29z\n\nDica de segurança: após entrar na conta, recomendamos alterar a senha e vincular um e-mail/PIN de proteção nas configurações.\n\nQualquer dúvida, fale com nosso suporte online na BLOX STORY!',
    },
  },
  {
    id: 'PED-8493',
    customerEmail: 'gabriel.swordsman@gmail.com',
    customerNick: 'Gabriel_Swordsman',
    items: [
      {
        productId: 'prod-gp-2x-maestria',
        title: 'COMPRAR 2X MAESTRIA',
        quantity: 1,
        unitPrice: 20.99,
      },
    ],
    subtotal: 20.99,
    discountPercent: 0,
    couponCode: null,
    total: 20.99,
    pixCode: '19989336165',
    status: 'Pendente',
    createdAt: '17/12/2026 17:45',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Como funciona a entrega automática via PIX?',
    answer:
      'Assim que você finaliza o pedido com seu nick do Roblox ou Discord e realiza o pagamento PIX, o sistema gera imediatamente seu protocolo de entrega. Para contas e gamepasses em estoque, a liberação ocorre em segundos.',
  },
  {
    id: 'faq-2',
    question: 'As contas Level Max possuem e-mail vinculado?',
    answer:
      'Todas as contas Level Max são entregues sem vínculo prévio (Unverified), permitindo que você altere a senha e adicione seu próprio e-mail e verificação em duas etapas logo após receber.',
  },
  {
    id: 'faq-3',
    question: 'Como recebo minhas Frutas Permanentes, Gamepasses, MM2 ou Diamantes?',
    answer:
      'Gamepasses e Frutas Permanentes (Blox Fruits e Vox Seas) são enviados via Gift no jogo. Itens de Murder Mystery 2, Adopt Me! e Skins de Frutas são entregues via Trade seguro, e Diamantes de 99 Noites na Floresta caem direto na sua conta usando o nick informado no checkout.',
  },
  {
    id: 'faq-4',
    question: 'Quais cupons de desconto estão ativos na loja?',
    answer:
      'Você pode aplicar o cupom NATAL (ou BLOX10) diretamente no modal de checkout para garantir 10% de desconto imediato no valor total da sua compra via PIX.',
  },
  {
    id: 'faq-5',
    question: 'Como posso entrar para a equipe da BLOX STORY?',
    answer:
      'Clique no botão "Cargos" no topo do site e preencha o formulário de alistamento na seção "Quer fazer parte da equipe? Aliste-se!" informando seu nick e o cargo desejado.',
  },
];

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function calculateDiscountPercent(oldPrice: number, price: number): number {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}
