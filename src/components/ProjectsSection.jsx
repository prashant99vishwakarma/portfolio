import { useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Film,
  Github,
  Images,
  Layers,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

const CATEGORIES = ['All', 'Full-Stack', 'AI / ML', 'Frontend'];

function ProjectVisualPreview({ project }) {
  // If user attaches photos in portfolioData.js, show the first photo cleanly
  if (project.photos && project.photos.length > 0) {
    return (
      <div className="relative h-48 w-full overflow-hidden border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-obsidian-950">
        <img
          src={project.photos[0].src}
          alt={project.photos[0].alt || project.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur-sm">
          <Images className="h-3 w-3" />
          {project.photos.length} {project.photos.length === 1 ? 'Photo' : 'Photos'}
        </span>
      </div>
    );
  }

  // Otherwise render a crisp interactive architectural preview card
  if (project.previewType === 'diabetes') {
    return (
      <div className="relative flex h-48 w-full flex-col justify-between overflow-hidden border-b border-slate-200 bg-gradient-to-br from-slate-900 via-obsidian-900 to-slate-950 p-4 text-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-blue-500/15 px-2 py-0.5 font-mono text-[11px] text-blue-300">
            <Activity className="h-3 w-3" />
            ML Risk Service · Flask + Express
          </span>
          <span className="font-mono text-[11px] text-slate-400">Recharts UI</span>
        </div>

        {/* Mini Service Flow */}
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-lg border border-slate-700/80 bg-slate-800/60 p-2">
            <div className="font-mono text-[10px] text-slate-400">Frontend</div>
            <div className="mt-0.5 text-xs font-semibold text-white">React + Vite</div>
          </div>
          <div className="rounded-lg border border-blue-500/40 bg-blue-500/10 p-2">
            <div className="font-mono text-[10px] text-blue-300">REST Layer</div>
            <div className="mt-0.5 text-xs font-semibold text-white">Node / Express</div>
          </div>
          <div className="rounded-lg border border-slate-700/80 bg-slate-800/60 p-2">
            <div className="font-mono text-[10px] text-slate-400">ML Microservice</div>
            <div className="mt-0.5 text-xs font-semibold text-white">Python Flask</div>
          </div>
        </div>

        {/* Mini Stats Strip */}
        <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-1.5 font-mono text-[11px] text-slate-300">
          <span>Model: Isolated Endpoint</span>
          <span className="text-blue-400">History: localStorage</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-48 w-full flex-col justify-between overflow-hidden border-b border-slate-200 bg-gradient-to-br from-slate-900 via-obsidian-900 to-slate-950 p-4 text-slate-100 dark:border-slate-800">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-md bg-blue-500/15 px-2 py-0.5 font-mono text-[11px] text-blue-300">
          <Film className="h-3 w-3" />
          TMDB REST API · Recommendations
        </span>
        <span className="font-mono text-[11px] text-slate-400">Sole Developer</span>
      </div>

      {/* Mini UI Mockup */}
      <div className="grid grid-cols-3 gap-2">
        {['Trending', 'Genre Filter', 'Similarity'].map((tag, idx) => (
          <div
            key={tag}
            className="rounded-lg border border-slate-700/80 bg-slate-800/60 p-2.5"
          >
            <div className="h-1.5 w-8 rounded-full bg-blue-400/70" />
            <div className="mt-2 text-xs font-semibold text-white">{tag}</div>
            <div className="mt-0.5 font-mono text-[10px] text-slate-400">
              {idx === 0 ? 'Live Search' : idx === 1 ? 'Year / Rating' : 'Content Rank'}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-1.5 font-mono text-[11px] text-slate-300">
        <span>Zero-Auth Watchlist</span>
        <span className="text-blue-400">Persistent localStorage</span>
      </div>
    </div>
  );
}

export default function ProjectsSection({ activeSkillFilter, onClearSkillFilter }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
  const [photoIndex, setPhotoIndex] = useState(0);

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesCategory =
      selectedCategory === 'All' || project.categories.includes(selectedCategory);
    const matchesSkill =
      !activeSkillFilter ||
      project.tech.some((t) => t.toLowerCase() === activeSkillFilter.toLowerCase());
    return matchesCategory && matchesSkill;
  });

  const openModal = (project) => {
    setActiveProject(project);
    setPhotoIndex(0);
  };

  return (
    <section
      id="projects"
      className="border-y border-slate-200/80 bg-slate-50/70 py-16 dark:border-slate-800/70 dark:bg-obsidian-900/40 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              Projects
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Featured Engineering Builds
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              End-to-end applications built with modular APIs, responsive React interfaces, and applied ML. Click any project to inspect its system architecture.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {activeSkillFilter && (
              <button
                type="button"
                onClick={onClearSkillFilter}
                className="inline-flex items-center gap-1.5 rounded-lg border border-blue-600/30 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:border-blue-400/30 dark:bg-blue-500/10 dark:text-blue-300"
              >
                Skill: {activeSkillFilter}
                <X className="h-3.5 w-3.5" />
              </button>
            )}

            <div className="flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-obsidian-900">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    selectedCategory === cat
                      ? 'bg-blue-600 text-white shadow-sm dark:bg-blue-500'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Project Cards Grid */}
        {filteredProjects.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-obsidian-900">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              No projects match the current filter combination.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                if (onClearSkillFilter) onClearSkillFilter();
              }}
              className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-md dark:border-slate-800 dark:bg-obsidian-900 dark:hover:border-blue-400/40"
              >
                <ProjectVisualPreview project={project} />

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
                          {project.role}
                        </span>
                        {project.date && (
                          <span className="font-mono text-xs text-slate-400">
                            · {project.date}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 7).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-800 dark:bg-obsidian-850 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 7 && (
                      <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-500 dark:border-slate-800 dark:bg-obsidian-850">
                        +{project.tech.length - 7} more
                      </span>
                    )}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => openModal(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      Architecture &amp; Details
                    </button>

                    <div className="flex items-center gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-obsidian-800"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Project Detail & Architecture Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-obsidian-900 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  {activeProject.role} {activeProject.date ? `· ${activeProject.date}` : ''}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {activeProject.title}
                </h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {activeProject.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close modal"
                className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Project Photo Carousel if photos are provided */}
            {activeProject.photos && activeProject.photos.length > 0 && (
              <div className="relative mt-6 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-obsidian-950">
                <img
                  src={activeProject.photos[photoIndex].src}
                  alt={activeProject.photos[photoIndex].alt || activeProject.title}
                  className="max-h-72 w-full object-contain"
                />
                {activeProject.photos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setPhotoIndex(
                          (photoIndex - 1 + activeProject.photos.length) %
                            activeProject.photos.length
                        )
                      }
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-slate-900/70 p-1.5 text-white hover:bg-slate-900"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setPhotoIndex((photoIndex + 1) % activeProject.photos.length)
                      }
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-slate-900/70 p-1.5 text-white hover:bg-slate-900"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>
            )}

            {/* System Architecture Grid */}
            <div className="mt-6">
              <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <Code2 className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                System Architecture
              </h4>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {activeProject.architecture.map((node) => (
                  <div
                    key={node.layer}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-obsidian-850"
                  >
                    <div className="font-mono text-[11px] font-semibold uppercase text-blue-600 dark:text-blue-400">
                      {node.layer}
                    </div>
                    <div className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">
                      {node.stack}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Engineering Contributions */}
            <div className="mt-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Key Contributions
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                {activeProject.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Full Tech Stack */}
            <div className="mt-6 flex flex-wrap gap-1.5">
              {activeProject.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-700 dark:bg-obsidian-850 dark:text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-obsidian-800"
              >
                Close
              </button>
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                <Github className="h-3.5 w-3.5" />
                View on GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
