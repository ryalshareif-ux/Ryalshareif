import { useState } from 'react';
import { ArrowDown, ArrowUp, CheckCircle2, Recycle, XCircle } from 'lucide-react';
import {
  STAGE3_SEQUENCE_STEPS,
  STAGE3_THREE_R_SCENARIOS,
  THREE_R_LABELS,
} from '../game/content';
import {
  calculateStageStars,
  isSequenceOrderCorrect,
  moveSequenceItem,
} from '../game/engine';
import { soundFx } from '../game/sound';
import type { SequenceStep, ThreeRStrategy } from '../game/types';
import { ResourceIcon } from './ResourceIcon';

interface Stage3RecyclingProps {
  onScoreDelta: (delta: number) => void;
  onGuideMessage: (msg: string) => void;
  onStageComplete: (summary: { score: number; mistakes: number; stars: number }) => void;
}

export function Stage3Recycling({
  onScoreDelta,
  onGuideMessage,
  onStageComplete,
}: Stage3RecyclingProps) {
  const [phase, setPhase] = useState<'sequence' | 'threeR' | 'done'>('sequence');
  const [steps, setSteps] = useState<SequenceStep[]>(() => [...STAGE3_SEQUENCE_STEPS]);
  const [threeRIndex, setThreeRIndex] = useState(0);
  const [stageScore, setStageScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState<{
    type: 'correct' | 'wrong';
    text: string;
  } | null>(null);

  const handleMove = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= steps.length) return;
    soundFx.click();
    setSteps((prev) => moveSequenceItem(prev, index, target));
    setFeedback(null);
  };

  const handleVerifySequence = () => {
    if (isSequenceOrderCorrect(steps)) {
      soundFx.correct();
      setStageScore((prev) => prev + 45);
      onScoreDelta(45);
      const msg =
        'ترتيب علمي دقيق! تبدأ الدورة بالفرز من المصدر، ثم الجمع والنقل، ثم التنظيف والمعالجة، وأخيرًا التصنيع لمنتج جديد.';
      setFeedback({ type: 'correct', text: msg });
      onGuideMessage(msg);
      setPhase('threeR');
    } else {
      soundFx.wrong();
      setMistakes((prev) => prev + 1);
      const hint =
        'قريب جدًا! تذكّر: نبدأ دائمًا بـ «الفرز من المصدر» أولًا، ثم «الجمع والنقل»، ونختم بـ «التصنيع لمنتج جديد».';
      setFeedback({ type: 'wrong', text: hint });
      onGuideMessage(hint);
    }
  };

  const currentScenario = STAGE3_THREE_R_SCENARIOS[threeRIndex];

  const handleThreeRChoice = (choice: ThreeRStrategy) => {
    if (!currentScenario) return;
    if (choice === currentScenario.correctStrategy) {
      soundFx.correct();
      setStageScore((prev) => prev + 25);
      onScoreDelta(25);
      setFeedback({ type: 'correct', text: currentScenario.explanation });
      onGuideMessage(currentScenario.explanation);

      if (threeRIndex + 1 >= STAGE3_THREE_R_SCENARIOS.length) {
        soundFx.stageClear();
        setPhase('done');
      } else {
        setThreeRIndex((prev) => prev + 1);
      }
    } else {
      soundFx.wrong();
      setMistakes((prev) => prev + 1);
      const hint =
        'فكّر بالفرق: الترشيد يعني استهلاك كمية أقل، وإعادة الاستخدام استعمال الشيء نفسه مجددًا، وإعادة التدوير تصنيعه في مصنع!';
      setFeedback({ type: 'wrong', text: hint });
      onGuideMessage(hint);
    }
  };

  const earnedStars = calculateStageStars(mistakes);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="game-panel-3d rounded-3xl px-5 py-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold text-sky-700">
            المحطة ٣ من ٤ · ترتيب خطوات وتطبيق قواعد ٣R
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
            معمل إعادة التدوير والترشيد
          </h2>
        </div>

        <div className="flex items-center gap-2 text-xs font-extrabold">
          <span
            className={`px-3 py-1.5 rounded-xl ${
              phase === 'sequence'
                ? 'bg-sky-600 text-white'
                : 'bg-emerald-100 text-emerald-800'
            }`}
          >
            ١. ترتيب دورة التدوير
          </span>
          <span className="text-slate-400" aria-hidden="true">
            ←
          </span>
          <span
            className={`px-3 py-1.5 rounded-xl ${
              phase === 'threeR'
                ? 'bg-sky-600 text-white'
                : phase === 'done'
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-slate-100 text-slate-500'
            }`}
          >
            ٢. تحدي ٣R ({Math.min(threeRIndex + (phase === 'done' ? 1 : 0), STAGE3_THREE_R_SCENARIOS.length)}/
            {STAGE3_THREE_R_SCENARIOS.length})
          </span>
        </div>
      </div>

      {/* Phase 1: Reordering Recycling Cycle */}
      {phase === 'sequence' && (
        <div className="game-panel-3d rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-extrabold text-slate-900">
                رتّب خطوات دورة إعادة التدوير من الخطوة الأولى إلى الرابعة
              </h3>
              <p className="text-sm text-slate-600">
                استخدم أزرار التحريك للأعلى والأسفل ثم اضغط «تحقّق من الترتيب».
              </p>
            </div>
          </div>

          <ol className="space-y-3" aria-label="خطوات إعادة التدوير القابلة للترتيب">
            {steps.map((step, index) => (
              <li
                key={step.id}
                className="game-card-tile rounded-2xl p-3.5 sm:p-4 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-sky-600 text-white font-display font-black text-base flex items-center justify-center shrink-0 tabular-nums">
                    {index + 1}
                  </span>
                  <div className="w-11 h-11 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center shrink-0">
                    <ResourceIcon icon={step.icon} className="w-8 h-8" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-base font-extrabold text-slate-900">
                      {step.title}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600">{step.detail}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => handleMove(index, -1)}
                    aria-label={`تحريك ${step.title} للأعلى`}
                    className="w-10 h-10 rounded-xl bg-sky-100 text-sky-900 border border-sky-300 flex items-center justify-center hover:bg-sky-200 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
                  >
                    <ArrowUp className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={index === steps.length - 1}
                    onClick={() => handleMove(index, 1)}
                    aria-label={`تحريك ${step.title} للأسفل`}
                    className="w-10 h-10 rounded-xl bg-sky-100 text-sky-900 border border-sky-300 flex items-center justify-center hover:bg-sky-200 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
                  >
                    <ArrowDown className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </li>
            ))}
          </ol>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              type="button"
              onClick={handleVerifySequence}
              className="game-btn-primary text-white font-display font-extrabold text-base px-8 py-3 rounded-2xl whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
            >
              تحقّق من الترتيب
            </button>
          </div>

          {feedback && (
            <div
              role="status"
              aria-live="polite"
              className={`rounded-2xl p-4 border-2 flex items-start gap-3 text-sm font-bold ${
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
              <p>{feedback.text}</p>
            </div>
          )}
        </div>
      )}

      {/* Phase 2: 3R Strategy Lab */}
      {phase === 'threeR' && currentScenario && (
        <div className="game-panel-3d rounded-3xl p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg sm:text-xl font-extrabold text-slate-900">
              أيّ قاعدة من قواعد المحافظة الثلاثية يمثّل هذا الموقف؟
            </h3>
            <span className="text-xs font-extrabold text-sky-700 tabular-nums">
              موقف {threeRIndex + 1} من {STAGE3_THREE_R_SCENARIOS.length}
            </span>
          </div>

          <div className="rounded-2xl bg-gradient-to-l from-sky-50 to-emerald-50/70 border-2 border-sky-200 p-5 flex items-center gap-4">
            <div className="w-13 h-13 rounded-2xl bg-white border border-sky-200 flex items-center justify-center shrink-0 text-emerald-600">
              <Recycle className="w-7 h-7" aria-hidden="true" />
            </div>
            <p className="font-display text-lg sm:text-xl font-extrabold text-slate-900 leading-relaxed">
              «{currentScenario.prompt}»
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {(['reduce', 'reuse', 'recycle'] as ThreeRStrategy[]).map((key) => {
              const meta = THREE_R_LABELS[key];
              const colorStyles =
                key === 'reduce'
                  ? 'border-sky-300 bg-sky-50/70 hover:bg-sky-100/80 text-sky-950'
                  : key === 'reuse'
                    ? 'border-amber-300 bg-amber-50/70 hover:bg-amber-100/80 text-amber-950'
                    : 'border-emerald-300 bg-emerald-50/70 hover:bg-emerald-100/80 text-emerald-950';
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleThreeRChoice(key)}
                  className={`rounded-2xl p-4 border-2 text-right transition-transform hover:-translate-y-0.5 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 ${colorStyles}`}
                >
                  <p className="font-display text-lg font-extrabold">{meta.label}</p>
                  <p className="text-xs font-bold opacity-80 mt-1">{meta.subtitle}</p>
                </button>
              );
            })}
          </div>

          {feedback && (
            <div
              role="status"
              aria-live="polite"
              className={`rounded-2xl p-4 border-2 flex items-start gap-3 text-sm font-bold ${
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
              <p>{feedback.text}</p>
            </div>
          )}
        </div>
      )}

      {/* Stage 3 Complete */}
      {phase === 'done' && (
        <div className="game-panel-3d rounded-3xl p-6 sm:p-8 text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600">
            <Recycle className="w-10 h-10" aria-hidden="true" />
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            إنجاز رائع في معمل التدوير!
          </h3>
          <p className="text-slate-600 font-medium">
            أتقنت دورة إعادة التدوير وقواعد المحافظة الثلاثية، وحصلت على{' '}
            <strong className="text-emerald-700 tabular-nums">{stageScore} نقطة</strong> و{' '}
            <strong className="text-amber-600 tabular-nums">{earnedStars} نجوم</strong>.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                soundFx.click();
                onStageComplete({ score: stageScore, mistakes, stars: earnedStars });
              }}
              className="game-btn-primary text-white font-display font-extrabold text-lg px-8 py-3.5 rounded-2xl whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
            >
              الانتقال إلى المحطة الأخيرة
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
