import React, { useEffect, useState } from 'react';
import { ImagePlus, Link2, PlusCircle, Upload, X } from 'lucide-react';
import { Product, ProductCategory } from '../types/store';
import { ProductArtwork } from './ProductArtwork';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProduct: (product: Product) => void;
}

const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Contas Level Max',
  'Frutas Míticas',
  'Skins de Frutas',
  'Raça V4',
  'Gamepasses',
  'Vox Seas',
  'Roube Um Ovo',
  'Murder Mystery 2',
  '99 Noites',
  'Outros Jogos',
];

const BADGE_PRESETS = [
  'Entrega automática',
  'Mais vendido',
  'Oferta especial',
  'Estoque limitado',
];

export const AddProductModal: React.FC<AddProductModalProps> = ({
  isOpen,
  onClose,
  onAddProduct,
}) => {
  const [imageMode, setImageMode] = useState<'url' | 'upload'>('url');
  const [imageUrl, setImageUrl] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Contas Level Max');
  const [oldPrice, setOldPrice] = useState('');
  const [price, setPrice] = useState('');
  const [badge, setBadge] = useState('Entrega automática');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Selecione um arquivo de imagem válido (PNG, JPG, WEBP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const rawDataUrl = reader.result;
      const img = new Image();
      img.onload = () => {
        const maxDim = 640;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          setImageUrl(canvas.toDataURL('image/webp', 0.85));
        } else {
          setImageUrl(rawDataUrl);
        }
        setError(null);
      };
      img.onerror = () => {
        setImageUrl(rawDataUrl);
        setError(null);
      };
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanDesc = description.trim();
    const parsedPrice = parseFloat(price.replace(',', '.'));
    const parsedOldPrice = oldPrice ? parseFloat(oldPrice.replace(',', '.')) : parsedPrice;

    if (cleanTitle.length < 3) {
      setError('Informe um título com pelo menos 3 caracteres.');
      return;
    }
    if (cleanDesc.length < 8) {
      setError('Informe uma descrição curta para o produto.');
      return;
    }
    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      setError('Informe um preço atual válido maior que zero.');
      return;
    }

    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      title: cleanTitle,
      description: cleanDesc,
      category,
      oldPrice: !isNaN(parsedOldPrice) && parsedOldPrice > parsedPrice ? parsedOldPrice : parsedPrice,
      price: parsedPrice,
      imageUrl: imageUrl.trim(),
      badge: badge.trim() || 'Entrega automática',
      createdAt: Date.now(),
    };

    onAddProduct(newProduct);
    setImageUrl('');
    setTitle('');
    setDescription('');
    setCategory('Contas Level Max');
    setOldPrice('');
    setPrice('');
    setBadge('Entrega automática');
    setError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-product-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-800 bg-[#111116] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <div>
            <h2
              id="add-product-title"
              className="font-display text-xl font-bold text-white"
            >
              Painel: Adicionar Produto
            </h2>
            <p className="mt-0.5 text-xs text-zinc-400">
              O item será publicado imediatamente na vitrine e salvo no navegador.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar painel de adicionar produto"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {/* Image input toggle */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-300">Imagem do Produto</span>
              <div className="flex rounded-lg border border-zinc-800 bg-[#0B0B0F] p-0.5">
                <button
                  type="button"
                  onClick={() => setImageMode('url')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    imageMode === 'url'
                      ? 'bg-sky-500/20 text-sky-300'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Link2 className="h-3.5 w-3.5" />
                  URL da Foto
                </button>
                <button
                  type="button"
                  onClick={() => setImageMode('upload')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    imageMode === 'upload'
                      ? 'bg-violet-500/20 text-violet-300'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Upload className="h-3.5 w-3.5" />
                  Upload Local
                </button>
              </div>
            </div>

            {imageMode === 'url' ? (
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://exemplo.com/imagem.png ou /assets/theblox/... (opcional)"
                className="w-full rounded-xl border border-zinc-800 bg-[#0B0B0F] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-sky-500 focus:outline-none"
              />
            ) : (
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-zinc-700 bg-[#0B0B0F] px-4 py-4 text-sm text-zinc-300 transition-colors hover:border-violet-500">
                <ImagePlus className="h-5 w-5 text-violet-400" />
                <span>Clique para escolher uma imagem do dispositivo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            )}

            {imageUrl && (
              <div className="h-36 w-full overflow-hidden rounded-xl border border-zinc-800 bg-[#0B0B0F]">
                <ProductArtwork
                  imageUrl={imageUrl}
                  title={title || 'Pré-visualização'}
                  category={category}
                />
              </div>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="prod-title"
                className="mb-1.5 block text-xs font-semibold text-zinc-300"
              >
                Título do Produto
              </label>
              <input
                id="prod-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Conta Level Max + Leopard"
                className="w-full rounded-xl border border-zinc-800 bg-[#0B0B0F] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-sky-500 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="prod-category"
                className="mb-1.5 block text-xs font-semibold text-zinc-300"
              >
                Categoria
              </label>
              <select
                id="prod-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as ProductCategory)}
                className="w-full rounded-xl border border-zinc-800 bg-[#0B0B0F] px-3.5 py-2.5 text-sm text-white focus:border-sky-500 focus:outline-none"
              >
                {PRODUCT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="prod-desc"
              className="mb-1.5 block text-xs font-semibold text-zinc-300"
            >
              Descrição
            </label>
            <textarea
              id="prod-desc"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Descreva os principais itens, estilos de luta ou bônus incluídos..."
              className="w-full rounded-xl border border-zinc-800 bg-[#0B0B0F] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="prod-old-price"
                className="mb-1.5 block text-xs font-semibold text-zinc-300"
              >
                Preço Antigo (R$)
              </label>
              <input
                id="prod-old-price"
                type="text"
                inputMode="decimal"
                value={oldPrice}
                onChange={(e) => setOldPrice(e.target.value)}
                placeholder="Ex: 59,90"
                className="w-full rounded-xl border border-zinc-800 bg-[#0B0B0F] px-3.5 py-2.5 font-mono text-sm text-white placeholder:text-zinc-500 focus:border-sky-500 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="prod-price"
                className="mb-1.5 block text-xs font-semibold text-zinc-300"
              >
                Preço Atual (R$)
              </label>
              <input
                id="prod-price"
                type="text"
                inputMode="decimal"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Ex: 29,90"
                className="w-full rounded-xl border border-zinc-800 bg-[#0B0B0F] px-3.5 py-2.5 font-mono text-sm text-white placeholder:text-zinc-500 focus:border-sky-500 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="prod-badge"
                className="mb-1.5 block text-xs font-semibold text-zinc-300"
              >
                Selo de Destaque
              </label>
              <input
                id="prod-badge"
                type="text"
                list="badge-presets"
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                placeholder="Entrega automática"
                className="w-full rounded-xl border border-zinc-800 bg-[#0B0B0F] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-sky-500 focus:outline-none"
              />
              <datalist id="badge-presets">
                {BADGE_PRESETS.map((preset) => (
                  <option key={preset} value={preset} />
                ))}
              </datalist>
            </div>
          </div>

          {error && <p className="text-xs font-medium text-rose-400">{error}</p>}

          <div className="flex justify-end gap-3 border-t border-zinc-800 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-300 hover:text-white"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-sky-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
            >
              <PlusCircle className="h-4 w-4" />
              Publicar Produto
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
