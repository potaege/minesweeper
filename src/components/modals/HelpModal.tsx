import { useEffect } from 'react';
import { Flag, MousePointerClick, ShieldAlert, X } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';

export function HelpModal() {
  const activeModal = useGameStore((s) => s.activeModal);
  const closeModal = useGameStore((s) => s.closeModal);

  useEffect(() => {
    if (activeModal !== 'help') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal, closeModal]);

  if (activeModal !== 'help') return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
      onClick={closeModal}
    >
      <section
        className="w-full max-w-sm rounded-3xl bg-white p-6 text-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-black">วิธีเล่น</h2>
          <button
            type="button"
            onClick={closeModal}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition hover:bg-slate-200"
            aria-label="ปิดหน้าต่างวิธีเล่น"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ul className="space-y-3 text-sm text-slate-700">
          <li className="flex items-start gap-3">
            <MousePointerClick className="mt-0.5 h-4 w-4 shrink-0 text-slate-900" />
            <span>คลิกซ้ายเพื่อเปิดช่อง ตัวเลขบอกจำนวนระเบิดรอบช่องนั้น 8 ทิศ</span>
          </li>
          <li className="flex items-start gap-3">
            <Flag className="mt-0.5 h-4 w-4 shrink-0 text-slate-900" />
            <span>คลิกขวา (หรือสลับโหมดธง) เพื่อปักธงตรงจุดที่คิดว่าเป็นระเบิด</span>
          </li>
          <li className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-slate-900" />
            <span>เปิดช่องปลอดภัยครบทั้งหมดโดยไม่โดนระเบิดถือว่าชนะ</span>
          </li>
        </ul>
      </section>
    </div>
  );
}
