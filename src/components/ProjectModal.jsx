import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, ExternalLink, Github, X } from 'lucide-react';
import ProjectPreview from './ProjectPreview.jsx';

export default function ProjectModal({ project, onClose }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [failedSlides, setFailedSlides] = useState({});
  const bodyRef = useRef(null);

  useEffect(() => {
    setActiveSlide(0);
    setFailedSlides({});
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [project]);

  useEffect(() => {
    if (!project) return undefined;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (project.screenshots?.length > 1) {
        if (event.key === 'ArrowRight') {
          setActiveSlide((prev) => (prev + 1) % project.screenshots.length);
        } else if (event.key === 'ArrowLeft') {
          setActiveSlide(
            (prev) =>
              (prev - 1 + project.screenshots.length) % project.screenshots.length
          );
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasGithub = Boolean(project.githubUrl);
  const hasLive = Boolean(project.liveUrl);
  const screenshots = project.screenshots || [];
  const currentScreenshot = screenshots[activeSlide];
  const hasValidScreenshot =
    Boolean(currentScreenshot?.src) && !failedSlides[activeSlide];

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[85vh] w-[92vw] max-w-[900px] flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#111824] shadow-2xl shadow-black/60"
      >
        {/* Fixed Modal Header */}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-slate-800/90 bg-[#111824] px-4 py-4 sm:px-7 sm:py-5">
          <div className="min-w-0">
            <p className="font-mono text-xs text-blue-400">{project.category}</p>
            <h3
              id="modal-project-title"
              className="mt-1 text-xl font-bold text-slate-50 sm:text-2xl"
            >
              {project.title}
            </h3>
            <p className="mt-0.5 text-xs text-slate-400 sm:text-sm">
              {project.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#0b0f17] text-slate-300 hover:border-slate-700 hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-500"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Internally Scrollable Modal Body */}
        <div
          ref={bodyRef}
          className="modal-scrollbar min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-4 py-5 sm:px-7 sm:py-6"
        >
          {/* Compact Screenshot / Visual Preview Gallery */}
          <div className="w-full">
            <div className="relative h-48 w-full overflow-hidden rounded-xl border border-slate-800 bg-[#0c1320] sm:h-64 md:h-72">
              {hasValidScreenshot ? (
                <img
                  src={currentScreenshot.src}
                  alt={currentScreenshot.caption || `${project.title} screenshot`}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedSlides((prev) => ({ ...prev, [activeSlide]: true }))
                  }
                  className="h-full w-full object-contain bg-[#0c1320]"
                />
              ) : (
                <ProjectPreview type={project.id} name={project.title} />
              )}

              {screenshots.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSlide(
                        (prev) => (prev - 1 + screenshots.length) % screenshots.length
                      )
                    }
                    aria-label="Previous screenshot"
                    className="absolute top-1/2 left-2.5 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-[#0b0f17]/85 text-slate-100 hover:border-blue-500 hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSlide((prev) => (prev + 1) % screenshots.length)
                    }
                    aria-label="Next screenshot"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-[#0b0f17]/85 text-slate-100 hover:border-blue-500 hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {screenshots.length > 0 ? (
              <div className="mt-3 w-full">
                <div className="flex items-center justify-between gap-4 text-xs text-slate-400">
                  <span className="truncate">{currentScreenshot?.caption}</span>
                  <span className="font-mono tabular-nums shrink-0">
                    {activeSlide + 1} / {screenshots.length}
                  </span>
                </div>

                {screenshots.length > 1 && (
                  <div className="modal-scrollbar mt-2.5 flex w-full items-center gap-2 overflow-x-auto pb-1.5">
                    {screenshots.map((shot, idx) => (
                      <button
                        key={shot.src}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        aria-label={`View screenshot ${idx + 1}: ${shot.caption}`}
                        className={`h-11 w-16 sm:h-12 sm:w-20 shrink-0 overflow-hidden rounded-md border transition-all cursor-pointer ${
                          idx === activeSlide
                            ? 'border-blue-500 ring-1 ring-blue-500/60 opacity-100'
                            : 'border-slate-800 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={shot.src}
                          alt=""
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <p className="mt-2.5 text-xs text-slate-400">
                Project screenshots are not added yet. Add screenshot files in{' '}
                <code className="text-blue-400">src/data/projectImages.js</code>.
              </p>
            )}
          </div>

          {/* Project Details Below Gallery */}
          <div className="mt-6 space-y-6">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Overview
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-200 sm:text-base">
                {project.detailedDescription}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Main Features
              </h4>
              <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-200">
                {project.features.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0d131d] p-4 sm:p-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                My Contribution
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                {project.contribution}
              </p>
            </div>

            <div className="border-t border-slate-800/80 pt-4">
              <p className="text-xs font-medium text-slate-400">
                Technologies Used
              </p>
              <p className="mt-1.5 font-mono text-xs leading-relaxed text-slate-200">
                {project.technologies.join(' · ')}
              </p>
            </div>
          </div>
        </div>

        {/* Fixed Modal Footer with Project Links */}
        <div className="flex shrink-0 flex-wrap items-center gap-3 border-t border-slate-800/90 bg-[#0d131d] px-4 py-3.5 sm:px-7 sm:py-4">
          {hasGithub ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700 bg-[#162030] px-4 py-2 text-xs font-semibold text-slate-100 whitespace-nowrap shrink-0 hover:border-blue-500/60 hover:text-white transition-colors sm:text-sm"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub Repository</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              title="Add githubUrl in src/data/projects.js"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-800 bg-[#111824] px-4 py-2 text-xs font-medium text-slate-500 whitespace-nowrap shrink-0 cursor-not-allowed sm:text-sm"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub Link Pending</span>
            </button>
          )}

          {hasLive ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-blue-500 transition-colors sm:text-sm"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              title="Add liveUrl in src/data/projects.js when deployed"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-800 bg-[#111824] px-4 py-2 text-xs font-medium text-slate-500 whitespace-nowrap shrink-0 cursor-not-allowed sm:text-sm"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Live Demo Unavailable</span>
            </button>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
