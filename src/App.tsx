import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpDown,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  Crown,
  Flame,
  Gamepad2,
  Gift,
  Heart,
  LogOut,
  MessageSquarePlus,
  PackageSearch,
  Plus,
  PlusCircle,
  Search,
  ShieldCheck,
  ShoppingCart,
  Star,
  Trash2,
  Users,
  X,
  Zap,
} from 'lucide-react';
import {
  BloxFruitsSubFilter,
  CartItem,
  CustomerReview,
  GameTab,
  Order,
  OrderAccountDelivery,
  Product,
  RecruitmentApplication,
  SortOption,
  StaffRole,
} from './types/store';
import {
  BLOX_FRUITS_CATEGORIES,
  BLOX_FRUITS_SUBFILTERS,
  FAQ_ITEMS,
  FEATURED_GAME_BANNERS,
  GAME_TABS,
  HERO_BANNER_IMAGE,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_REVIEWS,
  calculateDiscountPercent,
  formatBRL,
} from './data/initialData';
import { ProductArtwork } from './components/ProductArtwork';
import { CheckoutModal } from './components/CheckoutModal';
import { CartDrawer } from './components/CartDrawer';
import { FavoritesModal } from './components/FavoritesModal';
import { RolesModal } from './components/RolesModal';
import { AddProductModal } from './components/AddProductModal';
import { StaffManagementModal, StaffPanelTab } from './components/StaffManagementModal';
import { AllGamesModal } from './components/AllGamesModal';
import { MyOrdersModal } from './components/MyOrdersModal';

