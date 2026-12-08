import { useState } from 'react';
import { AlertTriangle, CheckCircle2, ShieldCheck, XCircle } from 'lucide-react';
import { ASSETS, STAGE2_HAZARDS } from '../game/content';
import { calculateStageStars } from '../game/engine';
import { soundFx } from '../game/sound';
import type { EcoHazard, HazardOption } from '../game/types';
import { ResourceIcon } from './ResourceIcon';

interface Stage2ExplorerProps {
  onScoreDelta: (delta: number) => void;
  onGuideMessage: (msg: string) => void;
  onStageComplete: (summary: { score: number; mistakes: number; stars: number }) => void;
}

export function Stage2Explorer({
  onScoreDelta,
  onGuideMessage,
  onStageComplete,
}: Stage2ExplorerProps) {
  const [fixedIds, setFixedIds] = useState<string[]>([]);
  const [activeHazardId, setActiveHazardId] = useState<string | null>(STAGE2_HAZARDS[0].id);
  const [stageScore, setStageScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'correct' | 'wrong';
    text: string;
  } | null>(null);

  const activeHazard: EcoHazard | undefined = STAGE2_HAZARDS.find(
    (h) => h.id === activeHazardId
  );

  const healthPercent = Math.round((fixedIds.length / STAGE2_HAZARDS.length) * 100);
  const isAllFixed = fixedIds.length === STAGE2_HAZARDS.length;

  const handleSelectOption = (hazard: EcoHazard, option: HazardOption) => {
    if (fixedIds.includes(hazard.id)) return;

    if (option.isCorrect) {
      soundFx.correct();
      const nextFixed = [...fixedIds, hazard.id];
      setFixedIds(nextFixed);
      setStageScore((prev) => prev + 25);
      onScoreDelta(25);
      setFeedback({ type: 'correct', text: option.feedback });
      onGuideMessage(option.feedback);

      const nextOpen = STAGE2_HAZARDS.find((h) => !nextFixed.includes(h.id));
      if (nextOpen) {
        setActiveHazardId(nextOpen.id);
      } else {
        soundFx.stageClear();
      }
    } else {
      soundFx.wrong();
      setMistakes((prev) => prev + 1);
      setFeedback({ type: 'wrong', text: option.feedback });
      onGuideMessage(option.feedback);
    }
  };

  const earnedStars = calculateStageStars(mistakes);

  return (
    <div className="space-y-4">
      {/* Header & Neighborhood Health Progress */}
      <div className="game-panel-3d rounded-3xl px-5 py-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold text-sky-700">
            المحطة ٢ من ٤ · استكشاف وإصلاح الأخطاء البيئية
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
            مستكشف الحيّ البيئي
          </h2>
        </div>

        <div className="flex items-center gap-3 min-w-[220px]">
          <div className="flex-1">
            <div className="flex items-center justify-between text-xs font-extrabold text-slate-700 mb-1 tabular-nums">
              <span>سلامة الحيّ</span>
              <span>
                {fixedIds.length} / {STAGE2_HAZARDS.length} ({healthPercent}%)
              </span>
            </div>
            <div className="h-3 rounded-full bg-slate-200 overflow-hidden border border-slate-300">
              <div
                className="h-full bg-gradient-to-l from-emerald-500 to-teal-400 transition-all duration-300"
                style={{ width: `${healthPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Interactive Diorama + Repair Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Interactive 3D Neighborhood Scene (7 cols) */}
        <div className="lg:col-span-7 game-panel-3d rounded-3xl p-3 flex flex-col justify-between">
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-gradient-to-b from-sky-200 to-emerald-100 border-2 border-sky-200">
            {!imgFailed ? (
              <img
                src={ASSETS.ecoNeighborhood}
                alt="مجسم تفاعلي ثلاثي الأبعاد للحي البيئي يحتوي على مدرسة ونهر وحديقة ومنطقة تدوير"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover transition-all duration-500"
                style={{
                  filter: `saturate(${0.75 + (fixedIds.length / STAGE2_HAZARDS.length) * 0.35}) brightness(${
                    0.94 + (fixedIds.length / STAGE2_HAZARDS.length) * 0.08
                  })`,
                }}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-sky-900 font-display font-bold">
                خريطة الحيّ البيئي التفاعلية
              </div>
            )}

            {/* Interactive Hazard Pins */}
            {STAGE2_HAZARDS.map((hazard, index) => {
              const isFixed = fixedIds.includes(hazard.id);
              const isActive = activeHazardId === hazard.id;
              return (
                <button
                  key={hazard.id}
                  type="button"
                  onClick={() => {
                    soundFx.click();
                    setActiveHazardId(hazard.id);
                    setFeedback(null);
                  }}
                  aria-label={`${hazard.title} - ${isFixed ? 'تم إصلاحه' : 'يحتاج إلى إصلاح'}`}
                  style={{ left: `${hazard.xPercent}%`, top: `${hazard.yPercent}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center border-3 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white ${
                    isFixed
                      ? 'bg-emerald-500 border-white text-white shadow-lg scale-95'
                      : isActive
                        ? 'bg-rose-500 border-amber-200 text-white shadow-xl scale-115 ring-4 ring-rose-500/35'
                        : 'bg-amber-500 border-white text-white shadow-lg hover:scale-110'
                  }`}
                >
                  {isFixed ? (
                    <ShieldCheck className="w-6 h-6" aria-hidden="true" />
                  ) : (
                    <span className="font-display font-black text-base tabular-nums">
                      {index + 1}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-bold text-slate-600 text-center pt-2.5">
            انقر على الأرقام المضيئة في الحيّ لاكتشاف الخطأ البيئي واختيار الحل المستدام
          </p>
        </div>

        {/* Right Inspection & Fix Panel (5 cols) */}
        <div className="lg:col-span-5 game-panel-3d rounded-3xl p-5 flex flex-col justify-between gap-4">
          {!isAllFixed && activeHazard ? (
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div
                  className={`w-13 h-13 rounded-2xl flex items-center justify-center shrink-0 border-2 ${
                    fixedIds.includes(activeHazard.id)
                      ? 'bg-emerald-50 border-emerald-300'
                      : 'bg-amber-50 border-amber-300'
                  }`}
                >
                  <ResourceIcon icon={activeHazard.icon} className="w-9 h-9" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-amber-700 flex items-center gap-1">
                    {fixedIds.includes(activeHazard.id) ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                        <span className="text-emerald-700">مشكلة مُصلَحة</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="w-4 h-4 text-amber-600" aria-hidden="true" />
                        <span>خطأ بيئي مكتشف</span>
                      </>
                    )}
                  </p>
                  <h3 className="font-display text-lg font-extrabold text-slate-900 mt-0.5">
                    {activeHazard.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm font-medium text-slate-700 leading-relaxed bg-sky-50/80 border border-sky-200 rounded-2xl p-3.5">
                {fixedIds.includes(activeHazard.id)
                  ? activeHazard.fixedSummary
                  : activeHazard.problem}
              </p>

              {!fixedIds.includes(activeHazard.id) && (
                <div className="space-y-2.5">
                  <p className="text-xs font-extrabold text-slate-600">
                    اختر التصرف العلمي الصحيح لإصلاح المشكلة:
                  </p>
                  {activeHazard.options.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleSelectOption(activeHazard, option)}
                      className="w-full game-card-tile rounded-2xl p-3.5 text-right font-bold text-sm text-slate-800 hover:bg-sky-50 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}

              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-2xl p-3.5 border-2 flex items-start gap-2.5 text-sm font-bold ${
                    feedback.type === 'correct'
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                      : 'bg-rose-50 border-rose-300 text-rose-950'
                  }`}
                >
                  {feedback.type === 'correct' ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <p className="leading-relaxed">{feedback.text}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="my-auto text-center space-y-4 py-4">
              <div className="mx-auto w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <ShieldCheck className="w-10 h-10" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-extrabold text-slate-900">
                رائع! أصلحت جميع الأخطاء البيئية
              </h3>
              <p className="text-sm font-medium text-slate-600 leading-relaxed">
                عاد الحيّ نظيفًا ومشرقًا بفضل قراراتك المسؤولة! حققت{' '}
                <strong className="text-emerald-700 tabular-nums">{stageScore} نقطة</strong> و{' '}
                <strong className="text-amber-600 tabular-nums">{earnedStars} نجوم</strong>.
              </p>
              <button
                type="button"
                onClick={() => {
                  soundFx.click();
                  onStageComplete({ score: stageScore, mistakes, stars: earnedStars });
                }}
                className="game-btn-primary text-white font-display font-extrabold text-base px-7 py-3.5 rounded-2xl whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
              >
                الانتقال إلى المحطة الثالثة
              </button>
            </div>
          )}

          {/* Quick Jump List of All 5 Locations */}
          {!isAllFixed && (
            <div className="pt-3 border-t border-sky-100 flex flex-wrap gap-2">
              {STAGE2_HAZARDS.map((h, idx) => {
                const done = fixedIds.includes(h.id);
                const selected = activeHazardId === h.id;
                return (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => {
                      soundFx.click();
                      setActiveHazardId(h.id);
                      setFeedback(null);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      done
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                        : selected
                          ? 'bg-sky-600 border-sky-700 text-white'
                          : 'bg-white border-sky-200 text-slate-700 hover:bg-sky-50'
                    }`}
                  >
                    {idx + 1}. {done ? 'تم الإصلاح' : h.title}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
