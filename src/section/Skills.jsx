import { skills } from "@/data/skills";

export const Skills = () => (
  <section
    id="skills"
    className="scroll-mt-24 bg-white/[0.02] px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
  >
    <div className="mx-auto max-w-7xl">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
          My skills
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Technologies I work with
        </h2>
        <p className="mt-4 leading-7 text-white/65">
          A snapshot of the technologies I’m learning and using in my projects.
        </p>
      </div>

      <div className="glass mt-8 rounded-3xl p-6 sm:p-8 lg:p-10">
        <div className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map(({ name, percent, color, Icon }) => (
            <div key={name}>
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <Icon
                    aria-hidden="true"
                    className="shrink-0"
                    size={22}
                    style={{ color }}
                  />
                  <h3 className="truncate text-sm font-medium text-white sm:text-base">
                    {name}
                  </h3>
                </div>
                <span className="shrink-0 text-sm text-white/70">
                  {percent}%
                </span>
              </div>
              <div
                className="mt-3 h-2 overflow-hidden rounded-full bg-white/10"
                role="progressbar"
                aria-label={`${name} proficiency`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percent}
              >
                <div
                  className="h-full rounded-full bg-primary transition-[width] duration-700"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
