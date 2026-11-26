import { useState } from 'react';
import { Award, ExternalLink, FileText, GraduationCap } from 'lucide-react';
import { profileConfig } from '../data/profile.js';
import { certificates } from '../data/certificates.js';

const CERT_CATEGORIES = ['All', 'Backend', 'Frontend', 'Other'];

export default function Education() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleCertificates =
    selectedCategory === 'All'
      ? certificates
      : certificates.filter((cert) => cert.category === selectedCategory);

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="reveal-section mx-auto max-w-6xl border-t border-slate-800/70 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-blue-400">
          04. Education &amp; Certificates
        </p>
        <h2
          id="education-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl"
        >
          Academic Background &amp; Certifications
        </h2>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Academic Degree Column */}
        <div className="lg:col-span-5">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-200">
            <GraduationCap className="h-4 w-4 text-blue-400" aria-hidden="true" />
            <span>University Education</span>
          </div>

          <div className="mt-4 space-y-4">
            {profileConfig.education.map((edu) => (
              <article
                key={edu.id}
                className="rounded-2xl border border-slate-800 bg-[#111824] p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-slate-50">
                    {edu.institution}
                  </h3>
                  <span className="font-mono text-xs text-blue-400 tabular-nums">
                    Expected Graduation: {edu.expectedGraduation}
                  </span>
                </div>

                <p className="mt-2 text-sm font-medium text-slate-200">
                  {edu.faculty}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-slate-800/80 pt-4 text-xs text-slate-400 tabular-nums">
                  <span>Major: {edu.program}</span>
                  <span aria-hidden="true">·</span>
                  <span>{edu.level}</span>
                  {edu.gpa && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>GPA: {edu.gpa}</span>
                    </>
                  )}
                </div>

                {edu.coursework && edu.coursework.length > 0 && (
                  <div className="mt-5 border-t border-slate-800/80 pt-4">
                    <p className="text-xs font-medium text-slate-400">
                      Relevant Coursework
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {edu.coursework.join(' · ')}
                    </p>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>

        {/* Certificates & Courses Column */}
        <div className="lg:col-span-7">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-200">
              <Award className="h-4 w-4 text-blue-400" aria-hidden="true" />
              <span>Certificates &amp; Diplomas</span>
            </div>

            <div
              role="group"
              aria-label="Filter certificates by category"
              className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-[#111824] p-1 self-start sm:self-auto"
            >
              {CERT_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {visibleCertificates.map((cert) => (
              <article
                key={cert.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#111824] p-5 transition-colors duration-200 hover:border-blue-500/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span className="font-mono text-blue-400">{cert.category}</span>
                    {cert.date && (
                      <span className="font-mono tabular-nums">{cert.date}</span>
                    )}
                  </div>

                  <h3 className="mt-2 text-base font-bold text-slate-50">
                    {cert.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-300">
                    {cert.organization}
                  </p>

                  {cert.details && (
                    <p className="mt-2 font-mono text-[11px] text-slate-400 tabular-nums">
                      {cert.details}
                    </p>
                  )}

                  <p className="mt-3 text-xs leading-relaxed text-slate-400">
                    {cert.summary}
                  </p>
                </div>

                {(cert.pdfPath || cert.verificationUrl) && (
                  <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-slate-800/80 pt-3.5">
                    {cert.pdfPath && (
                      <a
                        href={cert.pdfPath}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-700 bg-[#162030] px-3 py-1.5 text-xs font-medium text-slate-100 whitespace-nowrap shrink-0 hover:border-blue-500/60 transition-colors"
                      >
                        <FileText className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                        <span>View PDF</span>
                      </a>
                    )}

                    {cert.verificationUrl && (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0d131d] px-3 py-1.5 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 hover:border-blue-500/60 hover:text-white transition-colors"
                      >
                        <ExternalLink className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                        <span>Verify</span>
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
