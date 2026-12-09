import { BriefcaseBusiness, Headset } from "lucide-react";

const services = [
  {
    title: "IT Support",
    description:
      "Open to supporting everyday IT needs and helping users work through common technical issues.",
    Icon: Headset,
  },
  {
    title: "Project Management Support",
    description:
      "Available for freelance project support, including helping organize tasks and coordinate project work.",
    Icon: BriefcaseBusiness,
  },
];

export const Service = () => (
  <section
    id="service"
    className="scroll-mt-24 bg-white/[0.02] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 cursor-pointer"
  >
    <div className="mx-auto max-w-7xl">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
        Services
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        <span className="text-[25px]">Ways I can contribute</span>
      </h2>
      <p className="mt-4 max-w-2xl leading-8 text-white/65">
        I’m an IT student building my experience and open to opportunities in
        IT support and freelance project management.
      </p>

      <div className="mt-7 grid gap-5 md:grid-cols-2">
        {services.map(({ title, description, Icon }) => (
          <article
            key={title}
            className="glass rounded-2xl p-6 sm:p-8"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Icon aria-hidden="true" size={24} />
            </div>
            <h3 className="mt-5 text-xl font-semibold text-white">{title}</h3>
            <p className="mt-3 max-w-xl text-sm leading-7 text-white/65">
              {description}
            </p>
          </article>
        ))}
      </div>
    </div>
  </section>
);
