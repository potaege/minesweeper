import { LEVEL_CONFIG, useGameStore } from '../../store/useGameStore';

function formatCounter(value: number): string {
  if (value < 0) {
    return `-${String(Math.min(99, Math.abs(value))).padStart(2, '0')}`;
  }
  return String(Math.min(999, value)).padStart(3, '0');
}

function getFace(status: 'idle' | 'playing' | 'won' | 'lost'): string {
  switch (status) {
    case 'won':
      return '😎';
    case 'lost':
      return '💥';
    case 'playing':
      return '😬';
    default:
      return '🙂';
  }
}

export function GameHeader() {
  const difficulty = useGameStore((s) => s.difficulty);
  const status = useGameStore((s) => s.status);
  const elapsedSec = useGameStore((s) => s.elapsedSec);
  const flagMode = useGameStore((s) => s.flagMode);
  const board = useGameStore((s) => s.board);

  const startNewGame = useGameStore((s) => s.startNewGame);
  const toggleFlagMode = useGameStore((s) => s.toggleFlagMode);
  const setScreen = useGameStore((s) => s.setScreen);
  const openModal = useGameStore((s) => s.openModal);

  const totalMines = LEVEL_CONFIG[difficulty].mines;
  const flaggedCount = board.reduce(
    (sum, row) => sum + row.filter((cell) => cell.isFlagged).length,
    0
  );
  const minesLeft = totalMines - flaggedCount;

  return (
    <header className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-3 py-2.5">
      
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setScreen('level')}
          className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
        >
          ← ด่าน
        </button>

        <div
          title="ระเบิดที่เหลือ"
          className="rounded-lg border border-slate-800 bg-black px-3 py-1 font-mono text-base font-bold tracking-widest text-rose-400"
        >
          💣 {formatCounter(minesLeft)}
        </div>
      </div>

    
      <button
        type="button"
        onClick={startNewGame}
        title="เริ่มเกมใหม่"
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-600 bg-slate-800 text-xl transition hover:scale-105 hover:bg-slate-700 active:scale-95"
      >
        {getFace(status)}
      </button>


      <div className="flex items-center gap-2">
        <div
          title="เวลาที่เล่น"
          className="rounded-lg border border-slate-800 bg-black px-3 py-1 font-mono text-base font-bold tracking-widest text-emerald-400"
        >
          ⏱ {formatCounter(elapsedSec)}
        </div>

        <button
          type="button"
          onClick={toggleFlagMode}
          aria-pressed={flagMode}
          title="สลับโหมดปักธง (สำหรับมือถือ/ทัช)"
          className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
            flagMode
              ? 'border-amber-400 bg-amber-500/20 text-amber-300'
              : 'border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          🚩 {flagMode ? 'ON' : 'OFF'}
        </button>

        <button
          type="button"
          onClick={() => openModal('settings')}
          title="ตั้งค่า"
          className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
        >
          ⚙
        </button>
      </div>
    </header>
  );
}
