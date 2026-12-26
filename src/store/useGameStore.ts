import { create } from 'zustand';
import { playSound } from '../audio/sound';
import {
  type Cell,
  checkWin,
  countAdjacentMines,
  createEmptyBoard,
  placeMines,
  revealCell,
  toggleFlag,
} from '../engine/board';
import {
  type ActiveModal,
  type Difficulty,
  type GameStatus,
  LEVEL_CONFIG,
  type Screen,
} from '../types/game';

export {
  type ActiveModal,
  type Difficulty,
  type GameStatus,
  LEVEL_CONFIG,
  type Screen,
} from '../types/game';

interface GameStore {
  screen: Screen;
  difficulty: Difficulty;
  activeModal: ActiveModal;
  soundEnabled: boolean;

  board: Cell[][];
  status: GameStatus;
  elapsedSec: number;
  flagMode: boolean;
  gameSeed: number;

  setScreen: (screen: Screen) => void;
  setDifficulty: (difficulty: Difficulty) => void;
  openModal: (modal: Exclude<ActiveModal, 'none'>) => void;
  closeModal: () => void;
  toggleSound: () => void;
  toggleFlagMode: () => void;
  tickTimer: () => void;

  startNewGame: () => void;
  returnToMenu: () => void;
  revealAt: (row: number, col: number) => void;
  flagAt: (row: number, col: number) => void;
}

const makeFreshBoard = (difficulty: Difficulty) => {
  const { rows, cols } = LEVEL_CONFIG[difficulty];
  return createEmptyBoard(rows, cols);
};

export const useGameStore = create<GameStore>((set, get) => ({
  screen: 'menu',
  difficulty: 'easy',
  activeModal: 'none',
  soundEnabled: true,

  board: makeFreshBoard('easy'),
  status: 'idle',
  elapsedSec: 0,
  flagMode: false,
  gameSeed: 0,

  setScreen: (screen) => {
    if (screen === 'game') {
      const difficulty = get().difficulty;
      set((s) => ({
        screen,
        board: makeFreshBoard(difficulty),
        status: 'idle',
        elapsedSec: 0,
        flagMode: false,
        gameSeed: s.gameSeed + 1,
      }));
      return;
    }
    set({ screen });
  },

  setDifficulty: (difficulty) => {
    set((s) => ({
      difficulty,
      board: makeFreshBoard(difficulty),
      status: 'idle',
      elapsedSec: 0,
      flagMode: false,
      gameSeed: s.gameSeed + 1,
    }));
  },

  openModal: (activeModal) => set({ activeModal }),
  closeModal: () => set({ activeModal: 'none' }),
  toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),
  toggleFlagMode: () => set((s) => ({ flagMode: !s.flagMode })),
  tickTimer: () => {
    if (get().status === 'playing') {
      set((s) => ({ elapsedSec: s.elapsedSec + 1 }));
    }
  },

  startNewGame: () => {
    const difficulty = get().difficulty;
    set((s) => ({
      board: makeFreshBoard(difficulty),
      status: 'idle',
      elapsedSec: 0,
      flagMode: false,
      gameSeed: s.gameSeed + 1,
    }));
  },

  returnToMenu: () => {
    set({
      screen: 'menu',
      status: 'idle',
      elapsedSec: 0,
      flagMode: false,
    });
  },

  revealAt: (row, col) => {
    const state = get();
    if (state.status === 'won' || state.status === 'lost') return;

    let workingBoard = state.board;
    let nextStatus: GameStatus = state.status;

    if (state.status === 'idle') {
      const cfg = LEVEL_CONFIG[state.difficulty];
      const empty = createEmptyBoard(cfg.rows, cfg.cols);
      const mined = placeMines(empty, cfg.mines, row, col);
      workingBoard = countAdjacentMines(mined);
      nextStatus = 'playing';
    }

    const { board: revealed, hitMine } = revealCell(workingBoard, row, col);

    if (hitMine) {
      playSound('lose', state.soundEnabled);
      set({ board: revealed, status: 'lost' });
      return;
    }

    const won = checkWin(revealed);
    playSound(won ? 'win' : 'reveal', state.soundEnabled);
    set({
      board: revealed,
      status: won ? 'won' : nextStatus,
    });
  },

  flagAt: (row, col) => {
    const state = get();
    if (state.status !== 'idle' && state.status !== 'playing') return;

    const wasFlagged = state.board[row]?.[col]?.isFlagged ?? false;
    const nextBoard = toggleFlag(state.board, row, col);
    playSound(wasFlagged ? 'unflag' : 'flag', state.soundEnabled);
    set({ board: nextBoard });
  },
}));
