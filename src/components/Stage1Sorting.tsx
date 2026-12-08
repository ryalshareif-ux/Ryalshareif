import { useState, type DragEvent } from 'react';
import { CheckCircle2, Flame, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { STAGE1_RESOURCES } from '../game/content';
import { calculateStageStars, evaluateResourceSort } from '../game/engine';
import { soundFx } from '../game/sound';
import type { ResourceCategory, ResourceItem } from '../game/types';
import { ResourceIcon } from './ResourceIcon';

interface Stage1SortingProps {
  onScoreDelta: (delta: number) => void;
  onGuideMessage: (msg: string) => void;
  onStageComplete: (summary: { score: number; mistakes: number; stars: number }) => void;
}

export function Stage1Sorting({
  onScoreDelta,
  onGuideMessage,
  onStageComplete,
}: Stage1SortingProps) {
  const [sortedIds, setSortedIds] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(STAGE1_RESOURCES[0].id);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverBin, setDragOverBin] = useState<ResourceCategory | null>(null);
  const [streak, setStreak] = useState(0);
  const [stageScore, setStageScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState<{
    type: 'correct' | 'wrong';
    title: string;
    detail: string;
  } | null>(null);

  const remainingItems = STAGE1_RESOURCES.filter((item) => !sortedIds.includes(item.id));
  const renewableSorted = STAGE1_RESOURCES.filter(
    (item) => sortedIds.includes(item.id) && item.category === 'renewable'
  );
  const nonRenewableSorted = STAGE1_RESOURCES.filter(
    (item) => sortedIds.includes(item.id) && item.category === 'nonrenewable'
  );

  const activeItem: ResourceItem | undefined =
    remainingItems.find((item) => item.id === selectedId) ?? remainingItems[0];

  const handleSortAttempt = (itemId: string, bin: ResourceCategory) => {
    const item = STAGE1_RESOURCES.find((r) => r.id === itemId);
    if (!item || sortedIds.includes(itemId)) return;

    const evaluation = evaluateResourceSort(item.category, bin, streak);

    if (evaluation.isCorrect) {
      soundFx.correct();
      const nextSorted = [...sortedIds, item.id];
      const nextScore = stageScore + evaluation.pointsDelta;
      setSortedIds(nextSorted);
      setStreak(evaluation.nextStreak);
      setStageScore(nextScore);
      onScoreDelta(evaluation.pointsDelta);

      const nextRemaining = STAGE1_RESOURCES.filter((r) => !nextSorted.includes(r.id));
      setSelectedId(nextRemaining[0]?.id ?? null);

      setFeedback({
        type: 'correct',
        title: `إجابة صحيحة! +${evaluation.pointsDelta} نقطة`,
        detail: item.fact,
      });
      onGuideMessage(item.fact);

      if (nextSorted.length === STAGE1_RESOURCES.length) {
        soundFx.stageClear();
      }
    } else {
      soundFx.wrong();
      setMistakes((prev) => prev + 1);
      setStreak(0);
      const hint =
        item.category === 'renewable'
          ? `فكّر مجددًا: «${item.name}» يتجدد باستمرار في الطبيعة، جرّب بوابة الموارد المتجددة!`
          : `فكّر مجددًا: «${item.name}» محدود ويحتاج ملايين السنين ليتكون، جرّب بوابة الموارد غير المتجددة!`;
      setFeedback({
        type: 'wrong',
        title: 'حاول مرة أخرى يا بطل!',
        detail: hint,
      });
      onGuideMessage(hint);
    }
  };

  const handleDragStart = (e: DragEvent<HTMLButtonElement>, id: string) => {
    setDraggedId(id);
    setSelectedId(id);
    e.dataTransfer.setData('text/plain', id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDrop = (e: DragEvent<HTMLButtonElement>, bin: ResourceCategory) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain') || draggedId;
    setDragOverBin(null);
    setDraggedId(null);
    if (id) {
      handleSortAttempt(id, bin);
    }
  };

  const isCompleted = remainingItems.length === 0;
  const earnedStars = calculateStageStars(mistakes);

  return (
    <div className="space-y-4">
      {/* Top Stage Header & Live Progress */}
      <div className="game-panel-3d rounded-3xl px-5 py-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold text-sky-700">
            المحطة ١ من ٤ · فرز وسحب وإفلات
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
            بوابة التصنيف الذكي لموارد الأرض
          </h2>
        </div>

        <div className="flex items-center gap-5 text-sm font-bold text-slate-700">
          <div className="flex items-center gap-1.5 tabular-nums">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
            <span>
              المُنجَز: {sortedIds.length} / {STAGE1_RESOURCES.length}
            </span>
          </div>
          {streak >= 2 && (
            <div className="flex items-center gap-1 text-amber-600 tabular-nums">
              <Flame className="w-4 h-4" aria-hidden="true" />
              <span>سلسلة ×{streak}</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Play Arena */}
      {!isCompleted ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Active Resource Card Deck (5 cols) */}
          <div className="lg:col-span-5 game-panel-3d rounded-3xl p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-extrabold text-slate-800">
                المورد النشط للفرز
              </h3>
              <span className="text-xs font-bold text-slate-500 tabular-nums">
                المتبقي: {remainingItems.length}
              </span>
            </div>

            {activeItem && (
              <div className="rounded-2xl bg-gradient-to-b from-sky-50 to-white border-2 border-sky-300 p-4 text-center space-y-2 shadow-sm">
                <div className="mx-auto w-16 h-16 rounded-2xl bg-white border border-sky-200 flex items-center justify-center shadow-sm">
                  <ResourceIcon icon={activeItem.icon} className="w-12 h-12" />
                </div>
                <p className="font-display text-xl font-extrabold text-slate-900">
                  {activeItem.name}
                </p>
                <p className="text-sm font-medium text-slate-600">{activeItem.subtitle}</p>
                <p className="text-xs font-bold text-sky-700 pt-1">
                  اسحب البطاقة أو انقر على البوابة المناسبة
                </p>
              </div>
            )}

            {/* Mobile Quick Gates right below active card so touch players never scroll past the queue */}
            <div className="grid grid-cols-2 gap-2.5 lg:hidden">
              <button
                type="button"
                onClick={() => activeItem && handleSortAttempt(activeItem.id, 'renewable')}
                className="rounded-2xl p-3 bg-emerald-50 border-2 border-emerald-400 text-emerald-950 font-display font-extrabold text-sm text-center cursor-pointer active:scale-95"
              >
                مورد متجدد
              </button>
              <button
                type="button"
                onClick={() => activeItem && handleSortAttempt(activeItem.id, 'nonrenewable')}
                className="rounded-2xl p-3 bg-amber-50 border-2 border-amber-400 text-amber-950 font-display font-extrabold text-sm text-center cursor-pointer active:scale-95"
              >
                مورد غير متجدد
              </button>
            </div>

            {/* Remaining Resource Chips / Cards */}
            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
              role="list"
              aria-label="قائمة الموارد المتبقية"
            >
              {remainingItems.map((item) => {
                const isSelected = activeItem?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    draggable
                    onDragStart={(e) => handleDragStart(e, item.id)}
                    onDragEnd={() => {
                      setDraggedId(null);
                      setDragOverBin(null);
                    }}
                    onClick={() => {
                      soundFx.click();
                      setSelectedId(item.id);
                    }}
                    aria-pressed={isSelected}
                    className={`game-card-tile rounded-2xl p-3 flex items-center gap-2.5 text-right cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 ${
                      isSelected ? 'ring-3 ring-sky-500 border-sky-500 bg-sky-50/70' : ''
                    }`}
                  >
                    <ResourceIcon icon={item.icon} className="w-9 h-9 shrink-0" />
                    <div className="min-w-0">
                      <div className="font-display text-sm font-extrabold text-slate-900">
                        {item.name}
                      </div>
                      <div className="text-xs text-slate-500">{item.subtitle}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Two Interactive Sorting Gates (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Gate 1: Renewable */}
              <button
                type="button"
                data-testid="gate-renewable"
                onClick={() => activeItem && handleSortAttempt(activeItem.id, 'renewable')}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOverBin('renewable');
                }}
                onDragLeave={() => setDragOverBin(null)}
                onDrop={(e) => handleDrop(e, 'renewable')}
                className={`group rounded-3xl p-5 text-right border-2 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300 ${
                  dragOverBin === 'renewable'
                    ? 'bg-emerald-100 border-emerald-500 scale-[1.02] shadow-lg'
                    : 'bg-gradient-to-b from-emerald-50 to-white border-emerald-300 shadow-[0_6px_0_0_#6ee7b7] hover:-translate-y-0.5'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-sm">
                    <RotateCcw className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-extrabold text-emerald-800 tabular-nums">
                    {renewableSorted.length} / 4
                  </span>
                </div>
                <h3 className="font-display text-xl font-extrabold text-emerald-950">
                  موارد متجددة
                </h3>
                <p className="text-sm text-emerald-900/80 mt-1">
                  تتجدد باستمرار في الطبيعة ولا تنفد بسرعة.
                </p>

                <div className="mt-4 pt-3 border-t border-emerald-200/80 min-h-[84px]">
                  {renewableSorted.length === 0 ? (
                    <p className="text-xs font-bold text-emerald-700/80">
                      انقر هنا أو أفلت المورد المتجدد هنا
                    </p>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {renewableSorted.map((item) => (
                        <span
                          key={item.id}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-900 bg-emerald-100/90 px-2.5 py-1 rounded-xl"
                        >
                          <ResourceIcon icon={item.icon} className="w-4 h-4" />
                          {item.name}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </button>

              {/* Gate 2: Non-Renewable */}
              <button
                type="button"
                data-testid="gate-nonrenewable"
                onClick={() => activeItem && handleSortAttempt(activeItem.id, 'nonrenewable')}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOverBin('nonrenewable');
                }}
                onDragLeave={() => setDragOverBin(null)}
                onDrop={(e) => handleDrop(e, 'nonrenewable')}
                className={`group rounded-3xl p-5 text-right border-2 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 ${
                  dragOverBin === 'nonrenewable'
                    ? 'bg-amber-100 border-amber-500 scale-[1.02] shadow-lg'
                    : 'bg-gradient-to-b from-amber-50 to-white border-amber-300 shadow-[0_6px_0_0_#fcd34d] hover:-translate-y-0.5'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-sm">
                    <Sparkles className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-extrabold text-amber-900 tabular-nums">
                    {nonRenewableSorted.length} / 4
                  </span>
                </div>
                <h3 className="font-display text-xl font-extrabold text-amber-950">
                  موارد غير متجددة
                </h3>
                <p className="text-sm text-amber-900/80 mt-1">
                  محدودة الكمية وتحتاج ملايين السنين لتتكون.
                </p>

                <div className="mt-4 pt-3 border-t border-amber-200/80 min-h-[84px]">
                  {nonRenewableSorted.length === 0 ? (
                    <p className="text-xs font-bold text-amber-800/80">
                      انقر هنا أو أفلت المورد غير المتجدد هنا
                    </p>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {nonRenewableSorted.map((item) => (
                        <span
                          key={item.id}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-950 bg-amber-100/90 px-2.5 py-1 rounded-xl"
                        >
                          <ResourceIcon icon={item.icon} className="w-4 h-4" />
                          {item.name}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </button>
            </div>

            {/* Instant Scientific Feedback Banner OR Quick Science Reference */}
            {feedback ? (
              <div
                role="status"
                aria-live="polite"
                className={`rounded-2xl p-4 border-2 flex items-start gap-3 ${
                  feedback.type === 'correct'
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                    : 'bg-rose-50 border-rose-300 text-rose-950'
                }`}
              >
                {feedback.type === 'correct' ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <XCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <div>
                  <p className="font-display text-base font-extrabold">{feedback.title}</p>
                  <p className="text-sm font-medium mt-0.5 leading-relaxed">{feedback.detail}</p>
                </div>
              </div>
            ) : (
              <div className="game-panel-3d rounded-3xl p-5 space-y-2">
                <p className="font-display text-sm font-extrabold text-sky-900">
                  تذكير علمي سريع قبل الفرز
                </p>
                <p className="text-sm font-medium text-slate-700 leading-relaxed">
                  <strong>الموارد المتجددة</strong> يعوّضها الكوكب باستمرار كضوء الشمس والرياح والماء والأشجار، أما{' '}
                  <strong>الموارد غير المتجددة</strong> فمخزونها محدود كالوقود الأحفوري والمعادن، وإذا استُنزفت تحتاج إلى ملايين السنين لتتكون مجددًا.
                </p>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Stage 1 Clear Celebration Panel */
        <div className="game-panel-3d rounded-3xl p-6 sm:p-8 text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="w-10 h-10" aria-hidden="true" />
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            أحسنت! أتممت بوابة التصنيف الذكي
          </h3>
          <p className="text-slate-600 font-medium">
            ميّزت بنجاح بين جميع الموارد المتجددة وغير المتجددة، وحصدت{' '}
            <strong className="text-emerald-700 tabular-nums">{stageScore} نقطة</strong> و{' '}
            <strong className="text-amber-600 tabular-nums">{earnedStars} نجوم</strong>!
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
              الانتقال إلى المحطة الثانية
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
