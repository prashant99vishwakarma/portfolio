import { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Code,
  Github,
  GraduationCap,
  Image as ImageIcon,
  Linkedin,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  GALLERY_PHOTOS,
  PROFILE,
} from '../data/portfolioData';

export default function AchievementsSection() {
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  return (
    <section
      id="achievements"
      className="border-y border-slate-200/80 bg-slate-50/70 py-16 dark:border-slate-800/70 dark:bg-obsidian-900/40 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Achievements &amp; Credentials
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Education, Certifications &amp; Coding Profiles
          </h2>
        </div>

        {/* Top Grid: Education + Coding Profiles */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Education Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-obsidian-900 lg:col-span-7">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {EDUCATION.period}
                  </span>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {EDUCATION.institution}
                  </h3>
                </div>
              </div>

              <span className="rounded-lg border border-blue-600/25 bg-blue-50 px-3 py-1 font-mono text-xs font-semibold text-blue-700 dark:border-blue-400/25 dark:bg-blue-500/10 dark:text-blue-300">
                CGPA {EDUCATION.cgpa}
              </span>
            </div>

            <p className="mt-4 text-sm font-semibold text-slate-800 dark:text-slate-200">
              {EDUCATION.degree}
            </p>

            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              {EDUCATION.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Coding Profiles Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-obsidian-900 lg:col-span-5">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Verified Profiles
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Explore my code repositories, DSA problem solving, and professional network.
            </p>

            <div className="mt-4 space-y-2.5">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 transition-all hover:border-blue-500/40 hover:bg-white dark:border-slate-800 dark:bg-obsidian-850 dark:hover:border-blue-400/40"
              >
                <div className="flex items-center gap-3">
                  <Github className="h-4 w-4 text-slate-700 dark:text-slate-300" />
                  <div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      GitHub
                    </div>
                    <div className="font-mono text-xs text-slate-500">
                      @prashant99vishwakarma
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </a>

              <a
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 transition-all hover:border-blue-500/40 hover:bg-white dark:border-slate-800 dark:bg-obsidian-850 dark:hover:border-blue-400/40"
              >
                <div className="flex items-center gap-3">
                  <Code className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      LeetCode
                    </div>
                    <div className="font-mono text-xs text-slate-500">
                      @prashant_vishwakarma2004
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </a>

              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 transition-all hover:border-blue-500/40 hover:bg-white dark:border-slate-800 dark:bg-obsidian-850 dark:hover:border-blue-400/40"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      LinkedIn
                    </div>
                    <div className="font-mono text-xs text-slate-500">
                      Prashant Vishwakarma
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </a>
            </div>
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-obsidian-900"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
                    <Award className="h-3 w-3" />
                    {cert.issuer}
                  </span>
                  <span className="text-[11px] font-medium text-slate-400">
                    {cert.tag}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">
                  {cert.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {cert.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Portfolio Photo Gallery (Ready for additional user photos) */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-obsidian-900">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <ImageIcon className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Portfolio Gallery
              </h3>
            </div>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              Click a photo to inspect full size
            </span>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {GALLERY_PHOTOS.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxPhoto(photo)}
                className="group overflow-hidden rounded-xl border border-slate-200 bg-slate-50 text-left transition-all hover:border-blue-500/40 dark:border-slate-800 dark:bg-obsidian-850"
              >
                <div className="h-44 w-full overflow-hidden bg-gradient-to-b from-slate-200 to-slate-100 dark:from-slate-800 dark:to-obsidian-900">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-3">
                  <div className="text-xs font-semibold text-slate-900 dark:text-white">
                    {photo.title}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                    {photo.caption}
                  </div>
                </div>
              </button>
            ))}

            {/* Clean placeholder slot indicating readiness for more attached photos */}
            <div className="flex h-full min-h-[14rem] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/50 p-5 text-center dark:border-slate-700 dark:bg-obsidian-850/40">
              <ImageIcon className="h-6 w-6 text-slate-400" />
              <p className="mt-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                Project Screenshots &amp; Photos Slot
              </p>
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                Add images to <code className="font-mono">public/images/projects/</code> and register them in <code className="font-mono">portfolioData.js</code>.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative max-w-xl overflow-hidden rounded-2xl border border-slate-700 bg-white p-3 dark:bg-obsidian-900"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close photo"
              className="absolute right-5 top-5 rounded-full bg-slate-900/70 p-1.5 text-white hover:bg-slate-900"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={lightboxPhoto.src}
              alt={lightboxPhoto.title}
              className="max-h-[75vh] w-full rounded-xl object-contain"
            />
            <div className="px-2 pb-1 pt-3">
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                {lightboxPhoto.title}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {lightboxPhoto.caption}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
