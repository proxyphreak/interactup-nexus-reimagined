import { useState } from 'react';
import { Calendar, Clock, ArrowUpRight, X, CheckCircle2, Trophy, Layers } from 'lucide-react';
import { PROGRAMS, type ProgramItem } from '../data/interactupData';

interface ProgramsHubProps {
  onApplyProgram: (programTitle: string) => void;
}

const CATEGORIES = ['All', 'Communication', 'Corporate', 'Hackathon', 'Global'] as const;

const ACCENT_STYLES: Record<ProgramItem['accent'], string> = {
  indigo: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-300',
  emerald: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
  amber: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
  cyan: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
};

export function ProgramsHub({ onApplyProgram }: ProgramsHubProps) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);

  const visiblePrograms =
    filter === 'All' ? PROGRAMS : PROGRAMS.filter((p) => p.category === filter);

  return (
    <section id="programs" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <Trophy className="h-3.5 w-3.5" />
              Execution-Driven Ecosystem
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Programs &amp; National <span className="text-indigo-400">Challenges</span>
            </h2>
            <p className="mt-2 max-w-2xl text-slate-400">
              From free public speaking cohorts to national hackathons and corporate networking
              sprints—every initiative is built for measurable career momentum.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  filter === cat
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25'
                    : 'border border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visiblePrograms.map((program) => (
            <div
              key={program.id}
              onClick={() => setSelectedProgram(program)}
              className="glass-panel glass-panel-hover group flex cursor-pointer flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                      ACCENT_STYLES[program.accent]
                    }`}
                  >
                    {program.badge}
                  </span>
                  <span className="font-mono-code text-[11px] text-slate-400">
                    {program.category}
                  </span>
                </div>

                <h3 className="font-display mt-4 text-xl font-bold text-white transition-colors group-hover:text-indigo-300">
                  {program.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{program.tagline}</p>

                <div className="mt-5 flex flex-wrap gap-3 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900/80 px-2.5 py-1">
                    <Clock className="h-3.5 w-3.5 text-indigo-400" />
                    {program.format}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900/80 px-2.5 py-1">
                    <Calendar className="h-3.5 w-3.5 text-emerald-400" />
                    {program.mode}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4">
                <span className="text-xs font-semibold text-emerald-400">{program.highlight}</span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-white group-hover:text-indigo-300">
                  View Blueprint
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Program Blueprint Modal */}
      {selectedProgram && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProgram(null)}
        >
          <div
            className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0b101d] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProgram(null)}
              className="absolute right-4 top-4 rounded-lg border border-slate-800 p-2 text-slate-400 hover:text-white"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            <span
              className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${
                ACCENT_STYLES[selectedProgram.accent]
              }`}
            >
              {selectedProgram.badge}
            </span>

            <h3 className="font-display mt-3 text-2xl font-bold text-white sm:text-3xl">
              {selectedProgram.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {selectedProgram.description}
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-300">
                  <Layers className="h-3.5 w-3.5" />
                  Sprint Structure
                </div>
                <ul className="space-y-2 text-xs leading-relaxed text-slate-300">
                  {selectedProgram.curriculum.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono-code text-indigo-400">0{idx + 1}.</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Key Outcomes
                </div>
                <ul className="space-y-2 text-xs leading-relaxed text-slate-300">
                  {selectedProgram.outcomes.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
              <div className="text-xs text-slate-400">
                Format: <strong className="text-white">{selectedProgram.format}</strong> •{' '}
                <strong className="text-emerald-400">{selectedProgram.highlight}</strong>
              </div>
              <button
                onClick={() => {
                  const title = selectedProgram.title;
                  setSelectedProgram(null);
                  onApplyProgram(title);
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
              >
                Apply for This Track
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
