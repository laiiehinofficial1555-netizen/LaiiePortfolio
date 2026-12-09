import { GraduationCap } from "lucide-react";

const education = [
  { level: "Primary School", years: "2014–2019" },
  { level: "Secondary School", years: "2019–2022" },
  { level: "High School", years: "2022–2025" },
  {
    level: "University",
    years: "2025–Present",
    school: "Build Bright University",
    program: "Information Technology · Year 2, Semester 2",
  },
];

export const Education = () => (
  <section
    id="education"
    className="scroll-mt-24 bg-white/[0.02] px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
  >
    <div className="mx-auto max-w-7xl">
      <div className="glass w-full rounded-[10px] p-6 sm:p-10">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-primary/60 text-primary">
            <GraduationCap aria-hidden="true" size={28} />
          </div>
          <div className="flex min-w-0 flex-1 items-center gap-4">
            <h2 className=" uppercase tracking-[0.12em] text-white sm:text-2xl font-bold">
              Education
            </h2>
            <div className="relative hidden h-px flex-1 bg-primary/50 sm:block">
              <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-primary" />
            </div>
          </div>
        </div>

        <div className="ml-4 mt-7 border-l border-primary/40 pl-10">
          {education.map(({ level, years, school, program }) => (
            <article key={level} className="relative pb-5 last:pb-0">
              <span
                className="absolute -left-[2.875rem] top-1.5 h-3 w-3 rounded-full bg-primary ring-4 ring-background"
                aria-hidden="true"
              />
              <p className="font-semibold text-primary">{years}</p>
              <h3 className="mt-1 text-lg font-semibold text-white">{level}</h3>
              {school && <p className="mt-1 text-white/70">{school}</p>}
              {program && (
                <p className="mt-1 text-sm text-white/55">{program}</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  </section>
);
