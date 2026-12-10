import { Briefcase } from 'lucide-react';
import { experiences } from '@/data/portfolio';
import MotionSection from './MotionSection';

export default function Experience() {
  return (
    <MotionSection id="experience" className="border-b border-slate-800/80 py-12 md:py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-7">
          <p className="font-mono text-xs uppercase tracking-widest text-indigo-400">
            02 / Experience
          </p>
          <h2 className="mt-1.5 text-xl font-bold tracking-tight text-slate-100 sm:text-2xl">
            Professional Timeline
          </h2>
        </div>

        <div className="relative space-y-5 border-l border-slate-800 pl-5 sm:pl-7">
          {experiences.map((item) => (
            <div key={item.id} className="relative">
              <span
                className={`absolute -left-[29px] top-5 flex h-3.5 w-3.5 items-center justify-center rounded-full border bg-[#090b10] sm:-left-[37px] ${
                  item.current ? 'border-indigo-400' : 'border-slate-600'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    item.current ? 'bg-indigo-400' : 'bg-slate-500'
                  }`}
                />
              </span>

              <div className="rounded-xl border border-slate-800/90 bg-slate-900/40 p-5 transition hover:border-indigo-500/30">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-6">
                  <div className="shrink-0 md:w-72">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-indigo-500/25 bg-indigo-500/10 px-2 py-0.5 font-mono text-[11px] text-indigo-300">
                        <Briefcase className="h-3 w-3" />
                        {item.current ? 'Current Role' : 'Internship'}
                      </span>
                      <span className="font-mono text-xs text-slate-400">{item.period}</span>
                    </div>

                    <h3 className="mt-2.5 text-base font-semibold text-slate-100 sm:text-lg">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-slate-400 sm:text-sm">
                      {item.company}
                    </p>
                  </div>

                  <ul className="flex-1 space-y-1.5 border-t border-slate-800/80 pt-3 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                    {item.highlights.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
