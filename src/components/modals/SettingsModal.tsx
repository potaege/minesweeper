import { useEffect } from 'react';
import { Volume2, VolumeX, X } from 'lucide-react';
import { playSound } from '../../audio/sound';
import { useGameStore } from '../../store/useGameStore';

export function SettingsModal() {
  const activeModal = useGameStore((s) => s.activeModal);
  const closeModal = useGameStore((s) => s.closeModal);
  const soundEnabled = useGameStore((s) => s.soundEnabled);
  const toggleSound = useGameStore((s) => s.toggleSound);

  useEffect(() => {
    if (activeModal !== 'settings') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal, closeModal]);

  if (activeModal !== 'settings') return null;

  const handleToggleSound = () => {
    const next = !soundEnabled;
    toggleSound();
    if (next) playSound('flag', true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
      onClick={closeModal}
    >
      <section
        className="w-full max-w-sm rounded-3xl bg-white p-6 text-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-black">ตั้งค่า</h2>
          <button
            type="button"
            onClick={closeModal}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition hover:bg-slate-200"
            aria-label="ปิดหน้าต่างตั้งค่า"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleToggleSound}
          className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-left transition hover:bg-slate-100"
        >
          <div className="flex items-center gap-3">
            {soundEnabled ? (
              <Volume2 className="h-5 w-5 text-slate-900" />
            ) : (
              <VolumeX className="h-5 w-5 text-slate-400" />
            )}
            <div>
              <div className="text-sm font-bold">เสียงเอฟเฟกต์</div>
              <div className="text-xs text-slate-500">เสียงคลิก ปักธง แพ้/ชนะ</div>
            </div>
          </div>

          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              soundEnabled ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-600'
            }`}
          >
            {soundEnabled ? 'เปิด' : 'ปิด'}
          </span>
        </button>
      </section>
    </div>
  );
}
