import { useState } from 'react';
import { Check, Pause, Star, Trophy, Volume2, VolumeX } from 'lucide-react';
import { ASSETS, STAGES_META } from '../game/content';
import type { LessonConfig, StageId, StageResult } from '../game/types';

interface GameHudProps {
  config: LessonConfig;
  currentStage: StageId;
  highestUnlockedStage: StageId;
  stageResults: Record<StageId, StageResult>;
  totalScore: number;
  totalStars: number;
  guideMessage: string;
  isMuted: boolean;
  onSelectStage: (stageId: StageId) => void;
  onToggleMute: () => void;
  onPause: () => void;
}

export function GameHud({
  config,
  currentStage,
  highestUnlockedStage,
  stageResults,
  totalScore,
  totalStars,
  guideMessage,
  isMuted,
  onSelectStage,
  onToggleMute,
  onPause,
}: GameHudProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <div className="w-full max-w-6xl mx-auto space-y-3">
      {/* Compact World-Matched Top HUD Bar */}
      <div className="game-panel-3d rounded-3xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Brand & Lesson Context */}
        <div className="flex items-center gap-2.5 min-w-0">
          {config.customLogoDataUrl && (
            <img
              src={config.customLogoDataUrl}
              alt="شعار المدرسة"
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-lg object-contain bg-white border border-sky-200 shrink-0"
            />
          )}
          <div className="min-w-0">
            <p className="font-display text-sm sm:text-base font-black text-slate-900 truncate">
              {config.gameTitle}
            </p>
            <p className="text-[11px] font-bold text-sky-800 truncate">
              {config.lessonTitle}
            </p>
          </div>
        </div>

        {/* 4-Station Progress Map */}
        <nav aria-label="خريطة مراحل اللعبة" className="flex items-center gap-1.5 sm:gap-2">
          {STAGES_META.map((stage) => {
            const done = stageResults[stage.id].completed;
            const active = currentStage === stage.id;
            const locked = stage.id > highestUnlockedStage;
            return (
              <button
                key={stage.id}
                type="button"
                disabled={locked}
                onClick={(e) => {
                  e.currentTarget.blur();
                  onSelectStage(stage.id);
                }}
                aria-current={active ? 'step' : undefined}
                aria-label={`المحطة ${stage.id}: ${stage.title}`}
                className={`px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 border transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 ${
                  active
                    ? 'bg-sky-600 text-white border-sky-700 shadow-sm'
                    : done
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
                      : 'bg-white text-slate-600 border-sky-200 hover:bg-sky-50'
                }`}
              >
                {done ? (
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <span className="tabular-nums">{stage.id}</span>
                )}
                <span className="hidden md:inline">{stage.shortTitle}</span>
              </button>
            );
          })}
        </nav>

        {/* Live Score, Stars & Utility Buttons */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="flex items-center gap-3 bg-sky-50 border border-sky-200 rounded-2xl px-3 py-1.5 text-xs sm:text-sm font-black text-slate-900 tabular-nums">
            <span className="flex items-center gap-1 text-emerald-700" aria-label={`النقاط ${totalScore}`}>
              <Trophy className="w-4 h-4 text-emerald-600" aria-hidden="true" />
              {totalScore}
            </span>
            <span className="text-sky-300" aria-hidden="true">
              |
            </span>
            <span className="flex items-center gap-1 text-amber-700" aria-label={`النجوم ${totalStars} من 12`}>
              <Star className="w-4 h-4 text-amber-500 fill-amber-400" aria-hidden="true" />
              {totalStars}/12
            </span>
          </div>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onToggleMute();
            }}
            aria-label={isMuted ? 'تشغيل المؤثرات الصوتية' : 'كتم المؤثرات الصوتية'}
            className="w-10 h-10 rounded-xl bg-white border-2 border-sky-200 text-slate-700 hover:bg-sky-50 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
          >
            {isMuted ? (
              <VolumeX className="w-5 h-5 text-slate-500" aria-hidden="true" />
            ) : (
              <Volume2 className="w-5 h-5 text-sky-600" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onPause();
            }}
            aria-label="إيقاف مؤقت وقائمة التحكم"
            className="w-10 h-10 rounded-xl bg-white border-2 border-sky-200 text-slate-700 hover:bg-sky-50 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
          >
            <Pause className="w-5 h-5 text-sky-700" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Companion Guide Strip (Rashid 3D Portrait + Live Pedagogical Hint) */}
      <div className="bg-white/90 border-2 border-sky-200 rounded-2xl px-4 py-2.5 flex items-center gap-3 shadow-sm">
        <div className="w-11 h-11 rounded-2xl overflow-hidden border-2 border-sky-300 bg-sky-100 shrink-0">
          {!portraitFailed ? (
            <img
              src={ASSETS.guidePortrait}
              alt="المستكشف راشد"
              referrerPolicy="no-referrer"
              onError={() => setPortraitFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center font-display font-black text-sky-700">
              ر
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-extrabold text-sky-700">المستكشف راشد يقول:</p>
          <p className="text-xs sm:text-sm font-bold text-slate-800 leading-snug">
            {guideMessage}
          </p>
        </div>
      </div>
    </div>
  );
}
