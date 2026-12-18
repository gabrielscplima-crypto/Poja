import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Edit3,
  KeyRound,
  Loader2,
  Mail,
  MessageSquare,
  PackageCheck,
  RefreshCw,
  Send,
  Star,
  Trash2,
  User,
  Users,
  X,
} from 'lucide-react';
import {
  CustomerReview,
  Order,
  OrderAccountDelivery,
  RecruitmentApplication,
  StaffRole,
} from '../types/store';
import { formatBRL } from '../data/initialData';
import {
  buildEmailDeliveryMessage,
  generateSimulatedAccountDelivery,
} from '../utils/orderDelivery';

export type StaffPanelTab = 'reviews_orders' | 'applications';

interface StaffManagementModalProps {
  isOpen: boolean;
  initialTab?: StaffPanelTab;
  currentRole: StaffRole | null;
  reviews: CustomerReview[];
  orders: Order[];
  applications: RecruitmentApplication[];
  onClose: () => void;
  onApproveReview: (reviewId: string) => void;
  onDeleteReview: (reviewId: string) => void;
  onConfirmOrderDelivery: (orderId: string, delivery: OrderAccountDelivery) => void;
  onUpdateOrderDelivery: (orderId: string, delivery: OrderAccountDelivery) => void;
  onReopenOrderPending: (orderId: string) => void;
  onDeleteApplication: (applicationId: string) => void;
}

