export interface Cell {
  row: number;
  col: number;
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  adjacentMines: number;
}

export function createEmptyBoard(rows: number, cols: number): Cell[][] {
  return Array.from({ length: rows }, (_, row) =>
    Array.from({ length: cols }, (_, col) => ({
      row,
      col,
      isMine: false,
      isRevealed: false,
      isFlagged: false,
      adjacentMines: 0,
    }))
  );
}


export function placeMines(
  board: Cell[][],
  mineCount: number,
  safeRow: number,
  safeCol: number
): Cell[][] {
  const rows = board.length;
  const cols = board[0].length;

  const next = board.map((r) => r.map((cell) => ({ ...cell })));

  const forbidden = new Set<string>();
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      const r = safeRow + dr;
      const c = safeCol + dc;
      if (r >= 0 && r < rows && c >= 0 && c < cols) {
        forbidden.add(`${r},${c}`);
      }
    }
  }

  const candidates: Array<{ row: number; col: number }> = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (!forbidden.has(`${r},${c}`)) {
        candidates.push({ row: r, col: c });
      }
    }
  }

  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }

  const actualMines = Math.min(mineCount, candidates.length);
  for (let i = 0; i < actualMines; i++) {
    const { row, col } = candidates[i];
    next[row][col].isMine = true;
  }

  return next;
}

export function countAdjacentMines(board: Cell[][]): Cell[][] {
  const rows = board.length;
  const cols = board[0].length;
  const next = board.map((r) => r.map((cell) => ({ ...cell })));

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (next[r][c].isMine) {
        next[r][c].adjacentMines = 0;
        continue;
      }

      let count = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && next[nr][nc].isMine) {
            count++;
          }
        }
      }

      next[r][c].adjacentMines = count;
    }
  }

  return next;
}

export interface RevealResult {
  board: Cell[][];
  hitMine: boolean;
}

export function revealCell(board: Cell[][], startRow: number, startCol: number): RevealResult {
  const rows = board.length;
  const cols = board[0].length;
  const next = board.map((r) => r.map((cell) => ({ ...cell })));

  const start = next[startRow]?.[startCol];
  if (!start || start.isRevealed || start.isFlagged) {
    return { board: next, hitMine: false };
  }

  // กดโดนระเบิด: เปิดระเบิดทั้งหมดให้เห็น แล้วจบตา
  if (start.isMine) {
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (next[r][c].isMine) {
          next[r][c].isRevealed = true;
        }
      }
    }
    return { board: next, hitMine: true };
  }

  // BFS flood-fill เปิดช่องว่างติดกัน
  const queue: Array<[number, number]> = [[startRow, startCol]];
  let head = 0;

  while (head < queue.length) {
    const [r, c] = queue[head++];
    const cell = next[r][c];

    if (cell.isRevealed || cell.isFlagged) continue;
    cell.isRevealed = true;

    // ถ้ามีตัวเลขรอบข้าง ให้โชว์เลขแล้วหยุดลามตรงช่องนี้
    if (cell.adjacentMines > 0) continue;

    // ถ้าเป็น 0 ให้ดันเพื่อนบ้าน 8 ทิศเข้าคิวต่อ
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
          const neighbor = next[nr][nc];
          if (!neighbor.isRevealed && !neighbor.isFlagged && !neighbor.isMine) {
            queue.push([nr, nc]);
          }
        }
      }
    }
  }

  return { board: next, hitMine: false };
}

export function toggleFlag(board: Cell[][], row: number, col: number): Cell[][] {
  const next = board.map((r) => r.map((cell) => ({ ...cell })));
  const cell = next[row]?.[col];

  if (!cell || cell.isRevealed) return next;

  cell.isFlagged = !cell.isFlagged;
  return next;
}

export function checkWin(board: Cell[][]): boolean {
  for (const row of board) {
    for (const cell of row) {
      if (!cell.isMine && !cell.isRevealed) {
        return false;
      }
    }
  }
  return true;
}
