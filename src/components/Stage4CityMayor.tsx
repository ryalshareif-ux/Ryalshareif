import { useState } from 'react';
import { CheckCircle2, Droplets, Leaf, Sun, XCircle } from 'lucide-react';
import { STAGE4_CITY_SCENARIOS } from '../game/content';
import {
  INITIAL_CITY_METRICS,
  applyCityDecision,
  calculateCityOverallHealth,
  calculateStageStars,
} from '../game/engine';
import { soundFx } from '../game/sound';
import type { CityDecisionOption, CityMetrics } from '../game/types';
import { ResourceIcon } from './ResourceIcon';

interface Stage4CityMayorProps {
  onScoreDelta: (delta: number) => void;
  onGuideMessage: (msg: string) => void;
  onStageComplete: (summary: { score: number; mistakes: number; stars: number }) => void;
}

export function Stage4CityMayor({
  onScoreDelta,
  onGuideMessage,
  onStageComplete,
}: Stage4CityMayorProps) {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [metrics, setMetrics] = useState<CityMetrics>(INITIAL_CITY_METRICS);
  const [stageScore, setStageScore] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [decisionMade, setDecisionMade] = useState<CityDecisionOption | null>(null);
  const [finished, setFinished] = useState(false);

  const currentScenario = STAGE4_CITY_SCENARIOS[scenarioIdx];
  const overallHealth = calculateCityOverallHealth(metrics);

  const handleChooseDecision = (option: CityDecisionOption) => {
    if (decisionMade) return;
    const nextMetrics = applyCityDecision(metrics, option.impact);
    setMetrics(nextMetrics);
    setDecisionMade(option);

    if (option.isOptimal) {
      soundFx.correct();
      setStageScore((prev) => prev + 35);
      onScoreDelta(35);
    } else {
      soundFx.wrong();
      setMistakes((prev) => prev + 1);
      setStageScore((prev) => prev + 10);
      onScoreDelta(10);
    }

    onGuideMessage(option.feedback);
  };

  const handleNextScenario = () => {
    soundFx.click();
    if (scenarioIdx + 1 >= STAGE4_CITY_SCENARIOS.length) {
      soundFx.victory();
      setFinished(true);
    } else {
      setScenarioIdx((prev) => prev + 1);
      setDecisionMade(null);
    }
  };

  const earnedStars = calculateStageStars(mistakes);

  const meterRows = [
    {
      label: 'نقاء البيئة',
      value: metrics.environment,
      icon: Leaf,
      barColor: 'from-emerald-500 to-green-400',
      textColor: 'text-emerald-800',
    },
    {
      label: 'حفظ الموارد',
      value: metrics.resources,
      icon: Droplets,
      barColor: 'from-sky-500 to-cyan-400',
      textColor: 'text-sky-800',
    },
    {
      label: 'الطاقة النظيفة',
      value: metrics.cleanEnergy,
      icon: Sun,
      barColor: 'from-amber-500 to-yellow-400',
      textColor: 'text-amber-800',
    },
  ];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="game-panel-3d rounded-3xl px-5 py-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold text-sky-700">
            المحطة ٤ من ٤ · محاكاة إدارة موارد المدينة الخضراء
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
            قرارات عُمدة المدينة الخضراء
          </h2>
        </div>

        <div className="text-sm font-extrabold text-emerald-800 tabular-nums">
          مؤشر استدامة المدينة: {overallHealth}%
        </div>
      </div>

      {!finished && currentScenario ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Live City Sustainability Dashboard (5 cols) */}
          <div className="lg:col-span-5 game-panel-3d rounded-3xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-extrabold text-slate-900">
                لوحة مؤشرات المدينة الحيّة
              </h3>
              <span className="text-xs font-bold text-slate-500 tabular-nums">
                القرار {scenarioIdx + 1} / {STAGE4_CITY_SCENARIOS.length}
              </span>
            </div>

            {/* Dynamic Mini Eco-City Visual Gauge */}
            <div className="rounded-2xl bg-gradient-to-b from-sky-100 via-sky-50 to-emerald-100 border-2 border-sky-200 p-4 text-center space-y-2">
              <svg viewBox="0 0 260 110" className="w-full h-24 mx-auto" aria-hidden="true">
                <circle
                  cx="220"
                  cy="26"
                  r="15"
                  fill={metrics.cleanEnergy >= 55 ? '#FBBF24' : '#94A3B8'}
                />
                <path
                  d="M0 95 Q65 68 130 84 T260 78 L260 110 L0 110 Z"
                  fill={metrics.environment >= 55 ? '#10B981' : '#64748B'}
                />
                {/* Wind Turbine */}
                <line x1="65" y1="82" x2="65" y2="38" stroke="#334155" strokeWidth="3" />
                <circle cx="65" cy="38" r="3" fill="#0284C7" />
                <path d="M65 38 L53 26 M65 38 L79 34 M65 38 L61 52" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
                {/* Eco Building */}
                <rect x="115" y="46" width="44" height="44" rx="4" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
                <rect x="122" y="54" width="10" height="10" rx="2" fill="#7DD3FC" />
                <rect x="140" y="54" width="10" height="10" rx="2" fill="#7DD3FC" />
                {/* Solar Roof */}
                <polygon points="112,46 162,46 154,36 120,36" fill="#0369A1" />
                {/* Trees */}
                <circle cx="195" cy="70" r="13" fill={metrics.environment >= 45 ? '#059669' : '#94A3B8'} />
                <rect x="192" y="80" width="6" height="12" fill="#78350F" />
              </svg>
              <p className="text-xs font-extrabold text-slate-700">
                الحالة العامة:{' '}
                {overallHealth >= 75
                  ? 'مدينة خضراء مزدهرة'
                  : overallHealth >= 50
                    ? 'مدينة في طريق الاستدامة'
                    : 'تحتاج إلى قرارات بيئية أقوى'}
              </p>
            </div>

            {/* 3 Clamped Live Meters */}
            <div className="space-y-3.5">
              {meterRows.map((m) => {
                const Icon = m.icon;
                return (
                  <div key={m.label} className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-extrabold">
                      <span className={`flex items-center gap-1.5 ${m.textColor}`}>
                        <Icon className="w-4 h-4" aria-hidden="true" />
                        {m.label}
                      </span>
                      <span className="text-slate-800 tabular-nums">{m.value}%</span>
                    </div>
                    <div className="h-3 rounded-full bg-slate-200 overflow-hidden border border-slate-300">
                      <div
                        className={`h-full bg-gradient-to-l ${m.barColor} transition-all duration-300`}
                        style={{ width: `${m.value}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Decision Card (7 cols) */}
          <div className="lg:col-span-7 game-panel-3d rounded-3xl p-5 sm:p-6 space-y-4">
            <div className="flex items-start gap-3.5">
              <div className="w-14 h-14 rounded-2xl bg-sky-50 border-2 border-sky-200 flex items-center justify-center shrink-0">
                <ResourceIcon icon={currentScenario.icon} className="w-10 h-10" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-sky-700">
                  {currentScenario.conceptTag}
                </p>
                <h3 className="font-display text-xl font-extrabold text-slate-900 mt-0.5">
                  {currentScenario.title}
                </h3>
                <p className="text-sm font-medium text-slate-700 mt-1 leading-relaxed">
                  {currentScenario.situation}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 pt-1">
              {currentScenario.options.map((opt) => {
                const isSelected = decisionMade?.id === opt.id;
                const stateStyle = !decisionMade
                  ? 'game-card-tile hover:bg-sky-50/70'
                  : isSelected && opt.isOptimal
                    ? 'bg-emerald-50 border-2 border-emerald-400'
                    : isSelected && !opt.isOptimal
                      ? 'bg-rose-50 border-2 border-rose-400'
                      : 'bg-slate-50 border-2 border-slate-200 opacity-65';
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={Boolean(decisionMade)}
                    onClick={() => handleChooseDecision(opt)}
                    className={`rounded-2xl p-4 text-right transition-all cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300 ${stateStyle}`}
                  >
                    <p className="font-display text-base sm:text-lg font-extrabold text-slate-900">
                      {opt.title}
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-slate-600 mt-1">
                      {opt.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {decisionMade && (
              <div className="space-y-3 pt-1">
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-2xl p-4 border-2 flex items-start gap-3 text-sm font-bold ${
                    decisionMade.isOptimal
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                      : 'bg-amber-50 border-amber-300 text-amber-950'
                  }`}
                >
                  {decisionMade.isOptimal ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <XCircle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <p className="leading-relaxed">{decisionMade.feedback}</p>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextScenario}
                    className="game-btn-primary text-white font-display font-extrabold text-base px-8 py-3 rounded-2xl whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
                  >
                    {scenarioIdx + 1 >= STAGE4_CITY_SCENARIOS.length
                      ? 'إنهاء المهمة وعرض النتائج'
                      : 'القرار التالي'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="game-panel-3d rounded-3xl p-6 sm:p-8 text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600">
            <Leaf className="w-10 h-10" aria-hidden="true" />
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            أتممت جميع قرارات المدينة الخضراء!
          </h3>
          <p className="text-slate-600 font-medium">
            وصل مؤشر استدامة مدينتك إلى{' '}
            <strong className="text-emerald-700 tabular-nums">{overallHealth}%</strong> وحققت{' '}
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
              عرض شهادة الإنجاز النهائية
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
