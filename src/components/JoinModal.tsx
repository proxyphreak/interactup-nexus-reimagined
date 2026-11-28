import { useState, type FormEvent } from 'react';
import { X, CheckCircle2, Sparkles } from 'lucide-react';

interface JoinModalProps {
  isOpen: boolean;
  initialTrack: string;
  onClose: () => void;
}

export function JoinModal({ isOpen, initialTrack, onClose }: JoinModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [campus, setCampus] = useState('');
  const [role, setRole] = useState('Student Member');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setCampus('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={handleResetAndClose}
    >
      <div
        className="glass-panel relative w-full max-w-lg rounded-2xl border border-slate-700/80 bg-[#0b101d] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleResetAndClose}
          className="absolute right-4 top-4 rounded-lg border border-slate-800 p-2 text-slate-400 hover:text-white"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        {!submitted ? (
          <>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-indigo-500/15 px-3 py-1 text-xs font-semibold text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              InteractUp National Onboarding
            </div>
            <h3 className="font-display text-2xl font-bold text-white">Join the Nexus</h3>
            <p className="mt-1 text-sm text-slate-400">
              Selected Track: <span className="font-medium text-emerald-400">{initialTrack}</span>
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Ananya Verma"
                  className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ananya@college.edu.in"
                  className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Campus / Organization
                  </label>
                  <input
                    type="text"
                    value={campus}
                    onChange={(e) => setCampus(e.target.value)}
                    placeholder="e.g., Delhi University"
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Joining As
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
                  >
                    <option>Student Member</option>
                    <option>Campus Chapter Lead</option>
                    <option>Committee Fellow</option>
                    <option>Corporate Mentor</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-xl bg-gradient-to-r from-indigo-600 to-emerald-600 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:brightness-110"
              >
                Confirm Registration
              </button>
            </form>
          </>
        ) : (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="font-display mt-4 text-2xl font-bold text-white">
              Track Brief Ready, {name}!
            </h3>
            <p className="mt-2 text-sm text-slate-300">
              Your selected pathway <strong className="text-indigo-300">{initialTrack}</strong> as a{' '}
              <strong>{role}</strong> is prepared. Complete your official registration on{' '}
              <a
                href="https://www.interactup.in"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-emerald-400 underline underline-offset-4 hover:text-emerald-300"
              >
                interactup.in
              </a>{' '}
              or Unstop.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href="https://www.interactup.in"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
              >
                Go to interactup.in
              </a>
              <button
                onClick={handleResetAndClose}
                className="rounded-xl bg-slate-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
