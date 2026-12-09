import {
  CheckSquare,
  CreditCard,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

const projects = [
  {
    name: "Loan Banking Management",
    category: "Management system",
    description:
      "A student project focused on a system for organizing loan and banking management.",
    image: "/Project/loanmangement.png",
    Icon: CreditCard,
    accent: "from-cyan-500/20 to-blue-500/5",
  },
  {
    name: "Loma E-commerce",
    category: "E-commerce",
    description:
      "An online shopping project built around the Loma brand and e-commerce experience.",
    image: "/Project/loma.png",
    Icon: ShoppingBag,
    accent: "from-emerald-500/20 to-teal-500/5",
  },
  {
    name: "SKIN1004 E-commerce",
    category: "E-commerce",
    description:
      "An online store project inspired by the SKIN1004 skincare brand.",
    image: "/Project/skin1004.png",
    Icon: Sparkles,
    accent: "from-rose-500/20 to-orange-500/5",
  },
  {
    name: "Task Management System",
    category: "Web application",
    description:
      "A Django project for keeping track of tasks and everyday to-dos.",
    image: "/Project/task.png",
    Icon: CheckSquare,
    accent: "from-violet-500/20 to-indigo-500/5",
  },
];

export const Project = () => (
  <section
    id="projects"
    className="scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
  >
    <div className="mx-auto max-w-7xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Selected work
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          <span className="text-[25px]">Projects I’ve worked on</span>
          </h2>
        </div>
        <p className="max-w-md text-sm leading-7 text-white/60">
          A selection of project work from my IT learning journey.
        </p>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {projects.map(({ name, category, description, image, Icon, accent }) => (
          <article
            key={name}
            className="glass group overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 hover:border-primary/50"
          >
            <div
              className={`relative flex aspect-video items-center justify-center bg-gradient-to-br ${accent}`}
            >
              {image ? (
                <img
                  src={image}
                  alt={`${name} project screenshot`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <div
                  className="rounded-2xl border border-white/10 bg-background/50 p-5 text-primary shadow-xl transition duration-300 group-hover:scale-105"
                  aria-hidden="true"
                >
                  <Icon size={34} strokeWidth={1.5} />
                </div>
              )}
            </div>
            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                {category}
              </p>
              <h3 className="mt-2 text-xl font-semibold text-white">{name}</h3>
              <p className="mt-3 text-sm leading-7 text-white/65">
                {description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
