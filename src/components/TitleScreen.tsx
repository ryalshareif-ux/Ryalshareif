import { useState } from 'react';
import { Award, Play, SlidersHorizontal, Star } from 'lucide-react';
import { ASSETS, STAGES_META } from '../game/content';
import type { LessonConfig, SavedProgress } from '../game/types';

interface TitleScreenProps {
  config: LessonConfig;
  progress: SavedProgress;
  onStart: () => void;
  onOpenCustomizer: () => void;
}

export function TitleScreen({
  config,
  progress,
  onStart,
  onOpenCustomizer,
}: TitleScreenProps) {
  const [heroFailed, setHeroFailed] = useState(false);

  const hasTeacherOrSchool = Boolean(config.teacherName || config.schoolName);

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-sky-400 via-sky-200 to-emerald-100 flex flex-col justify-between">
      {/* Full-Bleed Illustrated 3D Key-Art Backdrop */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {!heroFailed ? (
          <img
            src={ASSETS.heroExplorer}
            alt="شخصية المستكشف راشد ثلاثية الأبعاد بجانب مجسم كوكب الأرض الأخضر والموارد الطبيعية"
            referrerPolicy="no-referrer"
            onError={() => setHeroFailed(true)}
            className="w-full h-full object-cover object-left md:object-center"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-sky-400 via-sky-200 to-emerald-200" />
        )}
        {/* Gentle contrast scrim on the right side (RTL reading start) for crisp Arabic legibility while keeping Rashid & Earth crystal clear on the left */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-l from-white/90 via-sky-50/75 to-transparent lg:via-sky-50/45 lg:to-transparent"
        />
      </div>

      {/* Top Safe-Margin Attribution & Best Record */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 pt-5 flex flex-wrap items-center justify-between gap-3">
        {hasTeacherOrSchool ? (
          <div className="flex items-center gap-3 bg-white/85 border border-sky-200 rounded-2xl px-4 py-2 shadow-sm">
            {config.customLogoDataUrl && (
              <img
                src={config.customLogoDataUrl}
                alt="شعار المدرسة"
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-lg object-contain bg-white border border-sky-100"
              />
            )}
            <div className="text-xs sm:text-sm font-bold text-slate-800 flex flex-wrap items-center gap-x-2 gap-y-0.5">
              {config.teacherName && <span>إعداد: أ. {config.teacherName}</span>}
              {config.teacherName && config.schoolName && (
                <span className="text-sky-400" aria-hidden="true">
                  ·
                </span>
              )}
              {config.schoolName && (
                <span className="text-sky-900">مدرسة {config.schoolName}</span>
              )}
            </div>
          </div>
        ) : (
          <div />
        )}

        <div className="flex items-center gap-3">
          {progress.bestScore > 0 && (
            <div className="bg-white/85 border border-amber-200 rounded-2xl px-3.5 py-2 flex items-center gap-2 text-xs sm:text-sm font-extrabold text-slate-800 tabular-nums shadow-sm">
              <Star className="w-4 h-4 text-amber-500 fill-amber-400" aria-hidden="true" />
              <span>أفضل نتيجة: {progress.bestScore} نقطة</span>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span>{progress.bestStars} / 12 نجمة</span>
            </div>
          )}

          <button
            type="button"
            onClick={onOpenCustomizer}
            className="bg-white/90 hover:bg-white text-slate-800 border-2 border-sky-200 rounded-2xl px-4 py-2 text-xs sm:text-sm font-extrabold flex items-center gap-2 shadow-sm transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
          >
            <SlidersHorizontal className="w-4 h-4 text-sky-600" aria-hidden="true" />
            <span>تخصيص الدرس</span>
          </button>
        </div>
      </div>

      {/* Main Hero Lockup anchored cleanly in the right-side negative sky space (RTL start) */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 py-5 lg:py-6 flex-1 flex items-center">
        <div className="w-full lg:w-[41%] xl:w-[38%] game-panel-3d rounded-[2rem] p-5 sm:p-7 space-y-4">
          {/* Clean Unboxed Curriculum Metadata */}
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-extrabold text-sky-800">
            <span>مادة {config.subject}</span>
            <span aria-hidden="true" className="text-sky-400">
              ·
            </span>
            <span>{config.grade}</span>
            <span aria-hidden="true" className="text-sky-400">
              ·
            </span>
            <span>٤ محطات تفاعلية</span>
          </div>

          {/* Custom Inline SVG Title Crest + Bold Arabic Lockup */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-3">
              <svg
                viewBox="0 0 64 64"
                className="w-13 h-13 shrink-0 animate-float-slow"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="crestEarth" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="100%" stopColor="#0284C7" />
                  </linearGradient>
                </defs>
                <circle cx="32" cy="34" r="24" fill="url(#crestEarth)" stroke="#0369A1" strokeWidth="3" />
                <path
                  d="M17 26c5-5 13-4 16 1 3 5-1 10 3 14 4 3 10 1 13-3"
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <path
                  d="M32 10c6-7 16-6 18 0-6 4-13 5-18 0Z"
                  fill="#10B981"
                  stroke="#047857"
                  strokeWidth="2"
                />
                <circle cx="23" cy="23" r="4" fill="#E0F2FE" opacity="0.7" />
              </svg>
              <h1
                className="font-display text-3xl sm:text-4xl xl:text-[2.75rem] font-black text-slate-900 leading-tight"
                style={{ textWrap: 'balance' }}
              >
                {config.gameTitle}
              </h1>
            </div>

            <p className="font-display text-lg sm:text-xl font-extrabold text-emerald-700">
              {config.lessonTitle}
            </p>
          </div>

          <p className="text-sm sm:text-[15px] font-medium text-slate-700 leading-relaxed">
            انطلق مع المستكشف <strong>راشد</strong> في مغامرة علمية لحماية كوكب الأرض! فرّز
            الموارد المتجددة وغير المتجددة، أصلح أخطاء الحيّ البيئي، رتّب دورة التدوير، وأدِر
            المدينة الخضراء.
          </p>

          {/* Primary Start CTA */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              data-start="true"
              onClick={onStart}
              className="game-btn-primary text-white font-display font-black text-lg sm:text-xl px-7 py-3.5 rounded-2xl flex items-center gap-3 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
            >
              <Play className="w-5 h-5 fill-white" aria-hidden="true" />
              <span>ابدأ المغامرة</span>
            </button>

            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <Award className="w-4 h-4 text-amber-500 shrink-0" aria-hidden="true" />
              <span>شهادة حامي الكوكب في النهاية</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Compact 4-Mission Trail & High-Contrast Flat Control Hint */}
      <div className="relative z-10 w-full bg-gradient-to-t from-white/92 via-white/55 to-transparent pt-6 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {STAGES_META.map((stage) => (
              <div
                key={stage.id}
                className="bg-white/92 border border-sky-200 rounded-2xl px-3.5 py-2.5 shadow-sm flex items-center gap-2.5"
              >
                <span className="w-8 h-8 rounded-xl bg-sky-600 text-white font-display font-black text-sm flex items-center justify-center shrink-0 tabular-nums">
                  {stage.id}
                </span>
                <div className="min-w-0">
                  <p className="font-display text-xs sm:text-sm font-extrabold text-slate-900">
                    {stage.title}
                  </p>
                  <p className="text-[11px] font-bold text-sky-800">
                    {stage.mechanicLabel}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-xs font-extrabold text-slate-900">
            اضغط Enter أو Space للبدء · Esc للإيقاف المؤقت أثناء اللعب
          </p>
        </div>
      </div>
    </main>
  );
}
