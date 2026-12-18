import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  PackageSearch,
  Tag,
  X,
  Zap,
} from 'lucide-react';
import { CartItem, Order } from '../types/store';
import { COUPONS, formatBRL } from '../data/initialData';
import { ProductArtwork } from './ProductArtwork';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onOrderComplete: (order: Order, clearCart: boolean) => void;
  onOpenMyOrders: (email: string) => void;
  isFromCart: boolean;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  items,
  onClose,
  onOrderComplete,
  onOpenMyOrders,
  isFromCart,
}) => {
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerNick, setCustomerNick] = useState('');
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [copiedPix, setCopiedPix] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (isOpen) {
      setCouponInput('');
      setAppliedCoupon(null);
      setCouponError(null);
      setCopiedPix(false);
      setFormError(null);
      setConfirmedOrder(null);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items]
  );

  const discountPercent = appliedCoupon ? COUPONS[appliedCoupon] ?? 0 : 0;
  const discountAmount = (subtotal * discountPercent) / 100;
  const total = Math.max(0, subtotal - discountAmount);

  const pixKey = '19989336165';

  if (!isOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      setCouponError('Digite um código de cupom.');
      return;
    }
    if (COUPONS[code]) {
      setAppliedCoupon(code);
      setCouponError(null);
    } else {
      setAppliedCoupon(null);
      setCouponError('Cupom inválido. Tente usar o cupom NATAL.');
    }
  };

  const handleCopyPix = async () => {
    try {
      await navigator.clipboard.writeText(pixKey);
    } catch {
      const el = document.createElement('textarea');
      el.value = pixKey;
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      try {
        document.execCommand('copy');
      } finally {
        document.body.removeChild(el);
      }
    }
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 2200);
  };

  const handleConfirmPayment = () => {
    const trimmedEmail = customerEmail.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFormError(
        'Informe um e-mail válido para receber a conta (usuário, senha e mensagem de entrega).'
      );
      return;
    }

    const trimmedNick = customerNick.trim() || trimmedEmail.split('@')[0];

    const now = new Date();
    const formattedDate = `${now.toLocaleDateString('pt-BR')} ${now.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    })}`;

    const newOrder: Order = {
      id: `PED-${Math.floor(1000 + Math.random() * 9000)}`,
      customerEmail: trimmedEmail,
      customerNick: trimmedNick,
      items: items.map((item) => ({
        productId: item.product.id,
        title: item.product.title,
        quantity: item.quantity,
        unitPrice: item.product.price,
      })),
      subtotal,
      discountPercent,
      couponCode: appliedCoupon,
      total,
      pixCode: pixKey,
      status: 'Pendente',
      createdAt: formattedDate,
    };

    setConfirmedOrder(newOrder);
    onOrderComplete(newOrder, isFromCart);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-800 bg-[#111116] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
          <div>
            <h2
              id="checkout-modal-title"
              className="font-display text-xl font-bold text-white"
            >
              {confirmedOrder ? 'Pedido Registrado · Aguardando Admin' : 'Finalizar Compra via PIX'}
            </h2>
            <p className="mt-0.5 text-xs text-zinc-400">
              Informe seu e-mail para receber usuário, senha e dados da conta após confirmação do ADM
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar checkout"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {confirmedOrder ? (
          <div className="mt-6 space-y-5">
            <div className="flex flex-col items-center rounded-xl border border-sky-500/25 bg-sky-500/10 p-6 text-center">
              <CheckCircle2 className="h-12 w-12 text-sky-400" />
              <h3 className="mt-3 font-display text-lg font-bold text-white">
                Pedido {confirmedOrder.id} Enviado para Validação
              </h3>
              <p className="mt-1.5 max-w-md text-sm text-zinc-300">
                Assim que o administrador confirmar seu PIX, a conta com os itens do pedido será
                gerada com <strong className="text-white">usuário e senha</strong> e liberada para{' '}
                <strong className="text-sky-300">{confirmedOrder.customerEmail}</strong>.
              </p>
            </div>

            <div className="space-y-3 rounded-xl border border-zinc-800 bg-[#0B0B0F] p-4 text-sm">
              <div className="flex items-center justify-between text-zinc-400">
                <span>Protocolo</span>
                <span className="font-mono font-semibold tabular-nums text-white">
                  {confirmedOrder.id}
                </span>
              </div>
              <div className="flex items-center justify-between text-zinc-400">
                <span>E-mail de entrega</span>
                <span className="font-medium text-sky-300">{confirmedOrder.customerEmail}</span>
              </div>
              <div className="flex items-center justify-between text-zinc-400">
                <span>Nick informado</span>
                <span className="font-medium text-white">{confirmedOrder.customerNick}</span>
              </div>
              <div className="flex items-center justify-between text-zinc-400">
                <span>Status atual</span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-amber-400">
                  <Clock className="h-3.5 w-3.5" />
                  Aguardando confirmação do ADM
                </span>
              </div>
              {confirmedOrder.couponCode && (
                <div className="flex items-center justify-between text-zinc-400">
                  <span>Cupom aplicado</span>
                  <span className="font-mono text-violet-400">
                    {confirmedOrder.couponCode} (-{confirmedOrder.discountPercent}%)
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between border-t border-zinc-800 pt-3">
                <span className="font-medium text-zinc-300">Total via PIX</span>
                <span className="font-mono text-lg font-bold tabular-nums text-sky-400">
                  {formatBRL(confirmedOrder.total)}
                </span>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  const email = confirmedOrder.customerEmail;
                  onClose();
                  onOpenMyOrders(email);
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-sky-500/40 bg-sky-500/15 px-4 py-3 text-sm font-semibold text-sky-300 transition-colors hover:bg-sky-500/25"
              >
                <PackageSearch className="h-4 w-4" />
                Acompanhar em Meus Pedidos
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-xl bg-gradient-to-r from-sky-500 to-violet-600 px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-95"
              >
                Voltar para a Loja
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-5 grid gap-6 md:grid-cols-12">
            {/* Left column: Items + Email + Nick + Coupon */}
            <div className="space-y-4 md:col-span-7">
              <div className="space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Resumo dos Itens
                </h3>
                <div className="max-h-44 space-y-2 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-center gap-3 rounded-xl border border-zinc-800/80 bg-[#0B0B0F] p-2.5"
                    >
                      <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-zinc-900">
                        <ProductArtwork
                          imageUrl={item.product.imageUrl}
                          title={item.product.title}
                          category={item.product.category}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-zinc-100">
                          {item.product.title}
                        </p>
                        <p className="text-xs text-zinc-400 tabular-nums">
                          {item.quantity}x {formatBRL(item.product.price)}
                        </p>
                      </div>
                      <span className="font-mono text-sm font-semibold tabular-nums text-white">
                        {formatBRL(item.product.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-email"
                  className="mb-1.5 block text-xs font-semibold text-zinc-200"
                >
                  Seu E-mail (obrigatório para receber usuário e senha) *
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-sky-400" />
                  <input
                    id="checkout-email"
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => {
                      setCustomerEmail(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    placeholder="Ex: seuemail@gmail.com"
                    className="w-full rounded-xl border border-zinc-800 bg-[#0B0B0F] py-2.5 pr-3.5 pl-10 text-sm text-white placeholder:text-zinc-500 focus:border-sky-500 focus:outline-none"
                  />
                </div>
                {formError && (
                  <p className="mt-1.5 text-xs font-medium text-rose-400">{formError}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-nick"
                  className="mb-1.5 block text-xs font-semibold text-zinc-300"
                >
                  Nick no Roblox ou Discord (opcional — para gifts/trades)
                </label>
                <input
                  id="checkout-nick"
                  type="text"
                  value={customerNick}
                  onChange={(e) => setCustomerNick(e.target.value)}
                  placeholder="Ex: ZenoBlox_BR ou nick#0000"
                  className="w-full rounded-xl border border-zinc-800 bg-[#0B0B0F] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-sky-500 focus:outline-none"
                />
              </div>

              <form onSubmit={handleApplyCoupon} className="space-y-1.5">
                <label
                  htmlFor="coupon-input"
                  className="block text-xs font-semibold text-zinc-300"
                >
                  Cupom de Desconto
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                    <input
                      id="coupon-input"
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Digite NATAL para 10% OFF"
                      className="w-full rounded-xl border border-zinc-800 bg-[#0B0B0F] py-2.5 pr-3 pl-9 text-sm uppercase text-white placeholder:normal-case placeholder:text-zinc-500 focus:border-violet-500 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="shrink-0 whitespace-nowrap rounded-xl border border-violet-500/40 bg-violet-500/15 px-4 py-2.5 text-xs font-semibold text-violet-300 transition-colors hover:bg-violet-500/25"
                  >
                    Aplicar
                  </button>
                </div>
                {couponError && (
                  <p className="text-xs font-medium text-rose-400">{couponError}</p>
                )}
                {appliedCoupon && (
                  <p className="text-xs font-medium text-sky-400">
                    Cupom {appliedCoupon} ativado: {discountPercent}% de desconto aplicado!
                  </p>
                )}
              </form>
            </div>

            {/* Right column: PIX Payment */}
            <div className="flex flex-col justify-between space-y-4 rounded-xl border border-zinc-800 bg-[#0B0B0F] p-4 md:col-span-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Pagamento PIX
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-sky-400">
                    <Zap className="h-3.5 w-3.5" />
                    Imediato
                  </span>
                </div>

                <div className="rounded-xl border border-sky-500/25 bg-[#111116] p-4">
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                    Chave PIX
                  </span>
                  <div className="mt-2 flex items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-[#0B0B0F] px-3 py-2.5">
                    <code className="font-mono text-base font-bold tracking-wide text-white select-all">
                      {pixKey}
                    </code>
                    <button
                      type="button"
                      onClick={handleCopyPix}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-sky-500/20 px-3 py-1.5 text-xs font-semibold text-sky-300 transition-colors hover:bg-sky-500/30"
                    >
                      {copiedPix ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Copiado
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copiar PIX
                        </>
                      )}
                    </button>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                    Faça a transferência via PIX para a chave <strong className="text-zinc-200">{pixKey}</strong> e clique em confirmar abaixo.
                  </p>
                </div>
              </div>

              <div className="space-y-3 border-t border-zinc-800 pt-3">
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between text-zinc-400">
                    <span>Subtotal</span>
                    <span className="font-mono tabular-nums">{formatBRL(subtotal)}</span>
                  </div>
                  {discountPercent > 0 && (
                    <div className="flex justify-between text-violet-400">
                      <span>Desconto ({appliedCoupon})</span>
                      <span className="font-mono tabular-nums">
                        -{formatBRL(discountAmount)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between pt-1 text-base font-bold text-white">
                    <span>Total</span>
                    <span className="font-mono tabular-nums text-sky-400">
                      {formatBRL(total)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleConfirmPayment}
                  className="w-full whitespace-nowrap rounded-xl bg-gradient-to-r from-sky-500 to-violet-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/15 transition-all hover:brightness-110"
                >
                  Confirmar Pagamento PIX
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
