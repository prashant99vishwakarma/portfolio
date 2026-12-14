import { useState } from 'react';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

const FILTERS = ['All', 'Software Engineering', 'AI / Machine Learning'];

export default function ExperienceSection() {
  const [filter, setFilter] = useState('All');

  const filtered =
    filter === 'All'
      ? EXPERIENCES
      : EXPERIENCES.filter((exp) => exp.category === filter);

  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              Experience
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Industry Internships &amp; Training
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Hands-on software engineering and AI/ML delivery at MPOnline Limited, spanning collaborative Git workflows, REST APIs, and end-to-end model training.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-slate-800 dark:bg-obsidian-900">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  filter === item
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-obsidian-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline Cards */}
        <div className="relative mt-10 space-y-6 before:absolute before:bottom-6 before:left-5 before:top-6 before:hidden before:w-px before:bg-slate-200 dark:before:bg-slate-800 md:before:block">
          {filtered.map((exp) => (
            <div key={exp.id} className="relative md:pl-14">
              {/* Timeline Marker */}
              <div className="absolute left-2.5 top-6 hidden h-5 w-5 items-center justify-center rounded-full border-2 border-blue-600 bg-white dark:border-blue-400 dark:bg-obsidian-950 md:flex">
                <div className="h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-400" />
              </div>

              <article className="rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-slate-300 dark:border-slate-800 dark:bg-obsidian-900/90 dark:hover:border-slate-700">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
                        <Briefcase className="h-3 w-3" />
                        {exp.company}
                      </span>
                      <span className="rounded-md border border-slate-200 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:text-slate-400">
                        {exp.type}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                      {exp.role}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1 font-mono">
                      <Calendar className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {exp.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {exp.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-800 dark:bg-obsidian-850 dark:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
