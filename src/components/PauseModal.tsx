import { Home, Play, RotateCcw } from 'lucide-react';

interface PauseModalProps {
  stageTitle: string;
  onResume: () => void;
  onRestartStage: () => void;
  onReturnTitle: () => void;
}

export function PauseModal({
  stageTitle,
  onResume,
  onRestartStage,
  onReturnTitle,
}: PauseModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-modal-title"
      className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
    >
      <div className="game-panel-3d rounded-[2rem] w-full max-w-md p-6 sm:p-7 text-center space-y-5">
        <div>
          <p className="text-xs font-extrabold text-sky-700">تم إيقاف اللعبة مؤقتًا</p>
          <h2 id="pause-modal-title" className="font-display text-2xl font-black text-slate-900 mt-1">
            {stageTitle}
          </h2>
        </div>

        <div className="space-y-3">
          <button
            type="button"
            onClick={onResume}
            className="w-full game-btn-primary text-white font-display font-extrabold text-base py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
          >
            <Play className="w-5 h-5 fill-white" aria-hidden="true" />
            <span>متابعة اللعب</span>
          </button>

          <button
            type="button"
            onClick={onRestartStage}
            className="w-full game-btn-sky text-white font-display font-extrabold text-base py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
          >
            <RotateCcw className="w-5 h-5" aria-hidden="true" />
            <span>إعادة هذه المحطة</span>
          </button>

          <button
            type="button"
            onClick={onReturnTitle}
            className="w-full bg-white hover:bg-sky-50 text-slate-800 border-2 border-sky-200 font-display font-extrabold text-base py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
          >
            <Home className="w-5 h-5 text-sky-700" aria-hidden="true" />
            <span>العودة للشاشة الرئيسية</span>
          </button>
        </div>
      </div>
    </div>
  );
}
