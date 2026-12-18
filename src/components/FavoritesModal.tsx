import React, { useEffect } from 'react';
import { Heart, ShoppingCart, X } from 'lucide-react';
import { Product } from '../types/store';
import { formatBRL } from '../data/initialData';
import { ProductArtwork } from './ProductArtwork';

interface FavoritesModalProps {
  isOpen: boolean;
  products: Product[];
  onClose: () => void;
  onToggleFavorite: (productId: string) => void;
  onBuyNow: (product: Product) => void;
}

export const FavoritesModal: React.FC<FavoritesModalProps> = ({
  isOpen,
  products,
  onClose,
  onToggleFavorite,
  onBuyNow,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Produtos favoritos"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-zinc-800 bg-[#111116] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <div className="flex items-center gap-2.5">
            <Heart className="h-5 w-5 text-violet-400" />
            <h2 className="font-display text-lg font-bold text-white">
              Seus Favoritos ({products.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar favoritos"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5">
          {products.length === 0 ? (
            <div className="rounded-xl border border-zinc-800/80 bg-[#0B0B0F] p-8 text-center">
              <Heart className="mx-auto h-8 w-8 text-zinc-600" />
              <p className="mt-3 text-sm font-medium text-zinc-300">
                Você ainda não favoritou nenhum produto.
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                Clique no ícone de coração nos cards da loja para salvar itens aqui.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center gap-3.5 rounded-xl border border-zinc-800 bg-[#0B0B0F] p-3"
                >
                  <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-zinc-900">
                    <ProductArtwork
                      imageUrl={product.imageUrl}
                      title={product.title}
                      category={product.category}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-zinc-400">{product.category}</p>
                    <h3 className="truncate text-sm font-semibold text-white">
                      {product.title}
                    </h3>
                    <span className="font-mono text-sm font-bold tabular-nums text-sky-400">
                      {formatBRL(product.price)}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(product.id)}
                      aria-label="Remover dos favoritos"
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-rose-400 hover:border-rose-500/40"
                    >
                      <Heart className="h-4 w-4 fill-current" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onBuyNow(product);
                      }}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-sky-500 px-3 py-2 text-xs font-semibold text-zinc-950 hover:bg-sky-400"
                    >
                      <ShoppingCart className="h-3.5 w-3.5" />
                      Comprar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
