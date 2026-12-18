import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  KeyRound,
  Mail,
  PackageSearch,
  User,
  X,
} from 'lucide-react';
import { Order } from '../types/store';
import { formatBRL } from '../data/initialData';

interface MyOrdersModalProps {
  isOpen: boolean;
  initialQuery?: string;
  orders: Order[];
  onClose: () => void;
}

export const MyOrdersModal: React.FC<MyOrdersModalProps> = ({
  isOpen,
  initialQuery = '',
  orders,
  onClose,
}) => {
  const [lookupQuery, setLookupQuery] = useState(initialQuery);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && initialQuery) {
      setLookupQuery(initialQuery);
    }
  }, [isOpen, initialQuery]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const matchingOrders = useMemo(() => {
    const q = lookupQuery.trim().toLowerCase();
    if (!q) return orders;
    return orders.filter(
      (o) =>
        (o.customerEmail ?? '').toLowerCase().includes(q) ||
        o.id.toLowerCase().includes(q) ||
        o.customerNick.toLowerCase().includes(q)
    );
  }, [orders, lookupQuery]);

  if (!isOpen) return null;

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement('textarea');
      el.value = text;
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
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="my-orders-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-zinc-800 bg-[#111116] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <div>
            <h2
              id="my-orders-title"
              className="font-display flex items-center gap-2 text-xl font-bold text-white"
            >
              <PackageSearch className="h-5 w-5 text-sky-400" />
              Meus Pedidos e Contas Entregues
            </h2>
            <p className="mt-0.5 text-xs text-zinc-400">
              Busque pelo seu e-mail ou código do pedido para ver o usuário, senha e mensagem enviada após confirmação do ADM
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar meus pedidos"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4">
          <label htmlFor="orders-search" className="sr-only">
            Buscar pedido por e-mail ou código
          </label>
          <input
            id="orders-search"
            type="search"
            value={lookupQuery}
            onChange={(e) => setLookupQuery(e.target.value)}
            placeholder="Digite seu e-mail (ex: seuemail@gmail.com) ou protocolo (ex: PED-8492)..."
            className="w-full rounded-xl border border-zinc-800 bg-[#0B0B0F] px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-sky-500 focus:outline-none"
          />
        </div>

        <div className="mt-5 space-y-4">
          {matchingOrders.length === 0 ? (
            <div className="rounded-xl border border-zinc-800 bg-[#0B0B0F] p-8 text-center">
              <Mail className="mx-auto h-8 w-8 text-zinc-600" />
              <p className="mt-3 text-sm font-medium text-zinc-300">
                Nenhum pedido encontrado para &quot;{lookupQuery}&quot;.
              </p>
            </div>
          ) : (
            matchingOrders.map((order) => (
              <div
                key={order.id}
                className="rounded-xl border border-zinc-800 bg-[#0B0B0F] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/80 pb-3">
                  <div className="space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono font-bold text-sky-400">{order.id}</span>
                      <span className="text-zinc-600">·</span>
                      <span className="text-zinc-300">{order.customerEmail || order.customerNick}</span>
                      <span className="text-zinc-600">·</span>
                      <span className="text-zinc-500">{order.createdAt}</span>
                    </div>
                    <p className="text-sm font-semibold text-white">
                      {order.items.map((i) => `${i.quantity}x ${i.title}`).join(' · ')}
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="block font-mono text-sm font-bold text-white">
                      {formatBRL(order.total)}
                    </span>
                    {order.status === 'Entregue' ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Confirmado e Enviado
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400">
                        <Clock className="h-3.5 w-3.5" />
                        Aguardando ADM confirmar PIX
                      </span>
                    )}
                  </div>
                </div>

                {order.status === 'Entregue' && order.delivery ? (
                  <div className="mt-3 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-200">
                      <span>
                        Mensagem de entrega gerada para <strong>{order.customerEmail}</strong>
                      </span>
                      {order.delivery.emailDispatchedAt && (
                        <span className="text-emerald-300/80">
                          {order.delivery.emailDispatchedAt}
                        </span>
                      )}
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-[#111116] px-3 py-2">
                        <div className="min-w-0">
                          <span className="flex items-center gap-1 text-[11px] font-semibold uppercase text-zinc-400">
                            <User className="h-3 w-3 text-sky-400" />
                            Usuário da Conta
                          </span>
                          <code className="block truncate font-mono text-sm font-bold text-white">
                            {order.delivery.username}
                          </code>
                        </div>
                        <button
                          type="button"
                          onClick={() => copyText(`${order.id}-user`, order.delivery!.username)}
                          className="ml-2 shrink-0 rounded-md bg-sky-500/20 px-2.5 py-1 text-xs font-semibold text-sky-300 hover:bg-sky-500/30"
                        >
                          {copiedField === `${order.id}-user` ? (
                            <span className="inline-flex items-center gap-1">
                              <Check className="h-3 w-3" /> Copiado
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1">
                              <Copy className="h-3 w-3" /> Copiar
                            </span>
                          )}
                        </button>
                      </div>

                      <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-[#111116] px-3 py-2">
                        <div className="min-w-0">
                          <span className="flex items-center gap-1 text-[11px] font-semibold uppercase text-zinc-400">
                            <KeyRound className="h-3 w-3 text-violet-400" />
                            Senha da Conta
                          </span>
                          <code className="block truncate font-mono text-sm font-bold text-white">
                            {order.delivery.password}
                          </code>
                        </div>
                        <button
                          type="button"
                          onClick={() => copyText(`${order.id}-pass`, order.delivery!.password)}
                          className="ml-2 shrink-0 rounded-md bg-violet-500/20 px-2.5 py-1 text-xs font-semibold text-violet-300 hover:bg-violet-500/30"
                        >
                          {copiedField === `${order.id}-pass` ? (
                            <span className="inline-flex items-center gap-1">
                              <Check className="h-3 w-3" /> Copiado
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1">
                              <Copy className="h-3 w-3" /> Copiar
                            </span>
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="rounded-lg border border-zinc-800 bg-[#111116] p-3">
                      <span className="mb-1.5 block text-[11px] font-semibold uppercase text-zinc-400">
                        Mensagem enviada ao e-mail ({order.customerEmail})
                      </span>
                      <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-zinc-300">
                        {order.delivery.message}
                      </pre>
                    </div>
                  </div>
                ) : (
                  <p className="mt-3 text-xs text-zinc-400">
                    Assim que um Administrador confirmar o recebimento do PIX na chave{' '}
                    <strong className="text-zinc-200">{order.pixCode}</strong>, a conta simulada
                    será preparada com os itens e o usuário e senha aparecerão aqui e ficarão prontos
                    para envio no e-mail <strong className="text-sky-300">{order.customerEmail}</strong>.
                  </p>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
