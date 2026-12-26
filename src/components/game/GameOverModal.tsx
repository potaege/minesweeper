import { useEffect } from 'react';
import { useGameStore } from '../../store/useGameStore';

export function GameOverModal() {
  const status = useGameStore((s) => s.status);
  const elapsedSec = useGameStore((s) => s.elapsedSec);
  const startNewGame = useGameStore((s) => s.startNewGame);
  const returnToMenu = useGameStore((s) => s.returnToMenu);

  const isGameOver = status === 'won' || status === 'lost';

  useEffect(() => {
    if (!isGameOver) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter') startNewGame();
      if (e.key === 'Escape') returnToMenu();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isGameOver, startNewGame, returnToMenu]);

  if (!isGameOver) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs">
      <section className="w-full max-w-sm rounded-3xl border border-slate-700 bg-slate-900 p-6 text-center text-slate-100 shadow-2xl">
        <div className="text-5xl">{status === 'won' ? '😎' : '💥'}</div>
        <h2 className="mt-3 text-2xl font-black">
          {status === 'won' ? 'ชนะแล้ว!' : 'เกมโอเวอร์'}
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          {status === 'won'
            ? `เคลียร์กระดานใน ${elapsedSec} วินาที`
            : `เหยียบระเบิดที่เวลา ${elapsedSec} วินาที`}
        </p>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={returnToMenu}
            className="flex-1 rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-700"
          >
            กลับหน้าเมนู
          </button>
          <button
            type="button"
            onClick={startNewGame}
            className="flex-1 rounded-xl bg-rose-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-rose-400"
          >
            เริ่มใหม่
          </button>
        </div>
      </section>
    </div>
  );
}
