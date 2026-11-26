import { useState } from 'react';
import { skillCategories } from '../data/skills.js';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="reveal-section mx-auto max-w-6xl border-t border-slate-800/70 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium text-blue-400">
            02. Skills &amp; Technologies
          </p>
          <h2
            id="skills-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl"
          >
            Technical Stack
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Core technologies and tools I use to design APIs, model databases, and
            build responsive full-stack web applications.
          </p>
        </div>

        {/* Interactive Category Filter */}
        <div
          role="group"
          aria-label="Filter skills by category"
          className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-800 bg-[#111824] p-1"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-500 ${
              selectedCategory === 'all'
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            All
          </button>
          {skillCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelectedCategory(category.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-500 ${
                selectedCategory === category.id
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Categorized Skills Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleCategories.map((category) => (
          <article
            key={category.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#111824] p-6 transition-colors duration-200 hover:border-blue-500/40"
          >
            <div>
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-lg font-semibold text-slate-100">
                  {category.name}
                </h3>
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  {category.items.length} skills
                </span>
              </div>
              <p className="mt-1.5 text-sm text-slate-400">
                {category.description}
              </p>

              <ul className="mt-5 divide-y divide-slate-800/80 border-t border-slate-800/80">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center justify-between py-2.5 text-sm font-medium text-slate-200"
                  >
                    <span>{skill}</span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-xs text-blue-400/70"
                    >
                      —
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
