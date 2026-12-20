import React, { useState, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, List, RotateCcw } from 'lucide-react';
import { WorkedExample } from '../types/content';

interface DryRunStepperProps {
  example: WorkedExample;
}

export const DryRunStepper: React.FC<DryRunStepperProps> = ({ example }) => {
  const [stepMode, setStepMode] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const total = example.steps.length;

  // Reset when switching topics
  useEffect(() => {
    setCurrentStep(0);
    setPlaying(false);
  }, [example]);

  useEffect(() => {
    if (!playing || !stepMode) return;
    if (currentStep >= total - 1) {
      setPlaying(false);
      return;
    }
    const id = setTimeout(() => {
      setCurrentStep((s) => Math.min(s + 1, total - 1));
    }, 1600);
    return () => clearTimeout(id);
  }, [playing, stepMode, currentStep, total]);

  const visibleSteps = stepMode
    ? example.steps.slice(0, currentStep + 1)
    : example.steps;

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 space-y-4 shadow-xs dark:shadow-none">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-sky-700 dark:text-sky-300">
            {example.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
            {example.problemStatement}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setStepMode((m) => !m);
            setCurrentStep(0);
            setPlaying(false);
          }}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer shrink-0 ${
            stepMode
              ? 'bg-sky-600 text-white border-sky-600'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-sky-400'
          }`}
        >
          {stepMode ? (
            <>
              <List className="w-3.5 h-3.5" />
              <span>Show All Steps</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5" />
              <span>Interactive Step-by-Step</span>
            </>
          )}
        </button>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold mb-1">
            Input
          </div>
          <code className="text-xs sm:text-sm text-slate-800 dark:text-slate-200">
            {example.input}
          </code>
        </div>
        <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold mb-1">
            Output
          </div>
          <code className="text-xs sm:text-sm text-emerald-700 dark:text-emerald-300 font-semibold">
            {example.output}
          </code>
        </div>
      </div>

      {/* Stepper Controls when active */}
      {stepMode && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-sky-50/70 dark:bg-slate-950 border border-sky-200 dark:border-slate-800 px-3.5 py-2.5">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setCurrentStep(0);
              }}
              className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-sky-600 cursor-pointer"
              title="Restart"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              disabled={currentStep === 0}
              onClick={() => {
                setPlaying(false);
                setCurrentStep((s) => Math.max(0, s - 1));
              }}
              className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 disabled:opacity-40 cursor-pointer"
              title="Previous step"
            >
              <SkipBack className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (currentStep >= total - 1) setCurrentStep(0);
                setPlaying((p) => !p);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold cursor-pointer"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{playing ? 'Pause' : 'Auto-Play'}</span>
            </button>
            <button
              type="button"
              disabled={currentStep >= total - 1}
              onClick={() => {
                setPlaying(false);
                setCurrentStep((s) => Math.min(total - 1, s + 1));
              }}
              className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 disabled:opacity-40 cursor-pointer"
              title="Next step"
            >
              <SkipForward className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-2.5 flex-1 min-w-[140px] max-w-xs">
            <div className="h-1.5 flex-1 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-sky-500 rounded-full transition-all duration-300"
                style={{ width: `${((currentStep + 1) / total) * 100}%` }}
              />
            </div>
            <span className="text-xs font-mono font-semibold text-slate-600 dark:text-slate-300 shrink-0">
              Step {currentStep + 1}/{total}
            </span>
          </div>
        </div>
      )}

      <div className="space-y-2">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Dry-Run Trace
        </div>
        <ol className="space-y-2">
          {visibleSteps.map((step, i) => {
            const isLatest = stepMode && i === currentStep;
            return (
              <li
                key={i}
                className={`flex gap-3 text-xs sm:text-sm rounded-xl p-3 border transition-all ${
                  isLatest
                    ? 'bg-sky-50 dark:bg-sky-950/40 border-sky-300 dark:border-sky-500/50 text-slate-900 dark:text-white shadow-xs'
                    : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800/70 text-slate-700 dark:text-slate-300'
                }`}
              >
                <span
                  className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-[11px] font-bold shrink-0 mt-0.5 ${
                    isLatest
                      ? 'bg-sky-600 text-white'
                      : 'bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300'
                  }`}
                >
                  {i + 1}
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            );
          })}
        </ol>
      </div>

      {(!stepMode || currentStep === total - 1) && (
        <div className="rounded-xl bg-sky-50 dark:bg-sky-500/10 border border-sky-200 dark:border-sky-500/25 p-3.5 text-xs sm:text-sm text-sky-900 dark:text-sky-200">
          <strong className="text-sky-700 dark:text-sky-300">Why this works: </strong>
          {example.explanation}
        </div>
      )}
    </div>
  );
};
