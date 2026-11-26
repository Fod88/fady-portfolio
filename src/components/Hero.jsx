import { useState } from 'react';
import { ArrowRight, Code2, Database, Layers, Server } from 'lucide-react';
import { profileConfig } from '../data/profile.js';

const CODE_TABS = [
  {
    id: 'routes',
    filename: 'appointments.routes.js',
    label: 'Express Router',
    lines: [
      { num: 1, text: "import { Router } from 'express';" },
      { num: 2, text: "import { protect } from '../middleware/auth.js';" },
      { num: 3, text: "import { bookSlot, listSlots } from '../controllers/booking.js';" },
      { num: 4, text: '' },
      { num: 5, text: 'const router = Router();' },
      { num: 6, text: '' },
      { num: 7, text: "router.get('/availability', listSlots);" },
      { num: 8, text: "router.post('/book', protect, bookSlot);" },
      { num: 9, text: '' },
      { num: 10, text: 'export default router;' },
    ],
  },
  {
    id: 'auth',
    filename: 'auth.middleware.js',
    label: 'JWT Guard',
    lines: [
      { num: 1, text: "import jwt from 'jsonwebtoken';" },
      { num: 2, text: '' },
      { num: 3, text: 'export function protect(req, res, next) {' },
      { num: 4, text: "  const header = req.headers.authorization || '';" },
      { num: 5, text: "  const token = header.startsWith('Bearer ') ? header.slice(7) : null;" },
      { num: 6, text: '  if (!token) {' },
      { num: 7, text: "    return res.status(401).json({ message: 'Unauthorized' });" },
      { num: 8, text: '  }' },
      { num: 9, text: '  req.user = jwt.verify(token, process.env.JWT_SECRET);' },
      { num: 10, text: '  return next();' },
      { num: 11, text: '}' },
    ],
  },
  {
    id: 'schema',
    filename: 'appointment.model.js',
    label: 'Mongoose Schema',
    lines: [
      { num: 1, text: "import mongoose from 'mongoose';" },
      { num: 2, text: '' },
      { num: 3, text: 'const appointmentSchema = new mongoose.Schema({' },
      { num: 4, text: "  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }," },
      { num: 5, text: "  doctorId:  { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true }," },
      { num: 6, text: '  scheduledAt: { type: Date, required: true },' },
      { num: 7, text: "  status: { type: String, enum: ['pending', 'confirmed', 'completed'], default: 'pending' }," },
      { num: 8, text: '}, { timestamps: true });' },
      { num: 9, text: '' },
      { num: 10, text: "export default mongoose.model('Appointment', appointmentSchema);" },
    ],
  },
];

const TECH_ICONS = {
  'Node.js': Server,
  'Express.js': Code2,
  React: Layers,
  MongoDB: Database,
};

export default function Hero() {
  const [activeTab, setActiveTab] = useState('routes');
  const currentTab = CODE_TABS.find((tab) => tab.id === activeTab) || CODE_TABS[0];

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8 lg:pt-20 lg:pb-28"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Typography & Actions */}
        <div className="hero-entrance lg:col-span-7">
          <p className="mb-3 text-sm font-medium tracking-wide text-blue-400">
            {profileConfig.heroGreeting}
          </p>

          <h1
            id="hero-heading"
            className="text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
          >
            {profileConfig.name}
          </h1>

          <p className="mt-4 text-xl font-semibold text-slate-200 sm:text-2xl">
            {profileConfig.title}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {profileConfig.heroDescription}
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-blue-500 active:scale-[0.98] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-700/80 bg-[#111824] px-6 py-2.5 text-sm font-semibold text-slate-100 whitespace-nowrap shrink-0 hover:border-blue-500/60 hover:bg-[#162030] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              Contact Me
            </a>
          </div>

          {/* Core Stack Architectural Strip */}
          <div className="mt-10 border-t border-slate-800/80 pt-6">
            <p className="mb-3 text-xs font-medium text-slate-400">
              Core Engineering Stack
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {profileConfig.heroHighlights.map((item) => {
                const Icon = TECH_ICONS[item.name] || Code2;
                return (
                  <div
                    key={item.name}
                    className="rounded-xl border border-slate-800/90 bg-[#111824]/90 px-3.5 py-3 transition-colors duration-150 hover:border-blue-500/40"
                  >
                    <div className="flex items-center gap-2 text-slate-100">
                      <Icon className="h-4 w-4 text-blue-400 shrink-0" aria-hidden="true" />
                      <span className="text-sm font-semibold whitespace-nowrap">
                        {item.name}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">{item.role}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Technical Code & Architecture Window */}
        <div className="hero-entrance-delayed lg:col-span-5">
          <div className="relative">
            {/* Restrained blue ambient backdrop glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-2xl bg-gradient-to-tr from-blue-600/15 via-blue-400/5 to-transparent blur-xl"
            />

            <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#101723] shadow-2xl shadow-black/40">
              {/* Window Top Bar */}
              <div className="flex items-center justify-between gap-3 border-b border-slate-800/90 bg-[#0d131d] px-4 py-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                </div>
                <span className="truncate font-mono text-xs text-slate-400">
                  {currentTab.filename}
                </span>
                <span className="font-mono text-[11px] text-blue-400 shrink-0">
                  JS
                </span>
              </div>

              {/* Interactive Module Tabs */}
              <div
                role="tablist"
                aria-label="Backend architecture modules"
                className="flex items-center gap-1 border-b border-slate-800/80 bg-[#0e1420] px-3 py-2 overflow-x-auto"
              >
                {CODE_TABS.map((tab) => {
                  const selected = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveTab(tab.id)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-500 ${
                        selected
                          ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30'
                          : 'text-slate-400 hover:text-slate-200 border border-transparent'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Code Preview Body */}
              <div className="overflow-x-auto px-4 py-4 font-mono text-[12.5px] leading-6">
                {currentTab.lines.map((line) => (
                  <div key={line.num} className="flex gap-4">
                    <span className="w-5 select-none text-right text-slate-600 tabular-nums shrink-0">
                      {line.num}
                    </span>
                    <pre className="text-slate-200 whitespace-pre">
                      <code>{line.text || ' '}</code>
                    </pre>
                  </div>
                ))}
              </div>

              {/* Request Architecture Flow Strip */}
              <div className="border-t border-slate-800/80 bg-[#0d131d] px-4 py-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400">
                  <span>React Client</span>
                  <span className="text-blue-500" aria-hidden="true">→</span>
                  <span>Express API</span>
                  <span className="text-blue-500" aria-hidden="true">→</span>
                  <span>JWT Auth</span>
                  <span className="text-blue-500" aria-hidden="true">→</span>
                  <span className="text-slate-200">MongoDB</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
