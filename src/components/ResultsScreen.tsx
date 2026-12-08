import { useState } from 'react';
import { Award, BookOpen, Home, RotateCcw, Star, Trophy } from 'lucide-react';
import { ASSETS, KEY_SCIENCE_CONCEPTS, STAGES_META } from '../game/content';
import { calculateMasteryRank, summarizeRun } from '../game/engine';
import type { LessonConfig, SavedProgress, StageId, StageResult } from '../game/types';

interface ResultsScreenProps {
  config: LessonConfig;
  stageResults: Record<StageId, StageResult>;
  progress: SavedProgress;
  onPlayAgain: () => void;
  onReturnTitle: () => void;
}

export function ResultsScreen({
  config,
  stageResults,
  progress,
  onPlayAgain,
  onReturnTitle,
}: ResultsScreenProps) {
  const [trophyFailed, setTrophyFailed] = useState(false);
  const [showReview, setShowReview] = useState(false);

  const summary = summarizeRun(stageResults);
  const rank = calculateMasteryRank(summary.totalStars, 12);

  return (
    <main className="min-h-screen w-full bg-gradient-to-b from-sky-200 via-sky-50 to-emerald-50 py-6 px-4 sm:px-6 flex items-center justify-center">
      <div className="w-full max-w-5xl game-panel-3d rounded-[2rem] p-6 sm:p-8 space-y-6">
        {/* Top Hero Celebration Split */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* 3D Golden Earth Trophy */}
          <div className="md:col-span-5">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden border-2 border-amber-200 bg-gradient-to-b from-sky-100 to-amber-50 shadow-md">
              {!trophyFailed ? (
                <img
                  src={ASSETS.victoryTrophy}
                  alt="كأس حامي الكوكب الذهبي ثلاثي الأبعاد مع كوكب الأرض والنجوم"
                  referrerPolicy="no-referrer"
                  onError={() => setTrophyFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Trophy className="w-20 h-20 text-amber-500" aria-hidden="true" />
                </div>
              )}
            </div>
          </div>

          {/* Victory Rank & Metrics */}
          <div className="md:col-span-7 space-y-4">
            <div>
              <p className="text-xs sm:text-sm font-extrabold text-emerald-700">
                أكملت جميع محطات {config.lessonTitle}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-black text-slate-900 mt-1">
                {rank.title}
              </h1>
              <p className="text-sm sm:text-base font-medium text-slate-600 mt-1.5 leading-relaxed">
                {rank.message}
              </p>
            </div>

            {/* 3 Tabular Mastery Tiles */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-200 p-3.5 text-center">
                <p className="text-xs font-extrabold text-emerald-800">مجموع النقاط</p>
                <p className="font-display text-2xl sm:text-3xl font-black text-emerald-950 tabular-nums mt-0.5">
                  {summary.totalScore}
                </p>
              </div>
              <div className="rounded-2xl bg-amber-50 border-2 border-amber-200 p-3.5 text-center">
                <p className="text-xs font-extrabold text-amber-800">النجوم المكتسبة</p>
                <p className="font-display text-2xl sm:text-3xl font-black text-amber-950 tabular-nums mt-0.5">
                  {summary.totalStars} / 12
                </p>
              </div>
              <div className="rounded-2xl bg-sky-50 border-2 border-sky-200 p-3.5 text-center">
                <p className="text-xs font-extrabold text-sky-800">أفضل رقم قياسي</p>
                <p className="font-display text-2xl sm:text-3xl font-black text-sky-950 tabular-nums mt-0.5">
                  {progress.bestScore}
                </p>
              </div>
            </div>

            {/* Personalized School/Teacher Certificate Banner */}
            {(config.teacherName || config.schoolName) && (
              <div className="rounded-2xl bg-gradient-to-l from-amber-50 via-white to-sky-50 border-2 border-amber-200 p-4 flex items-center gap-3.5">
                {config.customLogoDataUrl ? (
                  <img
                    src={config.customLogoDataUrl}
                    alt="شعار المدرسة"
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-xl object-contain bg-white border border-amber-200 shrink-0"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                    <Award className="w-7 h-7" aria-hidden="true" />
                  </div>
                )}
                <div className="text-xs sm:text-sm font-bold text-slate-800 space-y-0.5">
                  <p className="font-display font-extrabold text-slate-900">
                    شهادة تميّز في درس: {config.lessonTitle} ({config.subject} · {config.grade})
                  </p>
                  <p className="text-slate-600">
                    {config.teacherName ? `المعلم: أ. ${config.teacherName}` : ''}
                    {config.teacherName && config.schoolName ? ' · ' : ''}
                    {config.schoolName ? `مدرسة ${config.schoolName}` : ''}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 4-Stage Star Breakdown */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {STAGES_META.map((stage) => {
            const res = stageResults[stage.id];
            return (
              <div
                key={stage.id}
                className="rounded-2xl bg-white border border-sky-200 p-3.5 space-y-2"
              >
                <p className="font-display text-sm font-extrabold text-slate-900">
                  {stage.id}. {stage.title}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5" aria-label={`${res.stars} نجوم من 3`}>
                    {[1, 2, 3].map((n) => (
                      <Star
                        key={n}
                        className={`w-4 h-4 ${
                          n <= res.stars
                            ? 'text-amber-500 fill-amber-400'
                            : 'text-slate-300'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-xs font-extrabold text-emerald-700 tabular-nums">
                    {res.score} نقطة
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Expandable Key Science Concepts Summary */}
        {showReview && (
          <div className="rounded-3xl bg-sky-50/80 border-2 border-sky-200 p-5 space-y-3">
            <h2 className="font-display text-lg font-extrabold text-slate-900">
              خلاصة المفاهيم العلمية في الدرس
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {KEY_SCIENCE_CONCEPTS.map((c) => (
                <div
                  key={c.title}
                  className="rounded-2xl bg-white border border-sky-200 p-3.5 space-y-1"
                >
                  <p className="font-display text-sm font-extrabold text-sky-900">{c.title}</p>
                  <p className="text-xs sm:text-sm font-medium text-slate-700 leading-relaxed">
                    {c.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <button
            type="button"
            data-start="true"
            onClick={onPlayAgain}
            className="game-btn-primary text-white font-display font-extrabold text-base sm:text-lg px-7 py-3.5 rounded-2xl flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
          >
            <RotateCcw className="w-5 h-5" aria-hidden="true" />
            <span>العب مجددًا</span>
          </button>

          <button
            type="button"
            onClick={() => setShowReview((v) => !v)}
            className="game-btn-sky text-white font-display font-extrabold text-base px-6 py-3.5 rounded-2xl flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
          >
            <BookOpen className="w-5 h-5" aria-hidden="true" />
            <span>{showReview ? 'إخفاء الملخص العلمي' : 'ملخص الدرس العلمي'}</span>
          </button>

          <button
            type="button"
            onClick={onReturnTitle}
            className="bg-white hover:bg-sky-50 text-slate-800 border-2 border-sky-200 font-display font-extrabold text-base px-6 py-3.5 rounded-2xl flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
          >
            <Home className="w-5 h-5 text-sky-700" aria-hidden="true" />
            <span>الشاشة الرئيسية</span>
          </button>
        </div>
      </div>
    </main>
  );
}
