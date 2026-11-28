import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  Building2,
  GraduationCap,
  Rocket,
  Globe,
  CheckCircle2,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { NexusCanvas } from './components/NexusCanvas';
import { Pathfinder } from './components/Pathfinder';
import { ProgramsHub } from './components/ProgramsHub';
import { VoiceLab } from './components/VoiceLab';
import { CommitteesSection } from './components/CommitteesSection';
import { JoinModal } from './components/JoinModal';
import { IMPACT_STATS, COMMUNITY_PILLARS } from './data/interactupData';

function AnimatedCounter({
  target,
  prefix = '',
  suffix,
}: {
  target: number;
  prefix?: string;
  suffix: string;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const stepTime = 24;
    const steps = Math.ceil(duration / stepTime);
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <span>
      {prefix}
      {count.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

export function App() {
  const [joinOpen, setJoinOpen] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState('Debate Clash & Stage Mastery Cohorts');

  const openJoinWithTrack = (track: string) => {
    setSelectedTrack(track);
    setJoinOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#06080f] text-slate-100">
      <Navbar onOpenJoin={() => openJoinWithTrack('General Community Membership')} />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-800/70 bg-grid-pattern">
        {/* Ambient radial glows */}
        <div
          className="pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[780px] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[130px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 right-0 h-[320px] w-[420px] rounded-full bg-emerald-500/10 blur-[120px]"
          aria-hidden="true"
        />

        {/* Interactive Neural Constellation */}
        <NexusCanvas />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pt-28 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-4xl text-center"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-300 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              India’s Community-Led National Youth Organization &amp; NGO
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Where Youth Voices Become{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
                National Impact.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              InteractUp bridges the gap between campus classrooms and corporate boardrooms through
              high-rigor debate cohorts, live case sprints, startup support, and direct access to
              400+ professionals across 200+ corporate organizations.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#pathfinder"
                className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-indigo-600/30 transition hover:bg-indigo-500 active:scale-[0.98]"
              >
                Find Your 30-Day Track
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#voice-lab"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-7 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition hover:border-emerald-500/50 hover:text-white"
              >
                Try Live Voice Lab
              </a>
            </div>
          </motion.div>

          {/* Animated Impact Stats */}
          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {IMPACT_STATS.map((stat) => (
              <div key={stat.label} className="glass-panel rounded-2xl p-5 text-center">
                <div className="font-display text-3xl font-bold text-white sm:text-4xl">
                  <AnimatedCounter
                    target={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </div>
                <div className="mt-1 text-sm font-semibold text-indigo-300">{stat.label}</div>
                <div className="mt-0.5 text-xs text-slate-400">{stat.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PERSONALIZED PATHFINDER */}
      <Pathfinder onSelectTrack={openJoinWithTrack} />

      {/* PROGRAMS & CHALLENGES HUB */}
      <ProgramsHub onApplyProgram={openJoinWithTrack} />

      {/* INTERACTIVE VOICE LAB */}
      <VoiceLab />

      {/* ACADEMIC-TO-CORPORATE BRIDGE */}
      <section id="impact" className="relative border-y border-slate-800/70 bg-[#080b14] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <Building2 className="h-3.5 w-3.5" />
              The Academic-to-Corporate Bridge
            </div>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              From Campus Potential to <span className="text-emerald-400">Boardroom Proof</span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="glass-panel rounded-2xl p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h3 className="font-display mt-4 text-xl font-bold text-white">1. Skill Ignition</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Free Debate Clash cohorts, stage-fear clinics, and structured critical thinking
                sessions across partner colleges.
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                <Rocket className="h-5 w-5" />
              </div>
              <h3 className="font-display mt-4 text-xl font-bold text-white">
                2. Execution Sprints
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Real-world brand strategy cases, Nexus National Hackathons, and startup war-rooms
                judged by practitioners.
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <h3 className="font-display mt-4 text-xl font-bold text-white">
                3. Career Acceleration
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                High performers unlock Pre-Placement Interviews (PPIs), founder Letters of
                Recommendation, and internal referrals.
              </p>
            </div>
          </div>

          {/* Community Pillars (Who Thrives at InteractUp) */}
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {COMMUNITY_PILLARS.map((pillar) => (
              <div key={pillar.audience} className="glass-panel rounded-2xl p-6">
                <div className="font-mono-code text-xs font-semibold uppercase tracking-wider text-indigo-400">
                  {pillar.audience}
                </div>
                <h3 className="font-display mt-2 text-lg font-bold text-white">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE COMMITTEES */}
      <CommitteesSection onApplyCommittee={openJoinWithTrack} />

      {/* FINAL CTA BANNER */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-indigo-500/30 bg-gradient-to-br from-indigo-950/80 via-[#0d1326] to-emerald-950/50 p-8 text-center sm:p-14">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-indigo-200">
              <Globe className="h-3.5 w-3.5 text-emerald-400" />
              Pan-India Youth Movement
            </div>
            <h2 className="font-display mt-4 text-3xl font-bold text-white sm:text-4xl">
              Ready to Step Beyond Conventional Classrooms?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Join 5,000+ ambitious students, builders, and future leaders across India’s
              community-led movement for public speaking, startups, and corporate readiness.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <button
                onClick={() => openJoinWithTrack('General Community Membership')}
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-indigo-100"
              >
                Join InteractUp Free
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-800/80 bg-[#05070d] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="font-display text-sm font-bold text-white">InteractUp</span>
            <span>• National Youth Organization &amp; NGO</span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#pathfinder" className="hover:text-white">
              Pathfinder
            </a>
            <a href="#programs" className="hover:text-white">
              Programs
            </a>
            <a href="#voice-lab" className="hover:text-white">
              Voice Lab
            </a>
            <a href="#committees" className="hover:text-white">
              Committees
            </a>
            <a
              href="https://www.interactup.in"
              target="_blank"
              rel="noreferrer"
              className="text-indigo-400 hover:text-indigo-300"
            >
              interactup.in
            </a>
          </div>
        </div>
      </footer>

      <JoinModal
        isOpen={joinOpen}
        initialTrack={selectedTrack}
        onClose={() => setJoinOpen(false)}
      />
    </div>
  );
}

export default App;
