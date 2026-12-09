import { ArrowUpRight } from "lucide-react";

export const Contact = () => (
  <section
    id="contact"
    className="scroll-mt-24 px-4 pb-10 pt-12 sm:px-6 sm:pb-12 sm:pt-16 lg:px-8"
  >
    <div className="mx-auto max-w-7xl">
      <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/15 via-surface to-surface p-7 sm:p-12 lg:p-16">
        <div
          className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Get in touch
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            <span className="text-[26px]"> Let’s talk about your next project.</span>
          </h2>
          <p className="mt-4 leading-8 text-white/70">
            I’m open to remote opportunities and freelance project management
            work. Message me on Telegram and let’s connect.
          </p>
          <a
            href="https://t.me/iehhh13"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-background transition hover:bg-primary/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span>Message me on Telegram</span>
            <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        </div>
      </div>

      <footer className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-4 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Laiie Hin</p>
        <p>Information Technology Student · Build Bright University</p>
      </footer>
    </div>
  </section>
);
