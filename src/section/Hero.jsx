import { useEffect, useState } from "react";
import { ArrowRight, Download } from "lucide-react";
import {
  FaFacebook,
  FaGithub,
  FaLinkedinIn,
  FaPhone,
  FaTelegramPlane,
} from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { skills } from "@/data/skills";
import profileImage from "@/assets/pf.png";
import { Button } from "../components/Button";
import backgroundVideo from "@/assets/background.mp4";

const greeting = "Hello dear! I'm Laiie Hin";
const greetingPrefix = "Hello, dear! I'm";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/laiiehinofficial1555-netizen",
    external: true,
    Icon: FaGithub,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1ACFvQjw9W/?mibextid=wwXIfr",
    external: true,
    Icon: FaFacebook,
  },
  {
    label: "Telegram",
    href: "https://t.me/iehhh13",
    external: true,
    Icon: FaTelegramPlane,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/laiieaiu-hin-38b338453",
    external: true,
    Icon: FaLinkedinIn,
  },
  {
    label: "Gmail",
    href: "mailto:laiiehinofficial1555@gmail.com",
    Icon: SiGmail,
  },
  {
    label: "Phone",
    href: "tel:+855966428775",
    title: "Call +855 96 642 8775",
    Icon: FaPhone,
  },
];

export const Hero = () => {
  const [typedGreeting, setTypedGreeting] = useState("");

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    let characterIndex = 0;
    const typingTimer = window.setInterval(() => {
      characterIndex += 1;
      setTypedGreeting(greeting.slice(0, characterIndex));

      if (characterIndex >= greeting.length) {
        window.clearInterval(typingTimer);
      }
    }, 75);

    return () => window.clearInterval(typingTimer);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      <video
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
        src={backgroundVideo}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-10 bg-background/40"
        aria-hidden="true"
      />
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 pb-12 pt-20 sm:px-6 sm:pb-16 sm:pt-24">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-8 xl:grid-cols-2 xl:gap-12">
          <div className="order-2 animate-fade-in space-y-7 lg:order-1">
            <p className="glass inline-flex max-w-full items-center gap-2 rounded-full px-2 py-1 text-xs font-medium  leading-5 tracking-[0.12em] text-primary sm:px-4 sm:text-sm sm:tracking-[0.18em]">
              <span className="h-1 w-1 rounded-full bg-primary glass"  />
              Information Technology Student
            </p>
            <h1 className="max-w-3xl italic text-[clamp(2.25rem,10vw,3.75rem)] font-sans  leading-[1.08] tracking-tight text-white sm:text-xl lg:text-3xl">
              <span className="sr-only ">{greeting}</span>
              <span aria-hidden="true">
                <span className="motion-reduce:hidden">
                  {typedGreeting.slice(0, greetingPrefix.length)}
                  <span className="font-serif font-medium italic text-primary">
                    {typedGreeting.slice(greetingPrefix.length)}
                  </span>
                </span>
                <span className="hidden motion-reduce:inline">
                  {greeting.slice(0, greetingPrefix.length)}
                  <span className="font-sans font-medium italic text-primary">
                    {greeting.slice(greetingPrefix.length)}
                  </span>
                </span>
                <span className="ml-1 inline-block h-[0.85em] translate-y-1 border-r-2 border-primary align-baseline motion-reduce:hidden motion-safe:animate-pulse" />
              </span>
            </h1>
            {/* <h2 className="text-xl font-medium text-foreground sm:text-2xl">
            <span className=" text-[20px]">Currently I'm Study at</span> <span className="text-[20px] font-bold ">Build Bright University</span>
            </h2> */}
            <p className="max-w-xl text-base leading-7 text-white/90 sm:text-lg font-sans">
              I’m currently in Year 2, Semester 2, with an interest in IT support and project management. I’m open to remote opportunities
              and freelance Project work <span className="font-sans text-primary glass rounded-2xl p-1 text-[15px]">Wanna be IT Business Analyst.</span>
            </p>

            <div className="flex flex-wrap gap-3 items-center">
              <Button size="sm" onClick={scrollToContact}>
                Contact Me <ArrowRight aria-hidden="true" size={16} />
              </Button>
              <a
                href="/cv.pdf"
                download
                className="animated-border inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Download CV <Download aria-hidden="true" size={17} />
              </a>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
                Technologies I work with
              </p>
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                {skills.map(({ name, color, Icon }) => (
                  <span
                    key={name}
                    role="img"
                    aria-label={name}
                    title={name}
                    className="glass flex h-9 w-9 items-center justify-center rounded-lg transition hover:-translate-y-0.5 hover:border-primary"
                  >
                    <Icon aria-hidden="true" size={19} style={{ color }} />
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              {socialLinks.map(({ label, href, title, external, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  aria-label={title ?? label}
                  title={title ?? label}
                  className="glass flex h-10 w-10 items-center justify-center rounded-full text-primary transition hover:-translate-y-1 hover:border-primary"
                >
                  <Icon aria-hidden="true" size={18} />
                </a>
              ))}
            </div>
          </div>

          <div className=" opacity-80 order-1 flex justify-center lg:order-2 lg:justify-end lg:self-start lg:pt-4">
            <img
              className="  h-auto w-full animate-fade-in rounded-2xl bg-transparent sm:max-w-[280px] lg:max-w-[340px] xl:max-w-[420px]"
              src={profileImage}
              alt="Portrait of Laiie Hin"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
