import { useState } from "react";
import { Button } from "@/components/Button";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#service", label: "Service" },
  { href: "#experience", label: "Experience" },
  { href: "#RemoteWork", label: "Remote Work" },
];
// function open and close menu use state
export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  const scrollToContact = () => {
    closeMenu();
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed left-1 right-1 top-2 z-50 bg-transparent px-4 py-5 sm:px-7">
      <nav className="container mx-auto flex items-center gap-2" aria-label="Main navigation">
        <a
          href="#home"
          className="flex items-center gap-2 outline-none"
          onClick={closeMenu}
          aria-label="Laiie Hin, go to home"
        >
          <span className="glass flex h-[30px] w-[60px] items-center justify-center rounded-sm text-primary">
            <span className="text-center font-sans font-bold">PHIN.</span>
          </span>
          <span className="font-sans text-xl font-bold tracking-tight text-white transition hover:text-primary">
             NYHIN LAIIE
          </span>
        </a>

        <div className="ml-auto hidden md:flex">
          <div className="glass flex items-center gap-1 rounded-full px-3 py-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-1 text-[14px] text-muted-foreground transition hover:bg-surface hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="hidden md:block">
          <Button size="sm" onClick={scrollToContact}>
            Contact Me
          </Button>
        </div>

        <button
          type="button"
          className="glass-strong ml-auto flex h-10 w-10 items-center justify-center rounded-full md:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="glass-strong container mx-auto mt-3 rounded-2xl md:hidden animate-fade-in"
        >
          <div className="flex flex-col px-4 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-4 py-3 text-muted-foreground transition hover:bg-surface hover:text-foreground"
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
            <Button size="sm" className="mt-3 w-full" onClick={scrollToContact}>
              Contact Me
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};