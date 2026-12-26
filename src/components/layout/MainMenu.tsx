import { Bomb, HelpCircle, Play, Settings } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';

export function MainMenu() {
  const setScreen = useGameStore((s) => s.setScreen);
  const setModal = useGameStore((s) => s.openModal);
  const soundEnabled = useGameStore((s) => s.soundEnabled);

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-4 text-slate-900">
      <section className="w-full max-w-sm rounded-3xl bg-white p-8 text-center shadow-xl shadow-slate-900/10 ring-1 ring-slate-200">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-md">
          <Bomb className="h-8 w-8" />
        </div>

        <h1 className="text-3xl font-black tracking-tight">MINESWEEPER</h1>
        <p className="mt-1.5 text-sm text-slate-500">
          เลือกระดับความยาก อ่านกติกา หรือปรับเสียงก่อนเริ่ม
        </p>

        <div className="mt-7 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => setScreen('level')}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3.5 text-base font-bold text-white transition hover:bg-slate-800 active:scale-[0.99]"
          >
            <Play className="h-5 w-5" />
            เล่น
          </button>

          <button
            type="button"
            onClick={() => setModal('help')}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-200"
          >
            <HelpCircle className="h-4 w-4" />
            ช่วยเหลือ
          </button>

          <button
            type="button"
            onClick={() => setModal('settings')}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-200"
          >
            <Settings className="h-4 w-4" />
            ตั้งค่า
            <span className="ml-auto rounded-full bg-white px-2 py-0.5 text-xs text-slate-500 ring-1 ring-slate-200">
              เสียง {soundEnabled ? 'เปิด' : 'ปิด'}
            </span>
          </button>
        </div>
      </section>
    </main>
  );
}
