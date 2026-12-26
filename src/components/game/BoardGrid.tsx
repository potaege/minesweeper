import type { MouseEvent } from 'react';
import type { Cell } from '../../engine/board';
import { useGameStore } from '../../store/useGameStore';

const NUMBER_COLORS: Record<number, string> = {
  1: 'text-sky-400',
  2: 'text-emerald-400',
  3: 'text-rose-400',
  4: 'text-indigo-400',
  5: 'text-amber-400',
  6: 'text-cyan-300',
  7: 'text-fuchsia-300',
  8: 'text-slate-300',
};

function renderCellContent(cell: Cell, status: 'idle' | 'playing' | 'won' | 'lost') {
  if (cell.isRevealed) {
    if (cell.isMine) return '💣';
    if (cell.adjacentMines > 0) return cell.adjacentMines;
    return null;
  }

  if (status === 'lost' && cell.isMine && !cell.isFlagged) {
    return '💣';
  }

  if (cell.isFlagged) {
    return '🚩';
  }

  return null;
}

export function BoardGrid() {
  const board = useGameStore((s) => s.board);
  const status = useGameStore((s) => s.status);
  const flagMode = useGameStore((s) => s.flagMode);
  const revealAt = useGameStore((s) => s.revealAt);
  const flagAt = useGameStore((s) => s.flagAt);

  const rows = board.length || 9;
  const cols = board[0]?.length ?? 9;
  const isGameOver = status === 'won' || status === 'lost';
  const isDense = cols >= 24;

  const handleLeftClick = (row: number, col: number, cell: Cell) => {
    if (isGameOver) return;

    if (flagMode) {
      if (!cell.isRevealed) {
        flagAt(row, col);
      }
      return;
    }

    if (cell.isFlagged || cell.isRevealed) return;
    revealAt(row, col);
  };

  const handleContextMenu = (
    e: MouseEvent<HTMLButtonElement>,
    row: number,
    col: number,
    cell: Cell
  ) => {
    e.preventDefault();
    if (isGameOver || cell.isRevealed) return;
    flagAt(row, col);
  };

  return (
    <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl border border-slate-700 bg-slate-950/90 p-2">
      <div
        className="grid h-full max-h-full w-full max-w-full gap-0.5 sm:gap-1"
        style={{
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
          aspectRatio: `${cols} / ${rows}`,
        }}
      >
        {board.map((rowCells, rIdx) =>
          rowCells.map((cell, cIdx) => {
            const isWrongFlag = status === 'lost' && cell.isFlagged && !cell.isMine;
            const numberClass =
              cell.isRevealed && !cell.isMine && cell.adjacentMines > 0
                ? NUMBER_COLORS[cell.adjacentMines] ?? 'text-slate-200'
                : 'text-slate-100';

            let surfaceClass =
              'border-slate-600 bg-slate-800 hover:bg-slate-700 active:translate-y-px';

            if (cell.isRevealed) {
              surfaceClass = cell.isMine
                ? 'border-rose-500 bg-rose-600/80'
                : 'border-slate-800 bg-slate-900/90';
            } else if (isWrongFlag) {
              surfaceClass = 'border-amber-500/70 bg-amber-950/70';
            }

            return (
              <button
                key={`${rIdx}-${cIdx}`}
                type="button"
                disabled={isGameOver}
                onClick={() => handleLeftClick(rIdx, cIdx, cell)}
                onContextMenu={(e) => handleContextMenu(e, rIdx, cIdx, cell)}
                aria-label={`แถว ${rIdx + 1} คอลัมน์ ${cIdx + 1}`}
                className={`flex aspect-square h-full w-full min-h-0 min-w-0 select-none items-center justify-center rounded border font-mono font-bold leading-none transition ${
                  isDense
                    ? 'text-[9px] sm:text-[11px] md:text-xs'
                    : 'text-xs sm:text-sm md:text-base'
                } ${surfaceClass} ${numberClass}`}
              >
                {isWrongFlag ? '❌' : renderCellContent(cell, status)}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
