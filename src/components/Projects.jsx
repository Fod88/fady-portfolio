import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { projects } from '../data/projects.js';
import ProjectPreview from './ProjectPreview.jsx';
import ProjectModal from './ProjectModal.jsx';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [brokenImages, setBrokenImages] = useState({});

  const handleImageError = (projectId) => {
    setBrokenImages((prev) => ({ ...prev, [projectId]: true }));
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="reveal-section mx-auto max-w-6xl border-t border-slate-800/70 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-blue-400">03. Featured Projects</p>
        <h2
          id="projects-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl"
        >
          Selected Engineering Work
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">
          Practical backend and full-stack applications focused on clean API
          design, authentication, database modeling, and responsive user
          interfaces.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project) => {
          const hasGithub = Boolean(project.githubUrl);
          const hasLive = Boolean(project.liveUrl);
          const showRealCover =
            Boolean(project.coverImage) && !brokenImages[project.id];

          return (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#111824] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/45"
            >
              {/* Visual Preview Frame (Real Screenshot or Fallback Diagram) */}
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                aria-label={`Open ${project.title} project details`}
                className="relative block h-56 w-full overflow-hidden border-b border-slate-800 bg-[#0c1320] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-blue-500"
              >
                {showRealCover ? (
                  <>
                    <img
                      src={project.coverImage}
                      alt={`${project.title} — ${project.subtitle} preview`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() => handleImageError(project.id)}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#111824]/85 via-[#111824]/25 to-transparent"
                    />
                  </>
                ) : (
                  <ProjectPreview type={project.id} name={project.title} />
                )}
              </button>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs text-blue-400">
                        {project.category}
                      </p>
                      <h3 className="mt-1 text-xl font-bold text-slate-50">
                        {project.title}
                      </h3>
                      <p className="text-xs font-medium text-slate-400">
                        {project.subtitle}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-slate-800 bg-[#0d131d] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-blue-500/50 hover:text-blue-400 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-500"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-800/80 pt-4">
                  {/* Unboxed monospace metadata list */}
                  <p className="font-mono text-xs leading-relaxed text-slate-400">
                    {project.technologies.join(' · ')}
                  </p>

                  {/* Action Buttons */}
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    {hasGithub ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700 bg-[#162030] px-4 py-2 text-xs font-semibold text-slate-100 whitespace-nowrap shrink-0 hover:border-blue-500/60 hover:text-white transition-colors"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        title="Repository link not provided yet — update src/data/projects.js"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-800 bg-[#0d131d] px-4 py-2 text-xs font-medium text-slate-500 whitespace-nowrap shrink-0 cursor-not-allowed"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        <span>GitHub Pending</span>
                      </button>
                    )}

                    {hasLive ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-blue-500 transition-colors"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        title="Live demo not available yet — update src/data/projects.js"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-800 bg-[#0d131d] px-4 py-2 text-xs font-medium text-slate-500 whitespace-nowrap shrink-0 cursor-not-allowed"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        <span>Demo Unavailable</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
