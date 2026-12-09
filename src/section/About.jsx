import { BriefcaseBusiness, Headset, Icon, Laptop } from "lucide-react";
import { FaUser } from "react-icons/fa";


const interests = [
  {
    title: "IT Support",
    description:
      "Interested in helping people solve everyday technology problems.",
    Icon: Headset,
  },
  {
    title: "Web Projects",
    description:
      "Building practical project work as part of my information technology studies.",
    Icon: Laptop,
  },
  {
    title: "Project Management",
    description:
      "Interested in planning work, coordinating tasks, and helping projects move forward.",
    Icon: BriefcaseBusiness,
  },
  {
    title: "IT Project Manager",
    description:"Work on IT Project Manager. Manage Project for Business.",
    Icon:FaUser,

  },
];

export const About = () => (
  <section id="about" className="scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
          About me
        </p>
        <h2 className="mt-3 text-[20px] font-bold tracking-tight text-white sm:text-4xl">
          <span className="text-[28px]">Learning today, building for tomorrow.</span>
        </h2>
        <p className="mt-5 text-base leading-8 text-white/70 sm:text-lg">
          I’m Laiie Hin, an Information Technology student at Build Bright
          University. I’m currently in Year 2, Semester 2, and exploring IT
          support, web projects, and project management. I’m looking forward to
          applying what I learn through remote opportunities and freelance
          projects.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {interests.map(({ title, description, Icon }) => (
          <article
            key={title}
            className="glass rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/50"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Icon aria-hidden="true" size={22} />
            </div>
            <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
            <p className="mt-2 text-sm leading-7 text-white/65">{description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);
