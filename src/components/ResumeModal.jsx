import { ExternalLink, Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

export default function ResumeModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-obsidian-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5 dark:border-slate-800 dark:bg-obsidian-950">
          <div>
            <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Interactive Resume — {PROFILE.name}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Print to PDF or open the original Google Drive document
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.links.resumeDrive}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-obsidian-800 dark:text-slate-100"
            >
              <ExternalLink className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              Drive PDF
            </a>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Sheet */}
        <div className="overflow-y-auto bg-slate-100 p-4 dark:bg-obsidian-950 sm:p-8">
          <div
            id="printable-resume"
            className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm sm:p-10"
          >
            {/* Header */}
            <div className="border-b border-slate-300 pb-4 text-center">
              <h1 className="font-display text-2xl font-bold tracking-wide text-slate-900 uppercase">
                {PROFILE.name}
              </h1>
              <p className="mt-1 text-xs font-medium text-slate-700">
                Final-year B.Tech CSE Student | Software Developer | Full-Stack (React, Node.js, Express.js) | REST APIs | Machine Learning
              </p>
              <div className="mt-2 flex flex-wrap justify-center gap-x-3 gap-y-1 text-xs text-slate-600">
                <span>{PROFILE.phoneFormatted}</span>
                <span>·</span>
                <a href={`mailto:${PROFILE.email}`} className="text-blue-700 underline">
                  {PROFILE.email}
                </a>
                <span>·</span>
                <a href={PROFILE.links.github} target="_blank" rel="noreferrer" className="text-blue-700 underline">
                  GitHub
                </a>
                <span>·</span>
                <a href={PROFILE.links.linkedin} target="_blank" rel="noreferrer" className="text-blue-700 underline">
                  LinkedIn
                </a>
                <span>·</span>
                <a href={PROFILE.links.leetcode} target="_blank" rel="noreferrer" className="text-blue-700 underline">
                  LeetCode
                </a>
                <span>·</span>
                <span>{PROFILE.location}</span>
              </div>
            </div>

            {/* Summary */}
            <div className="mt-4">
              <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
                Professional Summary
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-700">
                {PROFILE.summary}
              </p>
            </div>

            {/* Experience */}
            <div className="mt-4">
              <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
                Work Experiences
              </h2>
              <div className="mt-2 space-y-3">
                {EXPERIENCES.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="text-xs font-bold text-slate-900">
                        {exp.role}{' '}
                        <span className="font-normal text-slate-600">
                          | {exp.company}
                        </span>
                      </div>
                      <span className="text-xs text-slate-600">{exp.period}</span>
                    </div>
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-slate-700">
                      {exp.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Projects */}
            <div className="mt-4">
              <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
                Projects
              </h2>
              <div className="mt-2 space-y-3">
                {PROJECTS.map((proj) => (
                  <div key={proj.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="text-xs font-bold text-slate-900">
                        {proj.title}{' '}
                        <span className="font-normal text-slate-600">
                          — {proj.role}
                        </span>
                      </div>
                      {proj.date && (
                        <span className="text-xs text-slate-600">{proj.date}</span>
                      )}
                    </div>
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-slate-700">
                      {proj.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div className="mt-4">
              <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
                Skills
              </h2>
              <div className="mt-2 space-y-1 text-xs text-slate-700">
                {SKILL_CATEGORIES.map((cat) => (
                  <div key={cat.id}>
                    <span className="font-semibold text-slate-900">{cat.name}: </span>
                    <span>{cat.skills.join(', ')}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="mt-4">
              <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
                Education
              </h2>
              <div className="mt-1.5 flex flex-wrap items-baseline justify-between text-xs">
                <div>
                  <span className="font-bold text-slate-900">
                    {EDUCATION.institution}
                  </span>
                  <div className="italic text-slate-700">{EDUCATION.degree}</div>
                </div>
                <div className="text-right text-slate-700">
                  <div>{EDUCATION.period}</div>
                  <div className="font-semibold">CGPA: {EDUCATION.cgpa}</div>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div className="mt-4">
              <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
                Certifications
              </h2>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-slate-700">
                {CERTIFICATIONS.map((c) => (
                  <li key={c.id}>
                    <span className="font-semibold text-slate-900">
                      {c.title} ({c.issuer})
                    </span>{' '}
                    — {c.description}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
