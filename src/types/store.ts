export type ProductCategory =
  | 'Contas Level Max'
  | 'Frutas Míticas'
  | 'Skins de Frutas'
  | 'Raça V4'
  | 'Gamepasses'
  | 'Vox Seas'
  | 'Roube Um Ovo'
  | 'Murder Mystery 2'
  | '99 Noites'
  | 'Outros Jogos';

export type GameTab =
  | 'Todos'
  | 'Blox Fruits'
  | 'Vox Seas'
  | 'Murder Mystery 2'
  | '99 Noites'
  | 'Roube Um Ovo'
  | 'Outros Jogos';

export type BloxFruitsSubFilter =
  | 'Tudo de Blox Fruits'
  | 'Contas Level Max'
  | 'Frutas Míticas'
  | 'Skins de Frutas'
  | 'Raça V4'
  | 'Gamepasses';

export type SortOption = 'default' | 'price_asc' | 'price_desc' | 'discount_desc';

export type StaffRole = 'Dono' | 'Gerente' | 'Admin' | 'Moderador';

export interface Product {
  id: string;
  title: string;
  description: string;
  category: ProductCategory;
  oldPrice: number;
  price: number;
  imageUrl: string;
  badge: string;
  hasBakedBadge?: boolean;
  createdAt: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderAccountDelivery {
  username: string;
  password: string;
  message: string;
  collectedItemsNote: string;
  generatedAt: string;
  emailDispatchedAt: string | null;
}

export interface Order {
  id: string;
  customerEmail: string;
  customerNick: string;
  items: {
    productId: string;
    title: string;
    quantity: number;
    unitPrice: number;
  }[];
  subtotal: number;
  discountPercent: number;
  couponCode: string | null;
  total: number;
  pixCode: string;
  status: 'Pendente' | 'Entregue';
  createdAt: string;
  delivery?: OrderAccountDelivery;
}

export interface CustomerReview {
  id: string;
  author: string;
  productPurchased: string;
  rating: number;
  comment: string;
  approved: boolean;
  createdAt: string;
}

export interface RecruitmentApplication {
  id: string;
  nick: string;
  desiredRole: StaffRole;
  reason: string;
  createdAt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface GameShortcut {
  id: string;
  title: string;
  imageUrl: string;
  targetGame: GameTab;
  targetSubFilter?: BloxFruitsSubFilter;
  targetSearch?: string;
}
