import { useCallback, useEffect, useState } from 'react';
import { CustomizerModal } from './components/CustomizerModal';
import { GameHud } from './components/GameHud';
import { PauseModal } from './components/PauseModal';
import { ResultsScreen } from './components/ResultsScreen';
import { Stage1Sorting } from './components/Stage1Sorting';
import { Stage2Explorer } from './components/Stage2Explorer';
import { Stage3Recycling } from './components/Stage3Recycling';
import { Stage4CityMayor } from './components/Stage4CityMayor';
import { TitleScreen } from './components/TitleScreen';
import { STAGES_META } from './game/content';
import {
  createInitialStageResults,
  loadLessonConfig,
  loadSavedProgress,
  saveLessonConfig,
  saveRunProgress,
  summarizeRun,
} from './game/engine';
import { soundFx } from './game/sound';
import type {
  GameScreenState,
  LessonConfig,
  SavedProgress,
  StageId,
  StageResult,
} from './game/types';

function shouldAutostart(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

export default function App() {
  const [screen, setScreen] = useState<GameScreenState>(() =>
    shouldAutostart() ? 'playing' : 'title'
  );
  const [config, setConfig] = useState<LessonConfig>(() =>
    loadLessonConfig(typeof window !== 'undefined' ? window.localStorage : undefined)
  );
  const [progress, setProgress] = useState<SavedProgress>(() =>
    loadSavedProgress(typeof window !== 'undefined' ? window.localStorage : undefined)
  );
  const [currentStage, setCurrentStage] = useState<StageId>(1);
  const [highestUnlockedStage, setHighestUnlockedStage] = useState<StageId>(1);
  const [stageResults, setStageResults] = useState<Record<StageId, StageResult>>(() =>
    createInitialStageResults()
  );
  const [liveScore, setLiveScore] = useState(0);
  const [stageAttemptKey, setStageAttemptKey] = useState(0);
  const [guideMessage, setGuideMessage] = useState<string>(STAGES_META[0].guideIntro);
  const [isMuted, setIsMuted] = useState(false);
  const [customizerOpen, setCustomizerOpen] = useState(false);

  // Sync game state machine to document.body.dataset.state
  useEffect(() => {
    document.body.dataset.state = screen;
  }, [screen]);

  const startNewRun = useCallback(() => {
    soundFx.click();
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    setStageResults(createInitialStageResults());
    setCurrentStage(1);
    setHighestUnlockedStage(1);
    setLiveScore(0);
    setStageAttemptKey((k) => k + 1);
    setGuideMessage(STAGES_META[0].guideIntro);
    setCustomizerOpen(false);
    setScreen('playing');
  }, []);

  // Keyboard shortcuts: Enter/Space on title screen, Escape to toggle pause
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (customizerOpen) {
        if (e.key === 'Escape') {
          setCustomizerOpen(false);
        }
        return;
      }

      if (screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'BUTTON' || tag === 'INPUT' || tag === 'TEXTAREA') return;
        e.preventDefault();
        startNewRun();
        return;
      }

      if (e.key === 'Escape') {
        if (screen === 'playing') {
          setScreen('paused');
        } else if (screen === 'paused') {
          setScreen('playing');
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [screen, customizerOpen, startNewRun]);

  const handleToggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    soundFx.setMuted(next);
    if (!next) {
      soundFx.click();
    }
  };

  const handleSelectStage = (stageId: StageId) => {
    if (stageId > highestUnlockedStage) return;
    soundFx.click();
    setCurrentStage(stageId);
    setGuideMessage(STAGES_META[stageId - 1].guideIntro);
  };

  const handleScoreDelta = (delta: number) => {
    setLiveScore((prev) => Math.max(0, prev + delta));
  };

  const handleStageComplete = (
    stageId: StageId,
    summary: { score: number; mistakes: number; stars: number }
  ) => {
    const updatedResults: Record<StageId, StageResult> = {
      ...stageResults,
      [stageId]: {
        stageId,
        completed: true,
        score: summary.score,
        mistakes: summary.mistakes,
        stars: summary.stars,
      },
    };
    setStageResults(updatedResults);

    if (stageId < 4) {
      const nextStage = (stageId + 1) as StageId;
      setHighestUnlockedStage((prev) => (nextStage > prev ? nextStage : prev));
      setCurrentStage(nextStage);
      setGuideMessage(STAGES_META[nextStage - 1].guideIntro);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const runSummary = summarizeRun(updatedResults);
      const nextProgress = saveRunProgress(
        progress,
        runSummary.totalScore,
        runSummary.totalStars,
        typeof window !== 'undefined' ? window.localStorage : undefined
      );
      setProgress(nextProgress);
      setScreen('gameover');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRestartStage = () => {
    soundFx.click();
    setStageAttemptKey((k) => k + 1);
    setGuideMessage(STAGES_META[currentStage - 1].guideIntro);
    setScreen('playing');
  };

  const handleSaveConfig = (nextConfig: LessonConfig) => {
    const saved = saveLessonConfig(
      nextConfig,
      typeof window !== 'undefined' ? window.localStorage : undefined
    );
    setConfig(saved);
  };

  const totalStarsEarned = Object.values(stageResults).reduce((sum, r) => sum + r.stars, 0);
  const activeStageMeta = STAGES_META[currentStage - 1];

  return (
    <div className="min-h-screen w-full" dir="rtl">
      {screen === 'title' && (
        <TitleScreen
          config={config}
          progress={progress}
          onStart={startNewRun}
          onOpenCustomizer={() => {
            soundFx.click();
            setCustomizerOpen(true);
          }}
        />
      )}

      {(screen === 'playing' || screen === 'paused') && (
        <div className="min-h-screen w-full bg-gradient-to-b from-sky-200 via-sky-50 to-emerald-50 px-3 sm:px-6 py-4 space-y-4">
          <GameHud
            config={config}
            currentStage={currentStage}
            highestUnlockedStage={highestUnlockedStage}
            stageResults={stageResults}
            totalScore={liveScore}
            totalStars={totalStarsEarned}
            guideMessage={guideMessage}
            isMuted={isMuted}
            onSelectStage={handleSelectStage}
            onToggleMute={handleToggleMute}
            onPause={() => setScreen('paused')}
          />

          <main className="w-full max-w-6xl mx-auto pb-6">
            {currentStage === 1 && (
              <Stage1Sorting
                key={`stage1-${stageAttemptKey}`}
                onScoreDelta={handleScoreDelta}
                onGuideMessage={setGuideMessage}
                onStageComplete={(res) => handleStageComplete(1, res)}
              />
            )}

            {currentStage === 2 && (
              <Stage2Explorer
                key={`stage2-${stageAttemptKey}`}
                onScoreDelta={handleScoreDelta}
                onGuideMessage={setGuideMessage}
                onStageComplete={(res) => handleStageComplete(2, res)}
              />
            )}

            {currentStage === 3 && (
              <Stage3Recycling
                key={`stage3-${stageAttemptKey}`}
                onScoreDelta={handleScoreDelta}
                onGuideMessage={setGuideMessage}
                onStageComplete={(res) => handleStageComplete(3, res)}
              />
            )}

            {currentStage === 4 && (
              <Stage4CityMayor
                key={`stage4-${stageAttemptKey}`}
                onScoreDelta={handleScoreDelta}
                onGuideMessage={setGuideMessage}
                onStageComplete={(res) => handleStageComplete(4, res)}
              />
            )}
          </main>

          {screen === 'paused' && (
            <PauseModal
              stageTitle={activeStageMeta.title}
              onResume={() => {
                soundFx.click();
                setScreen('playing');
              }}
              onRestartStage={handleRestartStage}
              onReturnTitle={() => {
                soundFx.click();
                setScreen('title');
              }}
            />
          )}
        </div>
      )}

      {screen === 'gameover' && (
        <ResultsScreen
          config={config}
          stageResults={stageResults}
          progress={progress}
          onPlayAgain={startNewRun}
          onReturnTitle={() => {
            soundFx.click();
            setScreen('title');
          }}
        />
      )}

      {customizerOpen && (
        <CustomizerModal
          config={config}
          onSave={handleSaveConfig}
          onClose={() => setCustomizerOpen(false)}
        />
      )}
    </div>
  );
}
