import { Compass, Sparkles } from 'lucide-react';
import { careerInterests } from '@/data/portfolio';
import MotionSection from './MotionSection';

export default function Interests() {
  return (
    <MotionSection id="interests" className="border-b border-slate-800/80 py-12 md:py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-7">
          <p className="font-mono text-xs uppercase tracking-widest text-indigo-400">
            06 / Career Interests
          </p>
          <h2 className="mt-1.5 text-xl font-bold tracking-tight text-slate-100 sm:text-2xl">
            Direction &amp; Focus Areas
          </h2>
          <p className="mt-1.5 max-w-2xl text-xs text-slate-400 sm:text-sm">
            Building on my foundation in analytics, business intelligence, and statistical
            modelling, I am actively growing toward Data Engineering and Big Data
            Engineering.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {careerInterests.map((interest) => {
            const isDeveloping = interest.focusType === 'Developing Direction';
            return (
              <div
                key={interest.title}
                className="flex flex-col justify-between rounded-xl border border-slate-800/90 bg-slate-900/40 p-4 transition hover:border-indigo-500/40 hover:bg-slate-900/70"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[10px] ${
                        isDeveloping
                          ? 'border-violet-500/30 bg-violet-500/10 text-violet-300'
                          : 'border-indigo-500/30 bg-indigo-500/10 text-indigo-300'
                      }`}
                    >
                      {isDeveloping ? (
                        <Compass className="h-3 w-3" />
                      ) : (
                        <Sparkles className="h-3 w-3" />
                      )}
                      {interest.focusType}
                    </span>
                  </div>

                  <h3 className="mt-3 text-sm font-semibold text-slate-100">
                    {interest.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {interest.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </MotionSection>
  );
}
