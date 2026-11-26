import { useState } from 'react';
import { Check, Copy, ExternalLink, Github, Linkedin, Mail, Send } from 'lucide-react';
import { profileConfig } from '../data/profile.js';

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errorText, setErrorText] = useState('');
  const [actionInfo, setActionInfo] = useState('');

  const { contact } = profileConfig;
  const hasEmail = Boolean(contact.email);
  const hasGithub = Boolean(contact.githubUrl);
  const hasLinkedin = Boolean(contact.linkedinUrl);

  const handleCopyEmail = async () => {
    if (!hasEmail) return;
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setErrorText('Clipboard access is blocked. Please copy the email address manually.');
    }
  };

  const buildFormattedBody = () => {
    const cleanName = senderName.trim();
    const cleanMessage = message.trim();
    return cleanName ? `Name: ${cleanName}\n\n${cleanMessage}` : cleanMessage;
  };

  const buildMailtoUrl = () => {
    const cleanSubject =
      subject.trim() ||
      (senderName.trim()
        ? `Portfolio Inquiry from ${senderName.trim()}`
        : 'Portfolio Inquiry');
    const encodedSubject = encodeURIComponent(cleanSubject);
    const encodedBody = encodeURIComponent(buildFormattedBody());
    return `mailto:${contact.email}?subject=${encodedSubject}&body=${encodedBody}`;
  };

  const handleMailtoSubmit = (event) => {
    event.preventDefault();
    setActionInfo('');

    if (!message.trim()) {
      setErrorText('Please enter a message before opening your email app.');
      return;
    }

    if (!hasEmail) {
      setErrorText('Contact email is not configured yet.');
      return;
    }

    setErrorText('');
    const mailtoUrl = buildMailtoUrl();
    window.location.href = mailtoUrl;
    setActionInfo('Launching your email client with the drafted message.');
  };

  const handleCopyFormattedMessage = async () => {
    setActionInfo('');

    if (!message.trim()) {
      setErrorText('Please enter a message before copying.');
      return;
    }

    setErrorText('');
    const cleanSubject = subject.trim() || 'Portfolio Inquiry';
    const fullText = `To: ${contact.email}\nSubject: ${cleanSubject}\n\n${buildFormattedBody()}`;

    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedMessage(true);
      setActionInfo('Formatted message copied to clipboard.');
      setTimeout(() => setCopiedMessage(false), 2200);
    } catch {
      setErrorText('Clipboard access is unavailable in this browser.');
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="reveal-section mx-auto max-w-6xl border-t border-slate-800/70 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: CTA & Real Contact Channels */}
        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-blue-400">05. Contact</p>
          <h2
            id="contact-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl"
          >
            {contact.ctaHeading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {contact.ctaSubtext}
          </p>

          <div className="mt-8 space-y-4">
            {/* Email Card */}
            <div className="rounded-2xl border border-slate-800 bg-[#111824] p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#0b0f17] text-blue-400 shrink-0">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-400">Email</p>
                    {hasEmail ? (
                      <a
                        href={`mailto:${contact.email}`}
                        className="block truncate font-mono text-sm text-slate-100 hover:text-blue-400 transition-colors"
                      >
                        {contact.email}
                      </a>
                    ) : (
                      <p className="text-sm text-slate-500">Not configured</p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  disabled={!hasEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700 bg-[#162030] px-3 py-1.5 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 hover:border-blue-500/60 hover:text-white transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* GitHub Card */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-[#111824] p-5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#0b0f17] text-blue-400 shrink-0">
                  <Github className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-400">GitHub</p>
                  <p className="truncate font-mono text-sm text-slate-200">
                    {contact.githubDisplay || 'Not configured'}
                  </p>
                </div>
              </div>

              {hasGithub ? (
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700 bg-[#162030] px-3.5 py-1.5 text-xs font-medium text-slate-100 whitespace-nowrap shrink-0 hover:border-blue-500/60 transition-colors"
                >
                  <span>Visit</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0d131d] px-3.5 py-1.5 text-xs font-medium text-slate-500 whitespace-nowrap shrink-0 cursor-not-allowed"
                >
                  <span>Unavailable</span>
                </button>
              )}
            </div>

            {/* LinkedIn Card */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-[#111824] p-5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#0b0f17] text-blue-400 shrink-0">
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-400">LinkedIn</p>
                  <p className="truncate font-mono text-sm text-slate-200">
                    {contact.linkedinDisplay || 'Not configured'}
                  </p>
                </div>
              </div>

              {hasLinkedin ? (
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700 bg-[#162030] px-3.5 py-1.5 text-xs font-medium text-slate-100 whitespace-nowrap shrink-0 hover:border-blue-500/60 transition-colors"
                >
                  <span>Visit</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0d131d] px-3.5 py-1.5 text-xs font-medium text-slate-500 whitespace-nowrap shrink-0 cursor-not-allowed"
                >
                  <span>Unavailable</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Email Draft Composer */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleMailtoSubmit}
            noValidate
            className="rounded-2xl border border-slate-800 bg-[#111824] p-6 sm:p-8"
          >
            <h3 className="text-lg font-semibold text-slate-50">
              Send a Direct Inquiry
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Draft your inquiry below to open it in your email application or copy the formatted message.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-slate-300"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={senderName}
                  onChange={(event) => setSenderName(event.target.value)}
                  placeholder="Recruiter or client name"
                  className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#0b0f17] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                  placeholder="Internship, Junior Role, or Project"
                  className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#0b0f17] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-slate-300"
              >
                Message <span className="text-blue-400">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                aria-invalid={Boolean(errorText)}
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value);
                  if (errorText) setErrorText('');
                  if (actionInfo) setActionInfo('');
                }}
                placeholder="Tell me about your team, role, or project requirements..."
                className={`mt-1.5 w-full rounded-lg border bg-[#0b0f17] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none ${
                  errorText
                    ? 'border-rose-500/80 focus:border-rose-400'
                    : 'border-slate-800 focus:border-blue-500'
                }`}
              />
            </div>

            {errorText && (
              <p role="alert" className="mt-3 text-xs font-medium text-rose-400">
                {errorText}
              </p>
            )}

            {actionInfo && (
              <p role="status" className="mt-3 text-xs font-medium text-blue-400">
                {actionInfo}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-blue-500 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Open in Email App</span>
              </button>

              <button
                type="button"
                onClick={handleCopyFormattedMessage}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 bg-[#162030] px-5 py-2.5 text-sm font-medium text-slate-200 whitespace-nowrap shrink-0 hover:border-blue-500/60 hover:text-white transition-colors cursor-pointer"
              >
                {copiedMessage ? (
                  <>
                    <Check className="h-4 w-4 text-blue-400" aria-hidden="true" />
                    <span>Message Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Message</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
