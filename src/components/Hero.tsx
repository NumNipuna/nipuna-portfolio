'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download, MapPin, User } from 'lucide-react';
import { personalInfo } from '@/data/portfolio';
import { SocialIcon } from './SocialIcons';

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-slate-800/80 bg-subtle-grid">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-96 rounded-full bg-violet-500/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl gap-8 px-6 pt-8 pb-0 md:grid-cols-12 md:items-end md:pt-10">
        <motion.div
          className="pb-10 md:col-span-7 md:pb-16"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <h1 className="text-2xl font-bold tracking-tight text-slate-100 sm:text-4xl lg:text-[2.5rem] lg:leading-[1.15]">
            {personalInfo.name}
          </h1>

          <p className="mt-1.5 font-mono text-xs font-medium text-slate-300 sm:text-sm">
            {personalInfo.shortDegree}
          </p>

          <p className="mt-3 bg-gradient-to-r from-blue-400 via-indigo-300 to-violet-400 bg-clip-text text-base font-semibold text-transparent sm:text-xl">
            {personalInfo.headline}
          </p>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-[15px]">
            {personalInfo.intro}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={personalInfo.resumeUrl}
              title={personalInfo.resumeNote}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-indigo-500/20 transition hover:bg-indigo-400"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-800"
            >
              Contact Me
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-slate-400 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-indigo-400" />
              {personalInfo.location}
            </span>
            <span className="text-slate-700">|</span>
            <div className="flex items-center gap-2">
              {personalInfo.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                  aria-label={social.label}
                  className="rounded-md border border-slate-800/80 bg-slate-900/50 p-2 text-slate-400 transition hover:border-indigo-500/40 hover:text-slate-100"
                >
                  <SocialIcon name={social.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="relative flex justify-center md:col-span-5 md:-translate-y-4 md:justify-end"
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }}
        >
          <div className="relative flex w-full max-w-[390px] items-end justify-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-6 left-1/2 h-68 w-68 -translate-x-1/2 rounded-full bg-slate-800/35 sm:h-76 sm:w-76"
            />

            {personalInfo.profileImageUrl ? (
              <div className="relative w-full">
                <img
                  src={personalInfo.profileImageUrl}
                  alt={personalInfo.name}
                  className="relative z-10 h-[340px] w-full object-cover object-top contrast-105 grayscale-[25%] [mask-image:radial-gradient(ellipse_76%_84%_at_50%_42%,black_48%,transparent_94%)] sm:h-[390px] lg:h-[420px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 bg-gradient-to-t from-[#090b10] via-[#090b10]/60 to-transparent"
                />
              </div>
            ) : (
              <div className="relative z-10 flex h-[380px] w-full flex-col items-center justify-center px-6 text-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300">
                  <User className="h-10 w-10" />
                </div>
                <span className="mt-4 font-mono text-xs font-medium text-slate-300">
                  {personalInfo.initials}
                </span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
