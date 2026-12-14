import { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import ProfileHeaderVisual from './ProfileHeaderVisual';

export default function Hero({ onOpenResume }) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-slate-200/80 bg-grid-light pb-16 pt-12 dark:border-slate-800/70 dark:bg-grid-dark sm:pb-20 sm:pt-16"
    >
      {/* Subtle top-left ambient spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-500/10"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-600/20 bg-blue-50 px-3.5 py-1.5 text-xs font-medium text-blue-700 dark:border-blue-400/25 dark:bg-blue-500/10 dark:text-blue-300">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
              {PROFILE.statusBadge}
            </div>

            <h1 className="mt-6 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              {PROFILE.heroHeadline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[17px]">
              {PROFILE.heroBio}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                View Projects
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-all hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-obsidian-900 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-obsidian-800"
              >
                <FileText className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                Download Resume
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </button>
            </div>

            {/* Inline Social / Quick Contact Row */}
            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-medium transition-colors hover:text-blue-600 dark:hover:text-blue-400"
              >
                LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <span className="text-slate-300 dark:text-slate-700">·</span>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-medium transition-colors hover:text-blue-600 dark:hover:text-blue-400"
              >
                GitHub <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <span className="text-slate-300 dark:text-slate-700">·</span>
              <a
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-medium transition-colors hover:text-blue-600 dark:hover:text-blue-400"
              >
                LeetCode <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <span className="text-slate-300 dark:text-slate-700">·</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-blue-600 dark:hover:text-blue-400"
                title="Click to copy email"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{PROFILE.email}</span>
                {copiedEmail ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Copy className="h-3 w-3 opacity-60" />
                )}
              </button>
            </div>
          </div>

          {/* Right Column — Interactive Profile Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card-light dark:border-slate-800 dark:bg-obsidian-900 dark:shadow-card-dark">
              <ProfileHeaderVisual />

              <div className="p-5 sm:p-6">
                {/* Identity Row with Portrait */}
                <div className="flex items-center gap-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-blue-600/25 bg-gradient-to-b from-slate-200 to-slate-100 shadow-sm dark:border-blue-400/25 dark:from-slate-700 dark:to-slate-800">
                    <img
                      src={PROFILE.photo}
                      alt={PROFILE.name}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {PROFILE.name}
                    </h2>
                    <p className="mt-0.5 text-sm font-medium text-blue-600 dark:text-blue-400">
                      {PROFILE.role}
                    </p>
                    <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                      B.Tech CSE · VIT Bhopal
                    </p>
                  </div>
                </div>

                {/* Stacked Detail Tiles */}
                <div className="mt-5 space-y-2.5">
                  {PROFILE.cardHighlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 dark:border-slate-800 dark:bg-obsidian-850/90"
                    >
                      <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {item.label}
                      </div>
                      <div className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Executive Metrics Bar */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:mt-14 lg:grid-cols-4">
          {PROFILE.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-slate-200/90 bg-white/90 p-4 backdrop-blur-sm dark:border-slate-800 dark:bg-obsidian-900/80"
            >
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {metric.label}
              </div>
              <div className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                {metric.value}
              </div>
              <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {metric.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
