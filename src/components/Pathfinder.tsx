import { useState } from 'react';
import { Compass, CheckCircle2, ArrowRight, Layers, Sparkles } from 'lucide-react';
import { PATHFINDER_GOALS } from '../data/interactupData';

interface PathfinderProps {
  onSelectTrack: (programTitle: string) => void;
}

const EXPERIENCE_LEVELS = [
  { id: 'starter', label: 'First-Time Explorer', note: 'Building initial confidence & fundamentals' },
  { id: 'campus', label: 'Campus Active', note: 'Done a few events, ready for national cohorts' },
  { id: 'competitor', label: 'Finalist Mindset', note: 'Targeting PPIs, national wins & leadership' },
];

export function Pathfinder({ onSelectTrack }: PathfinderProps) {
  const [selectedGoalId, setSelectedGoalId] = useState(PATHFINDER_GOALS[0].id);
  const [levelId, setLevelId] = useState(EXPERIENCE_LEVELS[0].id);

  const activeGoal = PATHFINDER_GOALS.find((g) => g.id === selectedGoalId) ?? PATHFINDER_GOALS[0];
  const activeLevel = EXPERIENCE_LEVELS.find((l) => l.id === levelId) ?? EXPERIENCE_LEVELS[0];

  return (
    <section id="pathfinder" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
            <Compass className="h-3.5 w-3.5" />
            Personalized Stage-to-Boardroom Pathfinder
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Where Do You Want to <span className="text-emerald-400">Break Through?</span>
          </h2>
          <p className="mt-2 text-slate-400">
            Select your primary ambition and current stage—get an instant 30-day InteractUp execution
            blueprint.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Interactive Selector */}
          <div className="space-y-6 lg:col-span-6">
            <div>
              <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Step 1 — Pick Your Primary Goal
              </div>
              <div className="grid gap-3">
                {PATHFINDER_GOALS.map((goal) => {
                  const active = goal.id === selectedGoalId;
                  return (
                    <button
                      key={goal.id}
                      onClick={() => setSelectedGoalId(goal.id)}
                      className={`w-full rounded-2xl border p-4 text-left transition-all ${
                        active
                          ? 'border-indigo-500 bg-indigo-500/15 shadow-lg shadow-indigo-500/10'
                          : 'border-slate-800 bg-slate-900/40 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <div className="font-display text-base font-semibold text-white">
                            {goal.label}
                          </div>
                          <div className="mt-0.5 text-xs text-slate-400">{goal.subtitle}</div>
                        </div>
                        <div
                          className={`h-4 w-4 shrink-0 rounded-full border-2 ${
                            active ? 'border-indigo-400 bg-indigo-400' : 'border-slate-600'
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Step 2 — Current Starting Point
              </div>
              <div className="grid gap-2.5 sm:grid-cols-3">
                {EXPERIENCE_LEVELS.map((lvl) => {
                  const active = lvl.id === levelId;
                  return (
                    <button
                      key={lvl.id}
                      onClick={() => setLevelId(lvl.id)}
                      className={`rounded-xl border p-3 text-left transition ${
                        active
                          ? 'border-emerald-500/60 bg-emerald-500/10 text-white'
                          : 'border-slate-800 bg-slate-900/40 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="text-xs font-semibold">{lvl.label}</div>
                      <div className="mt-1 text-[11px] leading-snug text-slate-400">{lvl.note}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Generated Blueprint */}
          <div className="glass-panel flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Recommended Track • {activeLevel.label}
                </span>
                <span className="font-mono-code text-xs text-slate-400">30-DAY SPRINT</span>
              </div>

              <h3 className="font-display mt-4 text-2xl font-bold text-white">
                {activeGoal.recommendedProgram}
              </h3>

              <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-xs text-slate-300">
                <Layers className="h-3.5 w-3.5 text-indigo-400" />
                Committee Pathway: <strong className="text-white">{activeGoal.committeeFit}</strong>
              </div>

              <div className="mt-6">
                <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Your First 30 Days at InteractUp
                </div>
                <ul className="space-y-3">
                  {activeGoal.first30Days.map((step, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 rounded-xl border border-indigo-500/25 bg-indigo-500/10 p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                  Target Outcome
                </div>
                <p className="mt-1 text-sm font-medium text-white">{activeGoal.outcome}</p>
              </div>
            </div>

            <div className="mt-6 pt-2">
              <button
                onClick={() => onSelectTrack(activeGoal.recommendedProgram)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:brightness-110"
              >
                Enroll in {activeGoal.recommendedProgram}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
