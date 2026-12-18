import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Crown,
  KeyRound,
  LogOut,
  Send,
  Shield,
  ShieldAlert,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { RecruitmentApplication, StaffRole } from '../types/store';
import { STAFF_CREDENTIALS } from '../data/initialData';

interface RolesModalProps {
  isOpen: boolean;
  currentRole: StaffRole | null;
  applicationsCount: number;
  onClose: () => void;
  onLoginSuccess: (role: StaffRole) => void;
  onLogout: () => void;
  onSubmitApplication: (app: RecruitmentApplication) => void;
  onOpenApplicationsPanel: () => void;
}

const ROLE_ORDER: StaffRole[] = ['Dono', 'Gerente', 'Admin', 'Moderador'];

const ROLE_ICONS: Record<StaffRole, React.ReactNode> = {
  Dono: <Crown className="h-5 w-5 text-sky-400" />,
  Gerente: <Shield className="h-5 w-5 text-violet-400" />,
  Admin: <ShieldAlert className="h-5 w-5 text-sky-300" />,
  Moderador: <UserCheck className="h-5 w-5 text-zinc-300" />,
};

export const RolesModal: React.FC<RolesModalProps> = ({
  isOpen,
  currentRole,
  applicationsCount,
  onClose,
  onLoginSuccess,
  onLogout,
  onSubmitApplication,
  onOpenApplicationsPanel,
}) => {
  const [selectedRole, setSelectedRole] = useState<StaffRole | null>(null);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);

  // Recruitment form state
  const [nick, setNick] = useState('');
  const [desiredRole, setDesiredRole] = useState<StaffRole>('Moderador');
  const [reason, setReason] = useState('');
  const [recruitError, setRecruitError] = useState<string | null>(null);
  const [recruitSuccess, setRecruitSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSelectedRole(null);
      setPassword('');
      setLoginError(null);
      setRecruitError(null);
      setRecruitSuccess(false);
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

  if (!isOpen) return null;

  const canViewApplications =
    currentRole === 'Dono' || currentRole === 'Gerente' || currentRole === 'Admin';

  const handleSelectRole = (role: StaffRole) => {
    setSelectedRole(role);
    setPassword('');
    setLoginError(null);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) return;
    const expected = STAFF_CREDENTIALS[selectedRole].password;
    if (password.trim() === expected) {
      setLoginError(null);
      setPassword('');
      setSelectedRole(null);
      onLoginSuccess(selectedRole);
      onClose();
    } else {
      setLoginError(`Senha incorreta para o cargo ${selectedRole}. Tente novamente.`);
    }
  };

  const handleRecruitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanNick = nick.trim();
    const cleanReason = reason.trim();

    if (cleanNick.length < 2) {
      setRecruitError('Informe seu nome ou nick no Discord/Roblox.');
      return;
    }
    if (cleanReason.length < 10) {
      setRecruitError('Escreva brevemente por que deseja entrar na equipe (mínimo 10 caracteres).');
      return;
    }

    const now = new Date();
    const application: RecruitmentApplication = {
      id: `ALIST-${Date.now()}`,
      nick: cleanNick,
      desiredRole,
      reason: cleanReason,
      createdAt: `${now.toLocaleDateString('pt-BR')} ${now.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
      })}`,
    };

    onSubmitApplication(application);
    setNick('');
    setReason('');
    setRecruitError(null);
    setRecruitSuccess(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="roles-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-zinc-800 bg-[#111116] p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
          <div>
            <h2
              id="roles-modal-title"
              className="font-display text-xl font-bold text-white"
            >
              Cargos da Equipe e Alistamento
            </h2>
            <p className="mt-1 text-xs text-zinc-400">
              Acesse o painel administrativo com a senha do seu cargo ou envie sua candidatura.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar modal de cargos"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 transition-colors hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Logged-in banner */}
        {currentRole && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-sky-500/30 bg-sky-500/10 px-4 py-3">
            <div className="flex items-center gap-2.5 text-sm text-zinc-100">
              {ROLE_ICONS[currentRole]}
              <span>
                Logado atualmente como <strong>{currentRole}</strong>
              </span>
            </div>
            <div className="flex items-center gap-2">
              {canViewApplications && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenApplicationsPanel();
                  }}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-violet-500/40 bg-violet-500/15 px-3 py-1.5 text-xs font-semibold text-violet-200 hover:bg-violet-500/25"
                >
                  <Users className="h-3.5 w-3.5" />
                  Ver Alistamentos ({applicationsCount})
                </button>
              )}
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:border-zinc-600"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sair
              </button>
            </div>
          </div>
        )}

        {/* PART A: Staff Login */}
        <section className="mt-6">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-white">
              Parte A — Login da Equipe
            </h3>
            <span className="text-xs text-zinc-500">Selecione um cargo para entrar</span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {ROLE_ORDER.map((role) => {
              const isSelected = selectedRole === role;
              const isActiveSession = currentRole === role;
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => handleSelectRole(role)}
                  className={`flex flex-col items-start rounded-xl border p-4 text-left transition-all ${
                    isSelected
                      ? 'border-sky-500 bg-sky-500/10'
                      : isActiveSession
                      ? 'border-violet-500/50 bg-violet-500/10'
                      : 'border-zinc-800 bg-[#0B0B0F] hover:border-zinc-700 hover:bg-zinc-900/70'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      {ROLE_ICONS[role]}
                      <span className="font-display text-base font-bold text-white">
                        {role}
                      </span>
                    </div>
                    {isActiveSession && (
                      <span className="text-xs font-semibold text-violet-300">Ativo</span>
                    )}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    {STAFF_CREDENTIALS[role].summary}
                  </p>
                </button>
              );
            })}
          </div>

          {selectedRole && (
            <form
              onSubmit={handleLoginSubmit}
              className="mt-4 rounded-xl border border-zinc-800 bg-[#0B0B0F] p-4"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                <div className="flex-1">
                  <label
                    htmlFor="staff-password-input"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-zinc-300"
                  >
                    <KeyRound className="h-3.5 w-3.5 text-sky-400" />
                    Senha para {selectedRole}
                  </label>
                  <input
                    id="staff-password-input"
                    type="password"
                    autoFocus
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (loginError) setLoginError(null);
                    }}
                    placeholder={`Digite a senha de ${selectedRole}`}
                    className="w-full rounded-xl border border-zinc-800 bg-[#111116] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-sky-500 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="shrink-0 whitespace-nowrap rounded-xl bg-gradient-to-r from-sky-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
                >
                  Entrar como {selectedRole}
                </button>
              </div>
              {loginError && (
                <p className="mt-2 text-xs font-medium text-rose-400">{loginError}</p>
              )}
            </form>
          )}
        </section>

        {/* Divider */}
        <div className="my-7 border-t border-zinc-800" />

        {/* PART B: Recruitment / Alistamento */}
        <section>
          <div className="mb-4">
            <h3 className="font-display text-base font-bold text-white">
              Parte B — Quer fazer parte da equipe? Aliste-se!
            </h3>
            <p className="mt-1 text-xs text-zinc-400">
              Preencha os dados abaixo. Sua candidatura ficará disponível para análise da liderança.
            </p>
          </div>

          {recruitSuccess && (
            <div className="mb-4 flex items-center gap-3 rounded-xl border border-sky-500/30 bg-sky-500/10 p-3.5 text-sm text-sky-200">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-sky-400" />
              <div>
                <p className="font-semibold text-white">Alistamento enviado com sucesso!</p>
                <p className="text-xs text-zinc-300">
                  Nossa equipe de Dono, Gerente e Admin já pode visualizar sua candidatura.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleRecruitSubmit} className="space-y-3.5">
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="recruit-nick"
                  className="mb-1.5 block text-xs font-semibold text-zinc-300"
                >
                  Nome / Nick no Discord ou Roblox
                </label>
                <input
                  id="recruit-nick"
                  type="text"
                  value={nick}
                  onChange={(e) => {
                    setNick(e.target.value);
                    if (recruitError) setRecruitError(null);
                    if (recruitSuccess) setRecruitSuccess(false);
                  }}
                  placeholder="Ex: PedroBlox#4412"
                  className="w-full rounded-xl border border-zinc-800 bg-[#0B0B0F] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-violet-500 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="recruit-role"
                  className="mb-1.5 block text-xs font-semibold text-zinc-300"
                >
                  Cargo desejado
                </label>
                <select
                  id="recruit-role"
                  value={desiredRole}
                  onChange={(e) => setDesiredRole(e.target.value as StaffRole)}
                  className="w-full rounded-xl border border-zinc-800 bg-[#0B0B0F] px-3.5 py-2.5 text-sm text-white focus:border-violet-500 focus:outline-none"
                >
                  {ROLE_ORDER.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="recruit-reason"
                className="mb-1.5 block text-xs font-semibold text-zinc-300"
              >
                Por que quer entrar na equipe
              </label>
              <textarea
                id="recruit-reason"
                rows={3}
                value={reason}
                onChange={(e) => {
                  setReason(e.target.value);
                  if (recruitError) setRecruitError(null);
                  if (recruitSuccess) setRecruitSuccess(false);
                }}
                placeholder="Conte sua experiência com suporte, vendas, moderação ou Blox Fruits..."
                className="w-full rounded-xl border border-zinc-800 bg-[#0B0B0F] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-violet-500 focus:outline-none"
              />
            </div>

            {recruitError && (
              <p className="text-xs font-medium text-rose-400">{recruitError}</p>
            )}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-violet-500/40 bg-violet-600/20 px-5 py-3 text-sm font-semibold text-violet-200 transition-colors hover:bg-violet-600/35 sm:w-auto"
            >
              <Send className="h-4 w-4" />
              Enviar Alistamento
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};
