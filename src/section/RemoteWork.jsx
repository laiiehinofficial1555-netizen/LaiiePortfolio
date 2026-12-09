import { ArrowUpRight, Globe2 } from "lucide-react";

export const RemoteWork = () => (
  <section
    id="RemoteWork"
    className="scroll-mt-24 bg-white/[0.02] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 cursor-pointer"
  >
    <div className="mx-auto max-w-7xl">
      <div className="glass flex flex-col gap-7 rounded-3xl p-7 sm:p-10 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Globe2 aria-hidden="true" size={25} />
          </div>
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Remote work
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
             <span className="text-[26px]"> Open to remote opportunities</span>
          </h2>
          <p className="mt-4 leading-8 text-white/70">
            I’m currently studying Information Technology and welcome remote
            opportunities and freelance project management work.
          </p>
        </div>
        <a
          href="https://t.me/iehhh13"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-background transition hover:bg-primary/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Contact me <ArrowUpRight aria-hidden="true" size={18} />
        </a>
      </div>
    </div>
  </section>
);
