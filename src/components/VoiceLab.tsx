import { useEffect, useState } from 'react';
import { Mic, Play, Pause, RotateCcw, Shuffle, CheckCircle2, Timer, Sparkles } from 'lucide-react';
import { VOICE_LAB_PROMPTS, type VoiceLabPrompt } from '../data/interactupData';

type TimerMode = 'idle' | 'prep' | 'pitch' | 'completed';

export function VoiceLab() {
  const [promptIndex, setPromptIndex] = useState(0);
  const [mode, setMode] = useState<TimerMode>('idle');
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [isRunning, setIsRunning] = useState(false);

  const activePrompt: VoiceLabPrompt = VOICE_LAB_PROMPTS[promptIndex];

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          if (mode === 'prep') {
            setMode('pitch');
            return 90;
          }
          setIsRunning(false);
          setMode('completed');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning, mode]);

  const startPrep = () => {
    setMode('prep');
    setSecondsLeft(60);
    setIsRunning(true);
  };

  const startPitchNow = () => {
    setMode('pitch');
    setSecondsLeft(90);
    setIsRunning(true);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setMode('idle');
    setSecondsLeft(60);
  };

  const nextPrompt = () => {
    resetTimer();
    setPromptIndex((prev) => (prev + 1) % VOICE_LAB_PROMPTS.length);
  };

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Determine current pitch phase for live coaching cue
  const getPitchPhase = () => {
    if (mode !== 'pitch') return null;
    if (secondsLeft > 65) return { label: 'Phase 1: Hook (0–25s)', tip: activePrompt.hookTip };
    if (secondsLeft > 25) return { label: 'Phase 2: Core Argument (25–65s)', tip: activePrompt.argumentTip };
    return { label: 'Phase 3: Closing Impact (65–90s)', tip: activePrompt.impactTip };
  };

  const pitchPhase = getPitchPhase();

  return (
    <section id="voice-lab" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300">
              <Mic className="h-3.5 w-3.5" />
              Interactive Experience • InteractUp Voice Lab
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Practice Under Pressure. <span className="text-indigo-400">Own the Room.</span>
            </h2>
            <p className="mt-2 max-w-2xl text-slate-400">
              Don’t just read about public speaking—experience InteractUp’s 60-second prep &amp; 90-second
              pitch simulator with real-time structural coaching.
            </p>
          </div>
          <button
            onClick={nextPrompt}
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-indigo-500/50 hover:text-white"
          >
            <Shuffle className="h-4 w-4 text-indigo-400" />
            Shuffle National Prompt
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Prompt & Simulator Card */}
          <div className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-300">
                  {activePrompt.track}
                </span>
                <span className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300">
                  {activePrompt.difficulty}
                </span>
              </div>
              <span className="font-mono-code text-xs text-slate-400">
                Prompt {promptIndex + 1} / {VOICE_LAB_PROMPTS.length}
              </span>
            </div>

            <blockquote className="font-display text-xl font-semibold leading-snug text-white sm:text-2xl">
              “{activePrompt.prompt}”
            </blockquote>

            {/* Timer Display */}
            <div className="mt-8 rounded-2xl border border-slate-800 bg-[#090d18] p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-400">
                    <Timer className="h-3.5 w-3.5 text-emerald-400" />
                    {mode === 'idle' && 'Ready to Start'}
                    {mode === 'prep' && 'Prep Phase — Structure Your Thoughts'}
                    {mode === 'pitch' && 'Live Pitch — Speak Out Loud'}
                    {mode === 'completed' && 'Session Complete — Well Done!'}
                  </div>
                  <div className="font-mono-code mt-1 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                    {formatTime(secondsLeft)}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {mode === 'idle' && (
                    <>
                      <button
                        onClick={startPrep}
                        className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
                      >
                        <Play className="h-4 w-4" />
                        Start 60s Prep
                      </button>
                      <button
                        onClick={startPitchNow}
                        className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
                      >
                        Skip to 90s Pitch
                      </button>
                    </>
                  )}

                  {(mode === 'prep' || mode === 'pitch') && (
                    <>
                      <button
                        onClick={() => setIsRunning(!isRunning)}
                        className="inline-flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
                      >
                        {isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                        {isRunning ? 'Pause' : 'Resume'}
                      </button>
                      {mode === 'prep' && (
                        <button
                          onClick={startPitchNow}
                          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500"
                        >
                          Start Pitch Now
                        </button>
                      )}
                      <button
                        onClick={resetTimer}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 px-3 py-2.5 text-sm text-slate-300 hover:text-white"
                        aria-label="Reset timer"
                      >
                        <RotateCcw className="h-4 w-4" />
                      </button>
                    </>
                  )}

                  {mode === 'completed' && (
                    <button
                      onClick={nextPrompt}
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      Try Next Prompt
                    </button>
                  )}
                </div>
              </div>

              {pitchPhase && (
                <div className="mt-4 rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-3.5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                    {pitchPhase.label}
                  </div>
                  <p className="mt-1 text-sm text-slate-200">{pitchPhase.tip}</p>
                </div>
              )}
            </div>
          </div>

          {/* 3-Step Structural Blueprint */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="glass-panel rounded-2xl p-6">
              <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
                <Sparkles className="h-4 w-4 text-indigo-400" />
                InteractUp 90-Second Casing Framework
              </div>
              <div className="space-y-4">
                <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-4">
                  <div className="font-mono-code text-xs font-semibold text-indigo-400">
                    01 • THE HOOK (0–25s)
                  </div>
                  <p className="mt-1 text-sm text-slate-300">{activePrompt.hookTip}</p>
                </div>
                <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-4">
                  <div className="font-mono-code text-xs font-semibold text-emerald-400">
                    02 • CORE ARGUMENT (25–65s)
                  </div>
                  <p className="mt-1 text-sm text-slate-300">{activePrompt.argumentTip}</p>
                </div>
                <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-4">
                  <div className="font-mono-code text-xs font-semibold text-amber-400">
                    03 • MEASURABLE IMPACT (65–90s)
                  </div>
                  <p className="mt-1 text-sm text-slate-300">{activePrompt.impactTip}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
