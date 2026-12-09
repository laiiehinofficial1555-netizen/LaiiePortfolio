import {
  BriefcaseBusiness,
  CheckSquare,
  CreditCard,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

const projectExperience = [
  {
    title: "Loan Banking Management",
    type: "Academic project",
    Icon: CreditCard,
  },
  {
    title: "Loma E-commerce",
    type: "Academic project",
    Icon: ShoppingBag,
  },
  {
    title: "SKIN1004 E-commerce",
    type: "Academic project",
    Icon: Sparkles,
  },
  {
    title: "Django Task Management System",
    type: "Academic project",
    Icon: CheckSquare,
  },
];

export const Experience = () => (
  <section
    id="experience"
    className="scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 cursor-pointer"
  >
    <div className="mx-auto max-w-7xl">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
        Experience
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        <span className="text-[25px]">Professional & project experience</span>
      </h2>
      <p className="mt-4 max-w-2xl leading-8 text-white/65">
        IT support work and academic projects from my learning journey.
      </p>

      <article className="glass mt-7 flex flex-wrap items-center gap-4 rounded-2xl p-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <BriefcaseBusiness aria-hidden="true" size={22} />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-white">IT Support</h3>
          <p className="mt-1 text-sm text-white/65">
            Build Bright University <strong>- Finished</strong>
          </p>
        </div>
        <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
          3 months
        </span>
      </article>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {projectExperience.map(({ title, type, Icon }) => (
          <article
            key={title}
            className="glass flex items-center gap-4 rounded-2xl p-5"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Icon aria-hidden="true" size={22} />
            </div>
            <div>
              <h3 className="font-semibold text-white">{title}</h3>
              <p className="mt-1 text-sm text-white/55">{type}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
