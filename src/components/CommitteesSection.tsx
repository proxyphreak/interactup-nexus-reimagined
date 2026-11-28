import { useState } from 'react';
import { Users, ShieldCheck, ArrowRight, Award } from 'lucide-react';
import { COMMITTEES } from '../data/interactupData';

interface CommitteesSectionProps {
  onApplyCommittee: (committeeName: string) => void;
}

export function CommitteesSection({ onApplyCommittee }: CommitteesSectionProps) {
  const [activeId, setActiveId] = useState(COMMITTEES[0].id);
  const active = COMMITTEES.find((c) => c.id === activeId) ?? COMMITTEES[0];

  return (
    <section id="committees" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
            <Users className="h-3.5 w-3.5" />
            Student-Led Governance
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Powered by Core <span className="text-indigo-400">Committees</span>
          </h2>
          <p className="mt-2 text-slate-400">
            Youth don’t just attend InteractUp—they run it. Step into structured national leadership
            roles across four specialized wings.
          </p>
        </div>

        {/* Committee Tabs */}
        <div className="mb-6 flex flex-wrap gap-2.5">
          {COMMITTEES.map((committee) => {
            const isActive = committee.id === activeId;
            return (
              <button
                key={committee.id}
                onClick={() => setActiveId(committee.id)}
                className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? 'border-indigo-500 bg-indigo-600/20 text-white shadow-lg shadow-indigo-500/10'
                    : 'border-slate-800 bg-slate-900/50 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {committee.shortName}
              </button>
            );
          })}
        </div>

        {/* Active Committee Detail Panel */}
        <div className="glass-panel rounded-2xl p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                  {active.scope}
                </span>
                <span className="font-mono-code text-xs text-slate-400">{active.leadFocus}</span>
              </div>

              <h3 className="font-display mt-4 text-2xl font-bold text-white sm:text-3xl">
                {active.name}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-300">{active.mission}</p>

              <div className="mt-6">
                <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  What Fellows Execute
                </div>
                <ul className="space-y-2.5">
                  {active.responsibilities.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#090d18] p-6 lg:col-span-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
                  <Award className="h-4 w-4" />
                  Fellowship Credentials &amp; Perks
                </div>
                <div className="mt-4 space-y-3">
                  {active.perks.map((perk, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-slate-800/90 bg-slate-900/60 px-4 py-3 text-sm font-medium text-white"
                    >
                      {perk}
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onApplyCommittee(`Fellowship — ${active.name}`)}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
              >
                Apply for {active.shortName} Wing
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
