import React, { useState } from 'react';
import { useDemo } from '../context/DemoContext';
import { ACADEMY_MODULES } from '../data/demoData';

export const AcademyPage: React.FC = () => {
  const { navigate, state, completeAcademyModule, playSound } = useDemo();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<{
    moduleId: number;
    optionIdx: number;
    isCorrect: boolean;
    feedback: string;
  } | null>(null);

  const currentModule = ACADEMY_MODULES[selectedIdx];
  const completedCount = state.completedModuleIds.length;
  const progressPct = Math.round((completedCount / ACADEMY_MODULES.length) * 100);

  const getModuleStatus = (moduleId: number) => {
    if (state.completedModuleIds.includes(moduleId)) return 'Completed';
    if (moduleId === 6) return 'In Progress';
    return 'Up Next';
  };

  const handleSelectModule = (idx: number) => {
    playSound('tap');
    setSelectedIdx(idx);
    setSelectedAnswer(null);
  };

  const handleAnswer = (optionIdx: number, isCorrect: boolean, feedback: string) => {
    setSelectedAnswer({
      moduleId: currentModule.id,
      optionIdx,
      isCorrect,
      feedback,
    });
    if (isCorrect) {
      completeAcademyModule(currentModule.id);
    } else {
      playSound('tap');
    }
  };

  return (
    <main className="flex-1">
      {/* Page Hero */}
      <section className="bg-forest text-off-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-3">
            <span className="px-3 py-1 rounded-full bg-olive text-off-white font-label text-label-sm self-start">
              Stage 1: Learn · Demo Curriculum
            </span>
            <h1 className="font-headline text-display-md-mobile lg:text-display-md text-off-white">
              Ready for Your First Office?
            </h1>
            <p className="font-body text-body-lg text-primary-container">
              Learn workplace etiquette, professional communication, and the skills that help you feel prepared.
            </p>
          </div>
          <div className="bg-forest-deep border border-olive/35 rounded-lg p-4 min-w-[240px]">
            <div className="flex justify-between items-center mb-2">
              <span className="font-label text-label-md text-primary-container">
                Academy Progress
              </span>
              <span className="font-mono text-mono-md text-terracotta tabular-nums">
                {completedCount} / {ACADEMY_MODULES.length}
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-forest overflow-hidden">
              <div
                className="h-full bg-terracotta rounded-full transition-all duration-progress-fill"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8 Core Learning Modules + Interactive Exercise */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: 8 Modules Grid */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <h2 className="font-headline text-headline-sm text-on-surface">
              8 Core Workplace Modules
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ACADEMY_MODULES.map((mod, idx) => {
                const isSelected = idx === selectedIdx;
                const status = getModuleStatus(mod.id);
                const isDone = status === 'Completed';
                const isInProgress = status === 'In Progress';

                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => handleSelectModule(idx)}
                    className={`text-left p-5 rounded-lg bg-surface-container-lowest flex flex-col gap-2 transition-colors duration-state-change ${
                      isSelected
                        ? 'border-2 border-terracotta'
                        : 'border border-outline-variant hover:border-forest'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span
                        className={`material-symbols-outlined ${
                          isDone ? 'text-forest' : 'text-brown'
                        }`}
                        aria-hidden="true"
                      >
                        {mod.icon}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full font-label text-label-sm ${
                          isDone
                            ? 'bg-secondary-container text-forest'
                            : isInProgress
                            ? 'bg-tertiary-container text-brown'
                            : 'bg-surface-container-low text-on-surface-variant'
                        }`}
                      >
                        {status}
                      </span>
                    </div>
                    <h3 className="font-headline text-title-md text-on-surface">{mod.title}</h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {mod.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Interactive Practical Scenario Exercise */}
          <div className="lg:col-span-5">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col gap-5 sticky top-24">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-full bg-tertiary-container text-brown font-label text-label-sm">
                  Interactive Scenario
                </span>
                <span className="font-label text-label-sm text-forest">
                  Module {currentModule.id + 1} · {currentModule.duration}
                </span>
              </div>

              <div>
                <h2 className="font-headline text-title-lg text-on-surface">
                  {currentModule.scenarioTitle}
                </h2>
                <p className="font-body text-body-md text-on-surface-variant mt-2">
                  {currentModule.scenarioDesc}
                </p>
              </div>

              <div className="flex flex-col gap-3">
                {currentModule.options.map((opt, optIdx) => {
                  const chosen =
                    selectedAnswer?.moduleId === currentModule.id &&
                    selectedAnswer.optionIdx === optIdx;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleAnswer(optIdx, opt.isCorrect, opt.feedback)}
                      className={`text-left p-4 rounded-lg border font-body text-body-sm text-on-surface transition-colors ${
                        chosen
                          ? opt.isCorrect
                            ? 'border-forest bg-secondary-container/60'
                            : 'border-error bg-error-container/50'
                          : 'border-outline-variant hover:border-forest'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {selectedAnswer && selectedAnswer.moduleId === currentModule.id && (
                <div
                  role="status"
                  className={`p-4 rounded-lg border font-body text-body-sm ${
                    selectedAnswer.isCorrect
                      ? 'border-forest bg-secondary-container text-forest'
                      : 'border-error bg-error-container text-on-error-container'
                  }`}
                >
                  {selectedAnswer.feedback}
                </div>
              )}

              <div className="pt-3 border-t border-outline-variant/60 flex items-center justify-between gap-3">
                <span className="font-body text-body-sm text-on-surface-variant">
                  Demo Interactive Check
                </span>
                <button
                  type="button"
                  onClick={() => navigate('confidence-lab')}
                  className="inline-flex items-center gap-1.5 font-label text-label-md text-forest hover:underline"
                >
                  <span>Practise in Confidence Lab</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
