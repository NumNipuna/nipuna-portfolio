'use client';

import { useState } from 'react';
import { ExternalLink, FolderKanban } from 'lucide-react';
import { projects } from '@/data/portfolio';
import MotionSection from './MotionSection';
import { GithubIcon } from './SocialIcons';

const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <MotionSection id="projects" className="border-b border-slate-800/80 py-12 md:py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-indigo-400">
              05 / Featured Projects
            </p>
            <h2 className="mt-1.5 text-xl font-bold tracking-tight text-slate-100 sm:text-2xl">
              Selected Analytics &amp; System Projects
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3 py-1 text-xs font-medium transition ${
                    active
                      ? 'bg-indigo-500 text-white'
                      : 'border border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-xl border border-slate-800/90 bg-slate-900/40 p-4 transition hover:border-indigo-500/40 hover:bg-slate-900/70"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-950 text-indigo-400">
                      <FolderKanban className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-100 transition group-hover:text-indigo-300 sm:text-base">
                        {project.title}
                      </h3>
                      <span className="font-mono text-[11px] text-indigo-300/80">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} GitHub`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:border-indigo-500/50 hover:text-white"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    ) : (
                      <span
                        title="Add your GitHub URL in src/data/portfolio.ts"
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-950/60 px-2.5 py-1 text-[11px] text-slate-500"
                      >
                        <GithubIcon className="h-3 w-3" />
                        Repo
                      </span>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-1 text-xs font-medium text-indigo-300 transition hover:bg-indigo-500/20"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Demo
                      </a>
                    )}
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-400 sm:text-sm">
                  {project.summary}
                </p>

                {project.demoCredentials && (
                  <p className="mt-2.5 inline-flex flex-wrap items-center gap-2 rounded-md border border-indigo-500/20 bg-indigo-500/5 px-2.5 py-1 font-mono text-[11px] text-slate-300">
                    <span className="text-indigo-300">Demo Login:</span>
                    <span>
                      User <strong className="text-slate-100">{project.demoCredentials.username}</strong>
                    </span>
                    <span className="text-slate-600">·</span>
                    <span>
                      Pass <strong className="text-slate-100">{project.demoCredentials.password}</strong>
                    </span>
                  </p>
                )}
              </div>

              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-slate-800 bg-slate-950/80 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
