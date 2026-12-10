import {
  BarChart3,
  Code2,
  Database,
  FileSpreadsheet,
  GitBranch,
  Layers,
  Sigma,
  TableProperties,
} from 'lucide-react';
import { skillCategories } from '@/data/portfolio';
import MotionSection from './MotionSection';

const categoryIcons: Record<string, typeof Code2> = {
  programming: Code2,
  'data-analysis': TableProperties,
  visualization: BarChart3,
  databases: Database,
  spreadsheets: FileSpreadsheet,
  statistics: Sigma,
  development: Layers,
  'version-control': GitBranch,
};

export default function Skills() {
  return (
    <MotionSection id="skills" className="border-b border-slate-800/80 py-12 md:py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-6">
          <p className="font-mono text-xs uppercase tracking-widest text-indigo-400">
            04 / Technical Skills
          </p>
          <h2 className="mt-1.5 text-xl font-bold tracking-tight text-slate-100 sm:text-2xl">
            Tools &amp; Technologies
          </h2>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category) => {
            const Icon = categoryIcons[category.id] ?? Code2;
            return (
              <div
                key={category.id}
                className="rounded-xl border border-slate-800/90 bg-slate-900/40 p-4 transition hover:border-indigo-500/40 hover:bg-slate-900/70"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-indigo-500/25 bg-indigo-500/10 text-indigo-400">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <h3 className="text-sm font-semibold text-slate-100">{category.title}</h3>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-slate-800/90 bg-slate-950/70 px-2.5 py-1 font-mono text-xs text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </MotionSection>
  );
}
