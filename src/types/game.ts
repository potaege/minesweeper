export type Screen = 'menu' | 'level' | 'game';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type GameStatus = 'idle' | 'playing' | 'won' | 'lost';
export type ActiveModal = 'none' | 'help' | 'settings';

export interface LevelConfig {
  label: string;
  rows: number;
  cols: number;
  mines: number;
}

export const LEVEL_CONFIG: Record<Difficulty, LevelConfig> = {
  easy: { label: 'ง่าย', rows: 9, cols: 9, mines: 10 },
  medium: { label: 'ปานกลาง', rows: 16, cols: 16, mines: 40 },
  hard: { label: 'ยาก', rows: 16, cols: 30, mines: 99 },
};
