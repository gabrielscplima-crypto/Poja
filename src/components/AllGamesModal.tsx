import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { ALL_GAMES_MODAL_LIST } from '../data/initialData';
import { BloxFruitsSubFilter, GameTab } from '../types/store';

interface AllGamesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectGame: (
    game: GameTab,
    subFilter?: BloxFruitsSubFilter,
    searchHint?: string
  ) => void;
}

export const AllGamesModal: React.FC<AllGamesModalProps> = ({
  isOpen,
  onClose,
  onSelectGame,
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="all-games-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-blue-500/35 bg-[#0A1638] p-5 shadow-2xl sm:p-6">
        <div className="flex items-center justify-between border-b border-blue-900/60 pb-4">
          <h2
            id="all-games-title"
            className="font-display text-xl font-bold text-white"
          >
            Escolha seu jogo
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar seleção de jogos"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-blue-700/60 bg-[#0D1E4D] text-zinc-200 transition-colors hover:border-sky-400 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {ALL_GAMES_MODAL_LIST.map((game) => (
            <button
              key={game.id}
              type="button"
              onClick={() => {
                onSelectGame(
                  game.targetGame,
                  game.targetSubFilter,
                  game.targetSearch
                );
                onClose();
              }}
              className="group overflow-hidden rounded-xl border border-blue-500/35 bg-[#060E26] text-left transition-all hover:-translate-y-0.5 hover:border-sky-400"
            >
              <div className="h-20 w-full overflow-hidden bg-[#081230] sm:h-24">
                <img
                  src={game.imageUrl}
                  alt={game.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="px-2 py-2 text-center">
                <span className="font-display line-clamp-1 text-[11px] font-extrabold tracking-wide text-white">
                  {game.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