const STORAGE_KEYS = {
  PRODUCTS: 'bloxstory_products_v4',
  LEGACY_PRODUCTS_V3: 'bloxstory_products_v3',
  LEGACY_PRODUCTS_V2: 'bloxstore_products_v2',
  LEGACY_PRODUCTS_V1: 'bloxstore_products_v1',
  ROLE: 'bloxstore_staff_role_v1',
  FAVORITES: 'bloxstore_favorites_v1',
  CART: 'bloxstore_cart_v1',
  ORDERS: 'bloxstory_orders_v2',
  LEGACY_ORDERS_V1: 'bloxstore_orders_v1',
  REVIEWS: 'bloxstore_reviews_v1',
  APPLICATIONS: 'bloxstore_applications_v1',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function loadInitialProducts(): Product[] {
  try {
    const v4Raw = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    if (v4Raw) {
      return JSON.parse(v4Raw) as Product[];
    }
    const initialIds = new Set(INITIAL_PRODUCTS.map((p) => p.id));
    for (const legacyKey of [
      STORAGE_KEYS.LEGACY_PRODUCTS_V3,
      STORAGE_KEYS.LEGACY_PRODUCTS_V2,
      STORAGE_KEYS.LEGACY_PRODUCTS_V1,
    ]) {
      const legacyRaw = localStorage.getItem(legacyKey);
      if (legacyRaw) {
        const legacyList = JSON.parse(legacyRaw) as Product[];
        const customAdded = legacyList.filter(
          (p) =>
            !initialIds.has(p.id) &&
            p.id.startsWith('prod-17')
        );
        return [...customAdded, ...INITIAL_PRODUCTS];
      }
    }
  } catch {
    // Fallback cleanly
  }
  return INITIAL_PRODUCTS;
}

export default function App() {
  // Persistent store states
  const [products, setProducts] = useState<Product[]>(loadInitialProducts);
  const [currentRole, setCurrentRole] = useState<StaffRole | null>(() =>
    loadFromStorage<StaffRole | null>(STORAGE_KEYS.ROLE, null)
  );
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    loadFromStorage<string[]>(STORAGE_KEYS.FAVORITES, [])
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadFromStorage<CartItem[]>(STORAGE_KEYS.CART, [])
  );
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const v2Raw = localStorage.getItem(STORAGE_KEYS.ORDERS);
      if (v2Raw) return JSON.parse(v2Raw) as Order[];
      const v1Raw = localStorage.getItem(STORAGE_KEYS.LEGACY_ORDERS_V1);
      if (v1Raw) {
        const legacy = JSON.parse(v1Raw) as Order[];
        const initialIds = new Set(INITIAL_ORDERS.map((o) => o.id));
        const customOrders = legacy
          .filter((o) => !initialIds.has(o.id))
          .map((o) => ({
            ...o,
            customerEmail: o.customerEmail || '',
          }));
        return [...customOrders, ...INITIAL_ORDERS];
      }
    } catch {
      // Fallback cleanly
    }
    return INITIAL_ORDERS;
  });
  const [reviews, setReviews] = useState<CustomerReview[]>(() =>
    loadFromStorage<CustomerReview[]>(STORAGE_KEYS.REVIEWS, INITIAL_REVIEWS)
  );
  const [applications, setApplications] = useState<RecruitmentApplication[]>(() =>
    loadFromStorage<RecruitmentApplication[]>(STORAGE_KEYS.APPLICATIONS, [])
  );

  // Filter & UI states
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGameTab, setActiveGameTab] = useState<GameTab>('Todos');
  const [bloxSubFilter, setBloxSubFilter] =
    useState<BloxFruitsSubFilter>('Tudo de Blox Fruits');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [toast, setToast] = useState<{
    message: string;
    actionLabel?: string;
    onAction?: () => void;
  } | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Modal states
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isRolesOpen, setIsRolesOpen] = useState(false);
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [isAllGamesOpen, setIsAllGamesOpen] = useState(false);
  const [myOrdersState, setMyOrdersState] = useState<{
    open: boolean;
    query: string;
  }>({ open: false, query: '' });
  const [staffPanelState, setStaffPanelState] = useState<{
    open: boolean;
    tab: StaffPanelTab;
  }>({ open: false, tab: 'reviews_orders' });
  const [checkoutState, setCheckoutState] = useState<{
    open: boolean;
    items: CartItem[];
    fromCart: boolean;
  }>({ open: false, items: [], fromCart: false });

  // Customer review submission form
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewProduct, setReviewProduct] = useState(
    () => INITIAL_PRODUCTS[0]?.title ?? ''
  );
  const [reviewComment, setReviewComment] = useState('');
  const [reviewFeedback, setReviewFeedback] = useState<string | null>(null);

  const showToast = (
    message: string,
    actionLabel?: string,
    onAction?: () => void
  ) => {
    setToast({ message, actionLabel, onAction });
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2600);
  };

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    } catch {
      // Ignore storage quota errors
    }
  }, [products]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ROLE, JSON.stringify(currentRole));
  }, [currentRole]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(applications));
  }, [applications]);

  // Role permission flags
  const canManageProducts = currentRole === 'Dono' || currentRole === 'Gerente';
  const canManageReviewsAndOrders = currentRole !== null;
  const canViewApplications =
    currentRole === 'Dono' || currentRole === 'Gerente' || currentRole === 'Admin';

  // Filtered & sorted products
  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((product) => {
      let matchesTab = true;
      if (activeGameTab === 'Blox Fruits') {
        const isBloxProduct = BLOX_FRUITS_CATEGORIES.includes(product.category);
        matchesTab =
          isBloxProduct &&
          (bloxSubFilter === 'Tudo de Blox Fruits' ||
            product.category === bloxSubFilter);
      } else if (activeGameTab !== 'Todos') {
        matchesTab = product.category === activeGameTab;
      }

      const matchesSearch =
        !query ||
        product.title.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      return matchesTab && matchesSearch;
    });

    if (sortBy === 'price_asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price_desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'discount_desc') {
      return [...list].sort(
        (a, b) =>
          calculateDiscountPercent(b.oldPrice, b.price) -
          calculateDiscountPercent(a.oldPrice, a.price)
      );
    }
    return list;
  }, [products, activeGameTab, bloxSubFilter, searchQuery, sortBy]);

  const favoriteProducts = useMemo(
    () => products.filter((p) => favoriteIds.includes(p.id)),
    [products, favoriteIds]
  );

  const approvedReviews = useMemo(
    () => reviews.filter((r) => r.approved),
    [reviews]
  );

  const cartTotalCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  // Handlers
  const handleSelectGame = (
    game: GameTab,
    subFilter?: BloxFruitsSubFilter,
    searchHint?: string
  ) => {
    setActiveGameTab(game);
    setBloxSubFilter(subFilter ?? 'Tudo de Blox Fruits');
    setSearchQuery(searchHint ?? '');
    const el = document.getElementById('vitrine');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleFavorite = (productId: string) => {
    const exists = favoriteIds.includes(productId);
    setFavoriteIds((prev) =>
      exists ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
    showToast(
      exists ? 'Removido dos favoritos.' : 'Salvo nos favoritos!',
      exists ? undefined : 'Ver favoritos',
      exists ? undefined : () => setIsFavoritesOpen(true)
    );
  };

  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast('Adicionado ao carrinho!', 'Abrir carrinho', () =>
      setIsCartOpen(true)
    );
  };

  const handleUpdateCartQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleBuyNow = (product: Product) => {
    setCheckoutState({
      open: true,
      items: [{ product, quantity: 1 }],
      fromCart: false,
    });
  };

  const handleProceedCartCheckout = () => {
    if (cart.length === 0) return;
    setIsCartOpen(false);
    setCheckoutState({
      open: true,
      items: cart,
      fromCart: true,
    });
  };

  const handleOrderComplete = (order: Order, clearCart: boolean) => {
    setOrders((prev) => [order, ...prev]);
    if (clearCart) {
      setCart([]);
    }
  };

  const handleAddProduct = (newProduct: Product) => {
    if (!canManageProducts) return;
    setProducts((prev) => [newProduct, ...prev]);
  };

  const handleDeleteProduct = (productId: string) => {
    if (!canManageProducts) return;
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    setFavoriteIds((prev) => prev.filter((id) => id !== productId));
  };

  const handleSubmitApplication = (app: RecruitmentApplication) => {
    setApplications((prev) => [app, ...prev]);
  };

  const handleApproveReview = (reviewId: string) => {
    if (!canManageReviewsAndOrders) return;
    setReviews((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, approved: true } : r))
    );
  };

  const handleDeleteReview = (reviewId: string) => {
    if (!canManageReviewsAndOrders) return;
    setReviews((prev) => prev.filter((r) => r.id !== reviewId));
  };

  const handleConfirmOrderDelivery = (
    orderId: string,
    delivery: OrderAccountDelivery
  ) => {
    if (!canManageReviewsAndOrders) return;
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, status: 'Entregue', delivery } : o
      )
    );
    showToast(`Pagamento confirmado e conta liberada (${orderId})!`);
  };

  const handleUpdateOrderDelivery = (
    orderId: string,
    delivery: OrderAccountDelivery
  ) => {
    if (!canManageReviewsAndOrders) return;
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, delivery } : o))
    );
    showToast(`Dados da conta atualizados (${orderId}).`);
  };

  const handleReopenOrderPending = (orderId: string) => {
    if (!canManageReviewsAndOrders) return;
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: 'Pendente' } : o))
    );
  };

  const handleDeleteApplication = (applicationId: string) => {
    if (!canViewApplications) return;
    setApplications((prev) => prev.filter((a) => a.id !== applicationId));
  };

  const handleSubmitCustomerReview = (e: React.FormEvent) => {
    e.preventDefault();
    const author = reviewAuthor.trim();
    const comment = reviewComment.trim();
    if (author.length < 2 || comment.length < 8) {
      setReviewFeedback('Preencha seu nick e um comentário de avaliação válido.');
      return;
    }
    const newRev: CustomerReview = {
      id: `rev-${Date.now()}`,
      author,
      productPurchased: reviewProduct,
      rating: 5,
      comment,
      approved: false,
      createdAt: new Date().toLocaleDateString('pt-BR'),
    };
    setReviews((prev) => [newRev, ...prev]);
    setReviewAuthor('');
    setReviewComment('');
    setShowReviewForm(false);
    setReviewFeedback(
      'Avaliação enviada! Ela será exibida após aprovação da moderação.'
    );
  };

  return (
    <div className="min-h-screen bg-[#050B1C] text-zinc-100">
      {/* Top Festive & PIX Announcement Bar */}
      <div className="border-b border-red-900/40 bg-gradient-to-r from-[#7F1D1D] via-[#991B1B] to-[#7F1D1D] px-4 py-2 text-center text-xs font-semibold text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5 text-amber-300">
            <Zap className="h-3.5 w-3.5" />
            Entrega automática via PIX
          </span>
          <span aria-hidden="true" className="text-red-200/60">
            ·
          </span>
          <span>Suporte online</span>
          <span aria-hidden="true" className="hidden text-red-200/60 sm:inline">
            ·
          </span>
          <span className="hidden text-amber-200 sm:inline">
            Use o cupom NATAL no checkout para 10% de desconto
          </span>
        </div>
      </div>

      {/* Main Header (compact single row on mobile to respect sticky height budget) */}
      <header className="sticky top-0 z-40 border-b border-blue-900/50 bg-[#070F26]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:gap-6">
          {/* Brand Wordmark */}
          <a
            href="#"
            className="font-display flex shrink-0 items-center gap-2 whitespace-nowrap text-lg font-extrabold tracking-tight text-white sm:text-xl"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-400 to-blue-600 text-xs font-black text-white shadow-md shadow-sky-500/25">
              BX
            </span>
            <span>
              BLOX <span className="text-sky-400">STORY</span>
            </span>
          </a>

          {/* Desktop Real-time Search Bar */}
          <div className="hidden max-w-md flex-1 lg:block">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-blue-300/60" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar produtos, contas, frutas, Vox Seas, MM2..."
                aria-label="Pesquisar produtos"
                className="w-full rounded-xl border border-blue-800/60 bg-[#0B173B] py-2 pr-4 pl-10 text-sm text-white placeholder:text-blue-200/45 transition-colors focus:border-sky-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Actions: Pedidos, Favorites, Cart, Cargos */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setMyOrdersState({ open: true, query: '' })}
              aria-label="Ver meus pedidos"
              className="relative inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl border border-blue-800/60 bg-[#0B173B] px-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-sky-400/60 hover:text-white sm:px-3"
            >
              <PackageSearch className="h-4 w-4 text-sky-400" />
              <span className="hidden md:inline">Pedidos</span>
            </button>

            <button
              type="button"
              onClick={() => setIsFavoritesOpen(true)}
              aria-label="Abrir favoritos"
              className="relative inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl border border-blue-800/60 bg-[#0B173B] px-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-sky-400/60 hover:text-white sm:px-3"
            >
              <Heart
                className={`h-4 w-4 ${
                  favoriteIds.length > 0 ? 'fill-violet-400 text-violet-400' : 'text-blue-300'
                }`}
              />
              <span className="hidden sm:inline">Favoritos</span>
              {favoriteIds.length > 0 && (
                <span className="font-mono text-xs font-bold tabular-nums text-violet-300">
                  {favoriteIds.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Abrir carrinho"
              className="relative inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl border border-blue-800/60 bg-[#0B173B] px-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-sky-400/60 hover:text-white sm:px-3"
            >
              <ShoppingCart className="h-4 w-4 text-sky-400" />
              <span className="hidden sm:inline">Carrinho</span>
              <span className="flex h-5 min-w-5 items-center justify-center rounded-md bg-sky-500/25 px-1.5 font-mono text-xs font-bold tabular-nums text-sky-300">
                {cartTotalCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsRolesOpen(true)}
              className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-sky-500 to-violet-600 px-3.5 text-xs font-bold text-white shadow-lg shadow-sky-500/20 transition-all hover:brightness-110 sm:px-4"
            >
              <Crown className="h-3.5 w-3.5" />
              Cargos
            </button>
          </div>
        </div>

        {/* Staff Session Toolbar when logged in */}
        {currentRole && (
          <div className="border-t border-blue-900/50 bg-[#091433] px-4 py-2 sm:px-6">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-2 text-xs text-zinc-300">
                <ShieldCheck className="h-4 w-4 text-sky-400" />
                <span>
                  Logado como: <strong className="text-white">{currentRole}</strong>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {canManageProducts && (
                  <button
                    type="button"
                    onClick={() => setIsAddProductOpen(true)}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-amber-400 px-3 py-1.5 text-xs font-extrabold text-zinc-950 transition-colors hover:bg-amber-300"
                  >
                    <PlusCircle className="h-3.5 w-3.5" />
                    Painel: Adicionar Produto
                  </button>
                )}

                {canManageReviewsAndOrders && (
                  <button
                    type="button"
                    onClick={() =>
                      setStaffPanelState({ open: true, tab: 'reviews_orders' })
                    }
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-blue-700/70 bg-[#0D1E4D] px-3 py-1.5 text-xs font-semibold text-zinc-100 transition-colors hover:border-sky-400"
                  >
                    <ClipboardList className="h-3.5 w-3.5 text-sky-400" />
                    Gerenciar Avaliações e Pedidos
                  </button>
                )}

                {canViewApplications && (
                  <button
                    type="button"
                    onClick={() =>
                      setStaffPanelState({ open: true, tab: 'applications' })
                    }
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-violet-500/40 bg-violet-500/20 px-3 py-1.5 text-xs font-semibold text-violet-200 transition-colors hover:bg-violet-500/30"
                  >
                    <Users className="h-3.5 w-3.5" />
                    Alistamentos ({applications.length})
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setCurrentRole(null)}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-blue-900 bg-[#060E26] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:text-white"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sair
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Mobile/Tablet Search Bar (scrolls cleanly out of sticky header) */}
        <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6 lg:hidden">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-blue-300/60" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar produtos, contas, frutas, Vox Seas, MM2..."
              aria-label="Pesquisar produtos no celular"
              className="w-full rounded-xl border border-blue-800/60 bg-[#0B173B] py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-blue-200/45 transition-colors focus:border-sky-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Hero Section matching Christmas banner */}
        <section className="mx-auto max-w-7xl px-4 pt-4 pb-6 sm:px-6">
          <div className="overflow-hidden rounded-3xl border border-blue-500/35 bg-[#091538] shadow-2xl shadow-blue-950/50">
            <div className="grid items-center lg:grid-cols-12">
              <div className="relative flex items-center justify-center bg-[#060E26] p-3 lg:col-span-5">
                <img
                  src={HERO_BANNER_IMAGE}
                  alt="Banner promocional Feliz Natal Blox Store com personagens Roblox e frutas míticas"
                  referrerPolicy="no-referrer"
                  className="max-h-44 w-full rounded-2xl object-contain sm:max-h-52"
                />
              </div>

              <div className="flex flex-col justify-center p-5 sm:p-7 lg:col-span-7">
                <p className="text-xs font-bold tracking-wider text-sky-400 uppercase">
                  Entrega automática via PIX · Suporte online
                </p>
                <h1 className="font-display mt-2 text-balance text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Contas, Frutas Permanentes, Gamepasses e Diamantes na Hora
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-blue-100/75">
                  Pague no PIX e receba imediatamente seus itens de Blox Fruits,
                  Vox Seas, Roube Um Ovo, Murder Mystery 2 e 99 Noites na Floresta.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="#vitrine"
                    className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-b from-sky-400 to-blue-600 px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-blue-600/30 transition-all hover:brightness-110"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Ver Produtos
                  </a>
                  <a
                    href="#faq"
                    className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-b from-emerald-400 to-emerald-600 px-5 py-3 text-sm font-extrabold text-zinc-950 shadow-lg shadow-emerald-600/20 transition-all hover:brightness-110"
                  >
                    Suporte Online
                  </a>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-blue-800/50 pt-4 text-xs text-blue-200/75">
                  <span>+4.200 avaliações 5★</span>
                  <span aria-hidden="true">·</span>
                  <span>Cupom NATAL (10% OFF)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Game Banners Strip + "Ver Todos os Jogos" button like IMG_1486 & IMG_1487 */}
          <div className="mt-6">
            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
              {FEATURED_GAME_BANNERS.map((banner) => (
                <button
                  key={banner.id}
                  type="button"
                  onClick={() =>
                    handleSelectGame(banner.targetGame, banner.targetSubFilter)
                  }
                  className="group relative overflow-hidden rounded-xl border border-blue-500/35 bg-[#091538] transition-all hover:-translate-y-0.5 hover:border-sky-400"
                >
                  <div className="h-14 w-full overflow-hidden sm:h-16">
                    <img
                      src={banner.imageUrl}
                      alt={banner.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setIsAllGamesOpen(true)}
              className="mt-3 flex w-full items-center justify-between gap-4 rounded-2xl border border-sky-400/40 bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#3B82F6] px-5 py-3.5 text-left shadow-lg shadow-blue-600/20 transition-all hover:brightness-110"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                  <Gamepad2 className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-display block text-sm font-extrabold tracking-wide text-white uppercase sm:text-base">
                    Ver Todos os Jogos (+10 jogos além destes)
                  </span>
                  <span className="block text-xs text-blue-100">
                    Slayers 2, Anime Piece, Shindo Life, Adopt Me!, Fish It! e mais
                  </span>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 shrink-0 text-white" />
            </button>
          </div>
        </section>

        {/* Product Showcase & Category Filters */}
        <section id="vitrine" className="mx-auto max-w-7xl px-4 pt-4 pb-16 sm:px-6">
          <div className="flex flex-col justify-between gap-3 border-b border-blue-900/50 pb-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                Catálogo Completo
              </h2>
              <p className="mt-1 text-sm text-blue-200/70">
                Selecione um jogo para filtrar ou clique em Comprar para pagar via PIX.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex items-center">
                <ArrowUpDown className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-sky-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Ordenar produtos"
                  className="rounded-xl border border-blue-800/70 bg-[#0A1638] py-1.5 pr-3 pl-8 text-xs font-semibold text-blue-100 focus:border-sky-400 focus:outline-none"
                >
                  <option value="default">Ordenar: Padrão</option>
                  <option value="price_asc">Menor preço</option>
                  <option value="price_desc">Maior preço</option>
                  <option value="discount_desc">Maior desconto</option>
                </select>
              </div>
              <span className="font-mono text-xs tabular-nums text-sky-300">
                {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'item disponível' : 'itens disponíveis'}
              </span>
            </div>
          </div>

          {searchQuery.trim() && (
            <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-sky-500/30 bg-sky-500/10 px-3.5 py-2 text-xs text-sky-200">
              <span>
                Mostrando resultados para{' '}
                <strong className="text-white">“{searchQuery.trim()}”</strong>
              </span>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="inline-flex items-center gap-1 font-semibold text-sky-300 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
                Limpar busca
              </button>
            </div>
          )}

          {/* Primary Game Tabs */}
          <div
            className="mt-5 flex gap-2 overflow-x-auto pb-2"
            role="tablist"
            aria-label="Filtrar produtos por jogo"
          >
            {GAME_TABS.map((game) => {
              const isActive = activeGameTab === game;
              return (
                <button
                  key={game}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveGameTab(game);
                    setSearchQuery('');
                    if (game !== 'Blox Fruits') {
                      setBloxSubFilter('Tudo de Blox Fruits');
                    }
                  }}
                  className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                    isActive
                      ? 'bg-gradient-to-r from-sky-400 to-blue-600 text-white shadow-md shadow-sky-500/25'
                      : 'border border-blue-800/70 bg-[#0A1638] text-blue-100/80 hover:border-sky-400/60 hover:text-white'
                  }`}
                >
                  {game}
                </button>
              );
            })}
          </div>

          {/* Blox Fruits Sub-tabs (Contas Level Max, Frutas Míticas, Skins de Frutas, Raça V4, Gamepasses) */}
          {activeGameTab === 'Blox Fruits' && (
            <div
              className="mt-2 flex gap-2 overflow-x-auto pb-2"
              role="tablist"
              aria-label="Subcategorias de Blox Fruits"
            >
              {BLOX_FRUITS_SUBFILTERS.map((sub) => {
                const isSubActive = bloxSubFilter === sub;
                return (
                  <button
                    key={sub}
                    type="button"
                    role="tab"
                    aria-selected={isSubActive}
                    onClick={() => setBloxSubFilter(sub)}
                    className={`shrink-0 whitespace-nowrap rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
                      isSubActive
                        ? 'border border-violet-400/70 bg-gradient-to-r from-violet-600 to-sky-500 text-white shadow-md shadow-violet-500/20'
                        : 'border border-blue-800/60 bg-[#07102B] text-blue-200/80 hover:border-violet-400/50 hover:text-white'
                    }`}
                  >
                    {sub}
                  </button>
                );
              })}
            </div>
          )}

          {/* Product Grid (2 cols on mobile, 3 on tablet, 4 on desktop matching prints!) */}
          {filteredProducts.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-blue-900/60 bg-[#0A1638] p-10 text-center">
              <p className="font-display text-lg font-semibold text-white">
                Nenhum produto encontrado
              </p>
              <p className="mt-1 text-sm text-blue-200/70">
                Tente limpar o campo de busca ou selecionar a aba Todos.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveGameTab('Todos');
                  setBloxSubFilter('Tudo de Blox Fruits');
                }}
                className="mt-4 rounded-xl bg-amber-400 px-4 py-2 text-xs font-extrabold text-zinc-950"
              >
                Limpar filtros
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
              {filteredProducts.map((product) => {
                const discount = calculateDiscountPercent(
                  product.oldPrice,
                  product.price
                );
                const isFav = favoriteIds.includes(product.id);
                const isHotBadge = product.badge.toLowerCase().includes('vendido');
                const isGiftBadge = product.badge.toLowerCase().includes('entregue');

                return (
                  <article
                    key={product.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-blue-500/35 bg-[#0A1638] transition-transform duration-200 hover:-translate-y-0.5 hover:border-sky-400"
                  >
                    {/* Compact Product Visual */}
                    <div className="p-2.5 pb-0">
                      <div className="relative aspect-[16/10] max-h-28 w-full overflow-hidden rounded-xl bg-[#081230] p-1 sm:max-h-32">
                        <ProductArtwork
                          imageUrl={product.imageUrl}
                          title={product.title}
                          category={product.category}
                          className="rounded-lg transition-transform duration-300 group-hover:scale-[1.03]"
                        />

                        {canManageProducts && (
                          <button
                            type="button"
                            onClick={() => handleDeleteProduct(product.id)}
                            aria-label={`Excluir ${product.title}`}
                            title="Excluir produto"
                            className="absolute top-1.5 left-1.5 z-10 flex h-8 w-8 items-center justify-center rounded-lg border border-rose-500/60 bg-zinc-950/85 text-rose-400 backdrop-blur-sm transition-colors hover:bg-rose-600 hover:text-white"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}

                        {!product.hasBakedBadge && discount > 0 && (
                          <span className="pointer-events-none absolute top-1.5 right-1.5 rounded-full border-2 border-amber-950 bg-amber-400 px-2 py-0.5 font-mono text-[11px] font-extrabold tabular-nums text-zinc-950 shadow">
                            -{discount}%
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="flex flex-1 flex-col p-3 sm:p-4">
                      {/* Status / Delivery line */}
                      <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold">
                        {isHotBadge ? (
                          <span className="inline-flex items-center gap-1 text-orange-400">
                            <Flame className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate">{product.badge}</span>
                          </span>
                        ) : isGiftBadge ? (
                          <span className="inline-flex items-center gap-1 text-sky-300">
                            <Gift className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate">{product.badge}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-emerald-400">
                            <Zap className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate">{product.badge}</span>
                          </span>
                        )}
                      </div>

                      <h3 className="font-display line-clamp-2 text-xs font-extrabold leading-snug text-white uppercase sm:text-sm">
                        {product.title}
                      </h3>

                      <p className="mt-1 line-clamp-2 hidden flex-1 text-xs leading-relaxed text-blue-200/70 sm:block">
                        {product.description}
                      </p>

                      {/* Pricing */}
                      <div className="mt-auto pt-3">
                        {product.oldPrice > product.price && (
                          <span className="block font-mono text-[11px] tabular-nums text-blue-200/50 line-through">
                            {formatBRL(product.oldPrice)}
                          </span>
                        )}
                        <span className="font-mono text-lg font-extrabold tabular-nums text-white sm:text-xl">
                          {formatBRL(product.price)}
                        </span>
                      </div>

                      {/* Gold "Comprar" CTA + Cart & Favorite actions (fits cleanly on 360px mobile) */}
                      <div className="mt-3 flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleBuyNow(product)}
                          className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-gradient-to-b from-[#FACC15] to-[#EAB308] px-2.5 py-2 text-xs font-extrabold text-zinc-950 shadow-md shadow-amber-500/20 transition-all hover:brightness-105 sm:px-3 sm:text-sm"
                        >
                          <ShoppingCart className="h-3.5 w-3.5 shrink-0" />
                          Comprar
                        </button>

                        <button
                          type="button"
                          onClick={() => handleAddToCart(product)}
                          aria-label={`Adicionar ${product.title} ao carrinho`}
                          title="Adicionar ao carrinho"
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-700/60 bg-[#0D1E4D] text-sky-300 transition-colors hover:border-sky-400 hover:text-white"
                        >
                          <Plus className="h-4 w-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleToggleFavorite(product.id)}
                          aria-label={
                            isFav
                              ? `Remover ${product.title} dos favoritos`
                              : `Favoritar ${product.title}`
                          }
                          title="Favoritar"
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-700/60 bg-[#0D1E4D] text-blue-200 transition-colors hover:border-violet-400 hover:text-white"
                        >
                          <Heart
                            className={`h-4 w-4 ${
                              isFav ? 'fill-violet-400 text-violet-400' : ''
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Social Proof / Customer Reviews */}
        <section
          id="avaliacoes"
          className="border-t border-blue-900/50 bg-[#070F26] py-14"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Avaliações Verificadas
                </h2>
                <p className="mt-1 text-sm text-blue-200/70">
                  Média de 5,0 estrelas entre compradores reais via PIX.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowReviewForm((prev) => !prev);
                  setReviewFeedback(null);
                }}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-blue-700/70 bg-[#0A1638] px-4 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-sky-400 hover:text-white"
              >
                <MessageSquarePlus className="h-4 w-4 text-sky-400" />
                Avaliar Loja
              </button>
            </div>

            {reviewFeedback && (
              <div className="mt-4 rounded-xl border border-sky-500/30 bg-sky-500/10 px-4 py-3 text-xs font-medium text-sky-200">
                {reviewFeedback}
              </div>
            )}

            {showReviewForm && (
              <form
                onSubmit={handleSubmitCustomerReview}
                className="mt-5 grid gap-3 rounded-2xl border border-blue-800/60 bg-[#0A1638] p-5 sm:grid-cols-3"
              >
                <div>
                  <label
                    htmlFor="rev-author"
                    className="mb-1 block text-xs font-semibold text-zinc-300"
                  >
                    Seu Nick
                  </label>
                  <input
                    id="rev-author"
                    type="text"
                    value={reviewAuthor}
                    onChange={(e) => setReviewAuthor(e.target.value)}
                    placeholder="Ex: JoaoBlox_BR"
                    className="w-full rounded-xl border border-blue-800/60 bg-[#060E26] px-3 py-2 text-sm text-white focus:border-sky-400 focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="rev-prod"
                    className="mb-1 block text-xs font-semibold text-zinc-300"
                  >
                    Produto Comprado
                  </label>
                  <select
                    id="rev-prod"
                    value={reviewProduct}
                    onChange={(e) => setReviewProduct(e.target.value)}
                    className="w-full rounded-xl border border-blue-800/60 bg-[#060E26] px-3 py-2 text-sm text-white focus:border-sky-400 focus:outline-none"
                  >
                    {products.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-3">
                  <label
                    htmlFor="rev-comment"
                    className="mb-1 block text-xs font-semibold text-zinc-300"
                  >
                    Comentário (5 estrelas)
                  </label>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <input
                      id="rev-comment"
                      type="text"
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder="Conte como foi sua experiência de entrega..."
                      className="flex-1 rounded-xl border border-blue-800/60 bg-[#060E26] px-3.5 py-2 text-sm text-white focus:border-sky-400 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="whitespace-nowrap rounded-xl bg-amber-400 px-5 py-2 text-xs font-extrabold text-zinc-950 hover:bg-amber-300"
                    >
                      Enviar Avaliação
                    </button>
                  </div>
                </div>
              </form>
            )}

            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {approvedReviews.map((review) => (
                <div
                  key={review.id}
                  className="flex flex-col justify-between rounded-2xl border border-blue-500/25 bg-[#0A1638] p-5"
                >
                  <div>
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-200">
                      “{review.comment}”
                    </p>
                  </div>
                  <div className="mt-5 border-t border-blue-900/60 pt-3 text-xs">
                    <p className="font-semibold text-white">{review.author}</p>
                    <p className="mt-0.5 truncate text-blue-200/60">
                      {review.productPurchased} · {review.createdAt}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Perguntas Frequentes
            </h2>
            <p className="mt-1.5 text-sm text-blue-200/70">
              Tire suas dúvidas sobre entrega automática, cupons e suporte.
            </p>
          </div>

          <div className="mt-8 space-y-3">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-blue-800/60 bg-[#0A1638]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-white transition-colors hover:bg-blue-950/50 sm:text-base"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-sky-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-blue-900/60 px-5 py-4 text-sm leading-relaxed text-blue-100/80">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Complete Footer */}
      <footer className="border-t border-blue-900/60 bg-[#040917] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <span className="font-display text-lg font-extrabold tracking-tight text-white">
                BLOX <span className="text-sky-400">STORY</span>
              </span>
              <p className="mt-2.5 text-xs leading-relaxed text-blue-200/70">
                Loja especializada em contas Level Max, frutas permanentes, gamepasses,
                itens de MM2 e diamantes com entrega automática via PIX.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                Jogos e Categorias
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-blue-200/70">
                {GAME_TABS.filter((g) => g !== 'Todos').map((game) => (
                  <li key={game}>
                    <a
                      href="#vitrine"
                      onClick={(e) => {
                        e.preventDefault();
                        handleSelectGame(game);
                      }}
                      className="transition-colors hover:text-sky-400"
                    >
                      {game}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                Atendimento e Equipe
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-blue-200/70">
                <li>
                  <a href="#avaliacoes" className="hover:text-sky-400">
                    Avaliações de Clientes
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-sky-400">
                    Perguntas Frequentes
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setIsRolesOpen(true)}
                    className="hover:text-sky-400"
                  >
                    Cargos e Alistamento
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                Pagamento e Garantia
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-blue-200/70">
                Pagamento instantâneo via PIX Copia e Cola ou QR Code. Use o cupom{' '}
                <span className="font-mono font-semibold text-amber-400">NATAL</span>{' '}
                para 10% OFF.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-blue-900/50 pt-6 text-xs text-blue-200/50">
            <span>© 2026 BLOX STORY. Todos os direitos reservados.</span>
            <span>Entrega automática via PIX · Suporte online</span>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <AllGamesModal
        isOpen={isAllGamesOpen}
        onClose={() => setIsAllGamesOpen(false)}
        onSelectGame={handleSelectGame}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={handleProceedCartCheckout}
      />

      <FavoritesModal
        isOpen={isFavoritesOpen}
        products={favoriteProducts}
        onClose={() => setIsFavoritesOpen(false)}
        onToggleFavorite={handleToggleFavorite}
        onBuyNow={handleBuyNow}
      />

      <CheckoutModal
        isOpen={checkoutState.open}
        items={checkoutState.items}
        isFromCart={checkoutState.fromCart}
        onClose={() =>
          setCheckoutState({ open: false, items: [], fromCart: false })
        }
        onOrderComplete={handleOrderComplete}
        onOpenMyOrders={(email) =>
          setMyOrdersState({ open: true, query: email })
        }
      />

      <MyOrdersModal
        isOpen={myOrdersState.open}
        initialQuery={myOrdersState.query}
        orders={orders}
        onClose={() => setMyOrdersState({ open: false, query: '' })}
      />

      <RolesModal
        isOpen={isRolesOpen}
        currentRole={currentRole}
        applicationsCount={applications.length}
        onClose={() => setIsRolesOpen(false)}
        onLoginSuccess={(role) => setCurrentRole(role)}
        onLogout={() => setCurrentRole(null)}
        onSubmitApplication={handleSubmitApplication}
        onOpenApplicationsPanel={() =>
          setStaffPanelState({ open: true, tab: 'applications' })
        }
      />

      <AddProductModal
        isOpen={isAddProductOpen && canManageProducts}
        onClose={() => setIsAddProductOpen(false)}
        onAddProduct={handleAddProduct}
      />

      <StaffManagementModal
        isOpen={staffPanelState.open && canManageReviewsAndOrders}
        initialTab={staffPanelState.tab}
        currentRole={currentRole}
        reviews={reviews}
        orders={orders}
        applications={applications}
        onClose={() =>
          setStaffPanelState({ open: false, tab: 'reviews_orders' })
        }
        onApproveReview={handleApproveReview}
        onDeleteReview={handleDeleteReview}
        onConfirmOrderDelivery={handleConfirmOrderDelivery}
        onUpdateOrderDelivery={handleUpdateOrderDelivery}
        onReopenOrderPending={handleReopenOrderPending}
        onDeleteApplication={handleDeleteApplication}
      />

      {/* Non-blocking Cart / Favorite Action Feedback Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-4 z-50 flex items-center gap-3 rounded-2xl border border-sky-400/40 bg-[#0A1638]/95 px-4 py-3 text-xs font-semibold text-white shadow-2xl shadow-blue-950/80 backdrop-blur-md"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
          <span>{toast.message}</span>
          {toast.actionLabel && toast.onAction && (
            <button
              type="button"
              onClick={() => {
                toast.onAction?.();
                setToast(null);
              }}
              className="whitespace-nowrap rounded-lg bg-sky-500/20 px-2.5 py-1 font-bold text-sky-300 hover:bg-sky-500/30"
            >
              {toast.actionLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
