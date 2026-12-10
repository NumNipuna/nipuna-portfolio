import { aboutContent } from '@/data/portfolio';
import MotionSection from './MotionSection';

export default function About() {
  return (
    <MotionSection id="about" className="border-b border-slate-800/80 py-12 md:py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-6">
          <p className="font-mono text-xs uppercase tracking-widest text-indigo-400">
            01 / About Me
          </p>
          <h2 className="mt-1.5 text-xl font-bold tracking-tight text-slate-100 sm:text-2xl">
            Analytical rigor meets practical systems
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-3 text-sm leading-relaxed text-slate-400 sm:text-[15px] lg:col-span-7">
            {aboutContent.summary.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-5">
            {aboutContent.quickFacts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-xl border border-slate-800/90 bg-slate-900/40 p-4 transition hover:border-indigo-500/30"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  {fact.label}
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-100">{fact.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
