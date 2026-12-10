import { Award, BookOpen, GraduationCap } from 'lucide-react';
import { education } from '@/data/portfolio';
import MotionSection from './MotionSection';

export default function Education() {
  return (
    <MotionSection id="education" className="border-b border-slate-800/80 py-12 md:py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-7">
          <p className="font-mono text-xs uppercase tracking-widest text-indigo-400">
            03 / Education
          </p>
          <h2 className="mt-1.5 text-xl font-bold tracking-tight text-slate-100 sm:text-2xl">
            Academic Background
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-800/90 bg-slate-900/40 p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-5 md:flex-row md:items-start">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-100">{education.degree}</h3>
                <p className="mt-0.5 text-sm text-slate-300">{education.institution}</p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-lg border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
              <Award className="h-3.5 w-3.5 shrink-0" />
              <span>{education.status}</span>
            </div>
          </div>

          <div className="mt-5">
            <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-400">
              <BookOpen className="h-3.5 w-3.5 text-indigo-400" />
              <span>Relevant Subjects</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {education.subjects.map((subject) => (
                <span
                  key={subject}
                  className="rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-1.5 text-xs text-slate-300 transition hover:border-indigo-500/40 hover:text-slate-100 sm:text-sm"
                >
                  {subject}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
