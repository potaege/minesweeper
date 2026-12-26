import { useEffect } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { BoardGrid } from './BoardGrid';
import { GameHeader } from './GameHeader';
import { GameOverModal } from './GameOverModal';

export function GameScreen() {
  const status = useGameStore((s) => s.status);
  const difficulty = useGameStore((s) => s.difficulty);
  const elapsedSec = useGameStore((s) => s.elapsedSec);
  const gameSeed = useGameStore((s) => s.gameSeed);
  const tickTimer = useGameStore((s) => s.tickTimer);
  const startNewGame = useGameStore((s) => s.startNewGame);
  const openModal = useGameStore((s) => s.openModal);

  useEffect(() => {
    if (status !== 'playing') return;

    const timerId = window.setInterval(() => {
      tickTimer();
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [status, tickTimer]);

  const isGameOver = status === 'won' || status === 'lost';

  return (
    <section className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-3 py-4">
      <GameHeader />

      <BoardGrid key={gameSeed} />

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
        <span>
          ระดับ: <strong className="uppercase text-slate-200">{difficulty}</strong> • คลิกซ้ายเปิดช่อง • คลิกขวาปักธง
        </span>

        <button
          type="button"
          onClick={() => openModal('help')}
          className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-slate-200 transition hover:bg-slate-800"
        >
          วิธีเล่น
        </button>
      </div>

      {isGameOver && (
        <div
          className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 ${
            status === 'won'
              ? 'border-emerald-500/60 bg-emerald-950/50 text-emerald-200'
              : 'border-rose-500/60 bg-rose-950/50 text-rose-200'
          }`}
        >
          <div className="text-sm font-semibold">
            {status === 'won'
              ? `ชนะแล้ว! เคลียร์กระดานใน ${elapsedSec} วินาที`
              : `โดนระเบิดแล้ว! เล่นไปได้ ${elapsedSec} วินาที`}
          </div>

          <button
            type="button"
            onClick={startNewGame}
            className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-900 transition hover:bg-white"
          >
            เล่นอีกครั้ง
          </button>
        </div>
      )}

      <GameOverModal />
    </section>
  );
}