export const StaffManagementModal: React.FC<StaffManagementModalProps> = ({
  isOpen,
  initialTab = 'reviews_orders',
  currentRole,
  reviews,
  orders,
  applications,
  onClose,
  onApproveReview,
  onDeleteReview,
  onConfirmOrderDelivery,
  onUpdateOrderDelivery,
  onReopenOrderPending,
  onDeleteApplication,
}) => {
  const canViewApplications =
    currentRole === 'Dono' || currentRole === 'Gerente' || currentRole === 'Admin';

  const [activeTab, setActiveTab] = useState<StaffPanelTab>(initialTab);
  const [subSection, setSubSection] = useState<'reviews' | 'orders'>('orders');
  const [preparingOrderId, setPreparingOrderId] = useState<string | null>(null);
  const [preparingStepText, setPreparingStepText] = useState('');
  const [editingOrderId, setEditingOrderId] = useState<string | null>(null);
  const [editUsername, setEditUsername] = useState('');
  const [editPassword, setEditPassword] = useState('');
  const [copiedOrderId, setCopiedOrderId] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      if (initialTab === 'applications' && canViewApplications) {
        setActiveTab('applications');
      } else {
        setActiveTab('reviews_orders');
      }
      setEditingOrderId(null);
    }
  }, [isOpen, initialTab, canViewApplications]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen || !currentRole) return null;

  const handleTriggerConfirmOrder = (order: Order) => {
    if (preparingOrderId) return;
    setPreparingOrderId(order.id);
    setPreparingStepText('Criando conta simulada e coletando itens do pedido...');

    window.setTimeout(() => {
      setPreparingStepText('Definindo usuário, senha e montando mensagem de entrega...');
    }, 350);

    window.setTimeout(() => {
      const delivery =
        order.delivery ?? generateSimulatedAccountDelivery(order);
      onConfirmOrderDelivery(order.id, delivery);
      setPreparingOrderId(null);
      setPreparingStepText('');
    }, 850);
  };

  const handleStartEditCredentials = (order: Order) => {
    if (!order.delivery) return;
    setEditingOrderId(order.id);
    setEditUsername(order.delivery.username);
    setEditPassword(order.delivery.password);
  };

  const handleSaveEditedCredentials = (order: Order) => {
    if (!order.delivery) return;
    const cleanUser = editUsername.trim() || order.delivery.username;
    const cleanPass = editPassword.trim() || order.delivery.password;
    const updatedMessage = buildEmailDeliveryMessage({
      orderId: order.id,
      customerEmail: order.customerEmail,
      customerNick: order.customerNick,
      items: order.items,
      username: cleanUser,
      password: cleanPass,
    });
    onUpdateOrderDelivery(order.id, {
      ...order.delivery,
      username: cleanUser,
      password: cleanPass,
      message: updatedMessage,
    });
    setEditingOrderId(null);
  };

  const handleRegenerateCredentials = (order: Order) => {
    const regenerated = generateSimulatedAccountDelivery(order);
    onUpdateOrderDelivery(order.id, regenerated);
    if (editingOrderId === order.id) {
      setEditUsername(regenerated.username);
      setEditPassword(regenerated.password);
    }
  };

  const handleCopyEmailMessage = async (orderId: string, text: string) => {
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
    setCopiedOrderId(orderId);
    setTimeout(() => setCopiedOrderId(null), 2200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="staff-panel-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-zinc-800 bg-[#111116] p-6 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
          <div>
            <h2
              id="staff-panel-title"
              className="font-display text-xl font-bold text-white"
            >
              Painel da Equipe — {currentRole}
            </h2>
            <p className="mt-0.5 text-xs text-zinc-400">
              Confirmação de pagamentos PIX, criação automática de conta simulada e envio por e-mail
              {canViewApplications ? ', avaliações e alistamentos' : ' e avaliações'}.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar painel da equipe"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Main Panel Tabs */}
        <div className="mt-4 flex flex-wrap gap-2 border-b border-zinc-800/80 pb-4">
          <button
            type="button"
            onClick={() => setActiveTab('reviews_orders')}
            className={`inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
              activeTab === 'reviews_orders'
                ? 'bg-sky-500 text-zinc-950'
                : 'border border-zinc-800 bg-[#0B0B0F] text-zinc-300 hover:text-white'
            }`}
          >
            <PackageCheck className="h-4 w-4" />
            Gerenciar Pedidos e Avaliações
          </button>

          {canViewApplications && (
            <button
              type="button"
              onClick={() => setActiveTab('applications')}
              className={`inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                activeTab === 'applications'
                  ? 'bg-violet-500 text-white'
                  : 'border border-zinc-800 bg-[#0B0B0F] text-zinc-300 hover:text-white'
              }`}
            >
              <Users className="h-4 w-4" />
              Alistamentos Enviados ({applications.length})
            </button>
          )}
        </div>

        {activeTab === 'reviews_orders' && (
          <div className="mt-5 space-y-5">
            {/* Sub-tabs: Orders vs Reviews */}
            <div className="inline-flex rounded-xl border border-zinc-800 bg-[#0B0B0F] p-1">
              <button
                type="button"
                onClick={() => setSubSection('orders')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  subSection === 'orders'
                    ? 'bg-zinc-800 text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <PackageCheck className="h-3.5 w-3.5" />
                Pedidos PIX ({orders.length})
              </button>
              <button
                type="button"
                onClick={() => setSubSection('reviews')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  subSection === 'reviews'
                    ? 'bg-zinc-800 text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <MessageSquare className="h-3.5 w-3.5" />
                Avaliações ({reviews.length})
              </button>
            </div>

            {subSection === 'reviews' ? (
              <div className="space-y-3">
                {reviews.length === 0 ? (
                  <p className="rounded-xl border border-zinc-800 bg-[#0B0B0F] p-6 text-center text-sm text-zinc-400">
                    Nenhuma avaliação registrada.
                  </p>
                ) : (
                  reviews.map((review) => (
                    <div
                      key={review.id}
                      className="flex flex-col justify-between gap-4 rounded-xl border border-zinc-800 bg-[#0B0B0F] p-4 sm:flex-row sm:items-center"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-semibold text-white">{review.author}</span>
                          <span aria-hidden="true" className="text-zinc-600">
                            ·
                          </span>
                          <span className="text-zinc-400">{review.productPurchased}</span>
                          <span aria-hidden="true" className="text-zinc-600">
                            ·
                          </span>
                          <span
                            className={
                              review.approved
                                ? 'font-medium text-sky-400'
                                : 'font-medium text-amber-400'
                            }
                          >
                            {review.approved ? 'Aprovada' : 'Pendente de aprovação'}
                          </span>
                        </div>
                        <div className="flex items-center gap-0.5 text-amber-400">
                          {Array.from({ length: review.rating }).map((_, idx) => (
                            <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                          ))}
                        </div>
                        <p className="text-sm text-zinc-300">{review.comment}</p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        {!review.approved && (
                          <button
                            type="button"
                            onClick={() => onApproveReview(review.id)}
                            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-sky-500/20 px-3 py-2 text-xs font-semibold text-sky-300 hover:bg-sky-500/30"
                          >
                            <Check className="h-3.5 w-3.5" />
                            Aprovar
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onDeleteReview(review.id)}
                          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-500/20"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Excluir
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {orders.length === 0 ? (
                  <p className="rounded-xl border border-zinc-800 bg-[#0B0B0F] p-6 text-center text-sm text-zinc-400">
                    Nenhum pedido PIX realizado ainda.
                  </p>
                ) : (
                  orders.map((order) => {
                    const isPreparing = preparingOrderId === order.id;
                    const isEditing = editingOrderId === order.id;
                    const mailSubject = encodeURIComponent(
                      `BLOX STORY - Dados da sua conta (${order.id})`
                    );
                    const mailBody = encodeURIComponent(order.delivery?.message ?? '');

                    return (
                      <div
                        key={order.id}
                        className="rounded-xl border border-zinc-800 bg-[#0B0B0F] p-4"
                      >
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                          <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2 text-xs">
                              <span className="font-mono font-bold text-sky-400">{order.id}</span>
                              <span aria-hidden="true" className="text-zinc-600">
                                ·
                              </span>
                              <span className="inline-flex items-center gap-1 font-medium text-sky-200">
                                <Mail className="h-3.5 w-3.5 text-sky-400" />
                                {order.customerEmail || 'Sem e-mail'}
                              </span>
                              <span aria-hidden="true" className="text-zinc-600">
                                ·
                              </span>
                              <span className="text-zinc-300">Nick: {order.customerNick}</span>
                              <span aria-hidden="true" className="text-zinc-600">
                                ·
                              </span>
                              <span className="text-zinc-500">{order.createdAt}</span>
                              {order.couponCode && (
                                <>
                                  <span aria-hidden="true" className="text-zinc-600">
                                    ·
                                  </span>
                                  <span className="font-mono text-violet-400">
                                    Cupom {order.couponCode} (-{order.discountPercent}%)
                                  </span>
                                </>
                              )}
                            </div>
                            <ul className="space-y-0.5 text-sm text-zinc-200">
                              {order.items.map((item, idx) => (
                                <li key={`${order.id}-${idx}`}>
                                  {item.quantity}x {item.title}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex shrink-0 flex-wrap items-center gap-3">
                            <div className="text-right">
                              <span className="block font-mono text-base font-bold tabular-nums text-white">
                                {formatBRL(order.total)}
                              </span>
                              <span
                                className={`text-xs font-semibold ${
                                  order.status === 'Entregue'
                                    ? 'text-emerald-400'
                                    : 'text-amber-400'
                                }`}
                              >
                                {order.status === 'Entregue'
                                  ? 'Confirmado · Conta Gerada'
                                  : 'Pendente (Aguardando PIX)'}
                              </span>
                            </div>

                            {order.status === 'Pendente' ? (
                              <button
                                type="button"
                                disabled={Boolean(preparingOrderId)}
                                onClick={() => handleTriggerConfirmOrder(order)}
                                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-gradient-to-r from-sky-500 to-violet-600 px-3.5 py-2 text-xs font-bold text-white shadow-md shadow-sky-500/15 transition-all hover:brightness-110 disabled:opacity-60"
                              >
                                {isPreparing ? (
                                  <>
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                    Gerando Conta...
                                  </>
                                ) : (
                                  <>
                                    <Send className="h-3.5 w-3.5" />
                                    Confirmar PIX e Enviar Conta
                                  </>
                                )}
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => onReopenOrderPending(order.id)}
                                className="whitespace-nowrap rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-xs font-semibold text-zinc-300 hover:border-amber-500/50 hover:text-amber-300"
                              >
                                Reabrir Pendente
                              </button>
                            )}
                          </div>
                        </div>

                        {isPreparing && (
                          <div className="mt-3 flex items-center gap-2 rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 py-2 text-xs font-medium text-sky-300">
                            <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
                            <span>{preparingStepText}</span>
                          </div>
                        )}

                        {order.status === 'Entregue' && order.delivery && (
                          <div className="mt-4 space-y-3 rounded-xl border border-emerald-500/25 bg-[#111116] p-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div>
                                <p className="text-xs font-bold text-emerald-400">
                                  Conta Simulada Pronta e Liberada para {order.customerEmail}
                                </p>
                                <p className="text-[11px] text-zinc-400">
                                  {order.delivery.collectedItemsNote}
                                </p>
                              </div>
                              <div className="flex flex-wrap items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleRegenerateCredentials(order)}
                                  className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-300 hover:border-sky-500/40 hover:text-white"
                                >
                                  <RefreshCw className="h-3 w-3" />
                                  Nova Conta Simulada
                                </button>
                                {!isEditing && (
                                  <button
                                    type="button"
                                    onClick={() => handleStartEditCredentials(order)}
                                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-300 hover:border-violet-500/40 hover:text-white"
                                  >
                                    <Edit3 className="h-3 w-3" />
                                    Editar Usuário/Senha
                                  </button>
                                )}
                              </div>
                            </div>

                            {isEditing ? (
                              <div className="grid gap-3 rounded-lg border border-violet-500/30 bg-[#0B0B0F] p-3 sm:grid-cols-3">
                                <div>
                                  <label className="mb-1 block text-[11px] font-semibold text-zinc-400">
                                    Usuário
                                  </label>
                                  <input
                                    type="text"
                                    value={editUsername}
                                    onChange={(e) => setEditUsername(e.target.value)}
                                    className="w-full rounded-lg border border-zinc-700 bg-[#111116] px-2.5 py-1.5 font-mono text-xs text-white focus:border-sky-500 focus:outline-none"
                                  />
                                </div>
                                <div>
                                  <label className="mb-1 block text-[11px] font-semibold text-zinc-400">
                                    Senha
                                  </label>
                                  <input
                                    type="text"
                                    value={editPassword}
                                    onChange={(e) => setEditPassword(e.target.value)}
                                    className="w-full rounded-lg border border-zinc-700 bg-[#111116] px-2.5 py-1.5 font-mono text-xs text-white focus:border-sky-500 focus:outline-none"
                                  />
                                </div>
                                <div className="flex items-end gap-2">
                                  <button
                                    type="button"
                                    onClick={() => handleSaveEditedCredentials(order)}
                                    className="rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-bold text-zinc-950 hover:bg-sky-400"
                                  >
                                    Salvar
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setEditingOrderId(null)}
                                    className="rounded-lg border border-zinc-700 px-3 py-1.5 text-xs text-zinc-300 hover:text-white"
                                  >
                                    Cancelar
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <div className="grid gap-3 sm:grid-cols-2">
                                <div className="rounded-lg border border-zinc-800 bg-[#0B0B0F] px-3 py-2">
                                  <span className="flex items-center gap-1 text-[11px] font-semibold uppercase text-zinc-400">
                                    <User className="h-3 w-3 text-sky-400" />
                                    Usuário
                                  </span>
                                  <code className="font-mono text-sm font-bold text-white select-all">
                                    {order.delivery.username}
                                  </code>
                                </div>
                                <div className="rounded-lg border border-zinc-800 bg-[#0B0B0F] px-3 py-2">
                                  <span className="flex items-center gap-1 text-[11px] font-semibold uppercase text-zinc-400">
                                    <KeyRound className="h-3 w-3 text-violet-400" />
                                    Senha
                                  </span>
                                  <code className="font-mono text-sm font-bold text-white select-all">
                                    {order.delivery.password}
                                  </code>
                                </div>
                              </div>
                            )}

                            <div className="rounded-lg border border-zinc-800 bg-[#0B0B0F] p-3">
                              <span className="mb-1 block text-[11px] font-semibold uppercase text-zinc-400">
                                Mensagem pronta para e-mail ({order.customerEmail})
                              </span>
                              <pre className="max-h-36 overflow-y-auto whitespace-pre-wrap font-sans text-xs leading-relaxed text-zinc-300">
                                {order.delivery.message}
                              </pre>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  handleCopyEmailMessage(order.id, order.delivery!.message)
                                }
                                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500/20 px-3 py-2 text-xs font-semibold text-sky-300 hover:bg-sky-500/30"
                              >
                                {copiedOrderId === order.id ? (
                                  <>
                                    <Check className="h-3.5 w-3.5" />
                                    Mensagem Copiada
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3.5 w-3.5" />
                                    Copiar Mensagem com Login/Senha
                                  </>
                                )}
                              </button>

                              {order.customerEmail && (
                                <a
                                  href={`mailto:${encodeURIComponent(
                                    order.customerEmail
                                  )}?subject=${mailSubject}&body=${mailBody}`}
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25"
                                >
                                  <Mail className="h-3.5 w-3.5" />
                                  Enviar E-mail pelo App
                                </a>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </div>
        )}

        {activeTab === 'applications' && canViewApplications && (
          <div className="mt-5 space-y-3">
            {applications.length === 0 ? (
              <div className="rounded-xl border border-zinc-800 bg-[#0B0B0F] p-8 text-center">
                <Users className="mx-auto h-8 w-8 text-zinc-600" />
                <p className="mt-3 text-sm font-medium text-zinc-300">
                  Nenhum alistamento enviado até o momento.
                </p>
                <p className="mt-1 text-xs text-zinc-500">
                  As candidaturas enviadas no modal Cargos aparecerão aqui.
                </p>
              </div>
            ) : (
              applications.map((app) => (
                <div
                  key={app.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-zinc-800 bg-[#0B0B0F] p-4 sm:flex-row sm:items-start"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-display text-sm font-bold text-white">
                        {app.nick}
                      </span>
                      <span aria-hidden="true" className="text-zinc-600">
                        ·
                      </span>
                      <span className="font-semibold text-violet-400">
                        Cargo desejado: {app.desiredRole}
                      </span>
                      <span aria-hidden="true" className="text-zinc-600">
                        ·
                      </span>
                      <span className="text-zinc-500">{app.createdAt}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-zinc-300">{app.reason}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteApplication(app.id)}
                    aria-label={`Excluir alistamento de ${app.nick}`}
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs font-medium text-zinc-400 hover:border-rose-500/40 hover:text-rose-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remover
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};
