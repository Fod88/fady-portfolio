import { profileConfig } from '../data/profile.js';

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="reveal-section mx-auto max-w-6xl border-t border-slate-800/70 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Narrative Column */}
        <div className="lg:col-span-7">
          <p className="text-sm font-medium text-blue-400">01. About Me</p>
          <h2
            id="about-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl"
          >
            Engineering practical backend systems and reliable web applications.
          </h2>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-300">
            {profileConfig.about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Right Structured Profile Summary */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-800 bg-[#111824] p-6">
            <h3 className="text-sm font-semibold text-slate-100">
              Developer Profile
            </h3>
            <dl className="mt-5 divide-y divide-slate-800/80">
              {profileConfig.about.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-col gap-1 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <dt className="text-xs font-medium text-slate-400 shrink-0">
                    {fact.label}
                  </dt>
                  <dd className="text-sm font-medium text-slate-100 tabular-nums sm:text-right">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
