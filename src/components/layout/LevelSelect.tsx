import { ArrowLeft, Grid3X3, Play } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';
import { LEVEL_CONFIG, type Difficulty } from '../../types/game';

const LEVELS: Difficulty[] = ['easy', 'medium', 'hard'];

export function LevelSelect() {
  const difficulty = useGameStore((s) => s.difficulty);
  const setDifficulty = useGameStore((s) => s.setDifficulty);
  const setScreen = useGameStore((s) => s.setScreen);

  const handlePick = (level: Difficulty) => {
    setDifficulty(level);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-4 text-slate-900">
      <section className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl shadow-slate-900/10 ring-1 ring-slate-200">
        <div className="mb-6 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setScreen('menu')}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition hover:bg-slate-200"
            aria-label="กลับหน้าหลัก"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-xl font-black">เลือกระดับความยาก</h1>
            <p className="text-xs text-slate-500">เลือกโหมดก่อน แล้วค่อยกดเริ่มเล่น</p>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {LEVELS.map((level) => {
            const cfg = LEVEL_CONFIG[level];
            const isSelected = difficulty === level;

            return (
              <button
                key={level}
                type="button"
                onClick={() => handlePick(level)}
                className={`flex items-center justify-between rounded-2xl border p-4 text-left transition ${
                  isSelected
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-900 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Grid3X3 className="h-5 w-5 opacity-80" />
                  <div>
                    <div className="text-base font-bold">{cfg.label}</div>
                    <div
                      className={`text-xs ${
                        isSelected ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      ตาราง {cfg.rows} × {cfg.cols}
                    </div>
                  </div>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    isSelected
                      ? 'bg-white/15 text-white'
                      : 'bg-white text-slate-700 ring-1 ring-slate-200'
                  }`}
                >
                  {cfg.mines} ระเบิด
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setScreen('game')}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 py-3.5 text-base font-bold text-white transition hover:bg-slate-800 active:scale-[0.99]"
        >
          <Play className="h-5 w-5" />
          เริ่มเล่น ({LEVEL_CONFIG[difficulty].label})
        </button>
      </section>
    </main>
  );
}
