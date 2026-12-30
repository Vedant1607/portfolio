const contactLinks = [
  { label: "Email", value: "Contact details coming soon", available: false },
  { label: "LinkedIn", value: "Profile link coming soon", available: false },
  {
    label: "GitHub",
    value: "github.com/Vedant1607",
    href: "https://github.com/Vedant1607",
    available: true,
  },
];

export function ContactSection() {
  return (
    <section
      id="resume"
      aria-labelledby="resume-title"
      className="scroll-mt-24 px-6 py-20 sm:px-10 sm:py-24 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <p className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-cyan-300">
          <span aria-hidden="true" className="h-px w-8 bg-cyan-300" />
          04 / Transmission
        </p>
        <div className="mt-5 max-w-3xl">
          <h2
            id="resume-title"
            className="text-4xl font-semibold tracking-[-0.055em] text-slate-50 sm:text-5xl"
          >
            LET&apos;S BUILD SOMETHING USEFUL.
          </h2>
          <p className="mt-5 max-w-2xl leading-7 text-slate-400 sm:text-lg">
            You&apos;ve seen the work. The next step is a conversation—or a closer
            look at my résumé. Both contact details and the résumé file are being
            prepared for this portfolio.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <section
            aria-labelledby="resume-panel-title"
            className="border border-violet-300/25 bg-white/[0.015] p-6 sm:p-7"
          >
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-violet-300">
              Document / 01
            </p>
            <h3
              id="resume-panel-title"
              className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-slate-100"
            >
              RESUME
            </h3>
            <p className="mt-3 max-w-md leading-6 text-slate-400">
              A concise overview of experience, technical strengths, and selected
              work will be available here soon.
            </p>
            <button
              type="button"
              disabled
              aria-describedby="resume-unavailable"
              className="mt-6 cursor-not-allowed border border-white/10 px-3 py-2 font-mono text-xs font-medium uppercase tracking-[0.12em] text-slate-500 disabled:opacity-80"
            >
              Resume file coming soon
            </button>
            <p id="resume-unavailable" className="mt-2 text-xs text-slate-500">
              Temporary: the résumé file has not been added yet.
            </p>
          </section>

          <section
            aria-labelledby="contact-panel-title"
            className="border border-cyan-300/20 bg-white/[0.015] p-6 sm:p-7"
          >
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-300">
              Open channel / 02
            </p>
            <h3
              id="contact-panel-title"
              className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-slate-100"
            >
              CONTACT
            </h3>
            <ul className="mt-4 divide-y divide-white/10">
              {contactLinks.map((contact) => (
                <li
                  key={contact.label}
                  className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3"
                >
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-slate-300">
                    {contact.label}
                  </span>
                  {contact.available && contact.href ? (
                    <a
                      href={contact.href}
                      target="_blank"
                      rel="noreferrer"
                      className="break-all text-sm text-cyan-200 underline decoration-cyan-300/40 underline-offset-4 transition-colors hover:text-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
                    >
                      {contact.value}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className="text-right text-sm text-slate-500">
                      {contact.value}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <footer className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
            Vedant Sinha / Developer Portfolio
          </p>
          <p className="max-w-xl leading-6 sm:text-right">
            Curious enough to explore new systems. Stubborn enough to keep
            building when they break.
          </p>
        </footer>
      </div>
    </section>
  );
}
