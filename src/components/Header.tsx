import { useEffect, useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { navItems, person, projects } from "@/data/portfolio";
import Mark from "./Mark";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-white">
        {/* utility strip */}
        <div className="hidden bg-navy text-white md:block">
          <div className="wrap flex h-8 items-center justify-between text-[12px]">
            <a href="#top" className="flex items-center gap-1.5 hover:underline">
              <MapPin className="h-3 w-3" aria-hidden="true" />
              Pune, Maharashtra
            </a>
            <div className="flex items-center gap-5">
              <a
                href={person.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                LinkedIn
              </a>
              <a
                href={person.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                GitHub
              </a>
              <a href={`mailto:${person.email}`} className="hover:underline">
                Email
              </a>
            </div>
          </div>
        </div>

        {/* main bar */}
        <div className="wrap flex h-14 items-center gap-3 md:h-16 md:gap-6">
          <a
            href="#top"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[70] focus:rounded focus:border focus:border-[#c45500] focus:bg-white focus:px-3 focus:py-2 focus:text-[14px] focus:font-medium focus:text-ink"
          >
            Skip to content
          </a>
          <a href="#top" className="flex shrink-0 items-center gap-2" aria-label="Prathamesh Zade, back to top">
            <Mark className="h-5 w-5 text-brand" />
            <span className="text-[19px] font-semibold tracking-[-0.03em] md:text-[21px]">
              Prathamesh Zade
            </span>
          </a>

          <div className="ml-auto flex items-center gap-2 md:ml-0">
            <a
              href="#contact"
              className="btn btn-primary hidden h-10 px-4 text-[14px] sm:inline-flex"
            >
              Email me
            </a>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
              className="grid h-11 w-11 place-items-center rounded-md border border-line text-ink md:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* nav row, desktop */}
        <nav aria-label="Main" className="hidden border-t border-line-soft md:block">
          <div className="wrap flex h-11 items-center gap-0.5">
            {navItems.map((item) =>
              item.menu ? (
                <div key={item.label} className="group relative">
                  <a href={item.href} className="nav-word" aria-haspopup="true">
                    {item.label}
                    <ChevronDown
                      className="h-3 w-3 transition-transform duration-200 group-hover:rotate-180"
                      aria-hidden="true"
                    />
                  </a>
                  <div className="invisible absolute left-0 top-full z-50 w-[360px] translate-y-1 rounded-md border border-line bg-white p-1 opacity-0 shadow-pop transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <p className="px-4 pb-1.5 pt-3 text-[12px] font-semibold text-ink-muted">
                      Featured projects
                    </p>
                    {projects.map((project) => (
                      <a
                        key={project.slug}
                        href={`#project-${project.slug}`}
                        className="flex items-start gap-3 rounded-sm px-4 py-2.5 hover:bg-surface"
                      >
                        <span className="mt-1 block h-8 w-8 shrink-0 rounded border border-line-soft bg-surface p-1.5 text-brand-deep">
                          <Mark className="h-5 w-5" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[14px] font-medium text-ink">
                            {project.title}
                          </span>
                          <span className="block truncate text-[12px] text-ink-muted">
                            {project.tech.slice(0, 3).join(" · ")}
                          </span>
                        </span>
                      </a>
                    ))}
                    <div className="my-1 border-t border-line-soft" />
                    <a
                      href="#projects"
                      className="flex items-center justify-between rounded-sm px-4 py-2.5 text-[14px] font-medium hover:bg-surface"
                    >
                      All projects
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ) : (
                <a key={item.label} href={item.href} className="nav-word">
                  {item.label}
                </a>
              ),
            )}
            <p className="ml-auto flex items-center gap-1.5 text-[13px] text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-[#067d62]" aria-hidden="true" />
              Currently at <span className="font-medium text-ink">CodingEra Software</span>
            </p>
          </div>
        </nav>
      </header>

      {/* full-screen menu, phone */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-white md:hidden"
        >
          <div className="flex h-14 items-center justify-between border-b border-line px-6">
            <a href="#top" onClick={closeMenu} className="flex items-center gap-2">
              <Mark className="h-5 w-5 text-brand" />
              <span className="text-[19px] font-semibold tracking-[-0.03em]">Prathamesh Zade</span>
            </a>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="grid h-11 w-11 place-items-center rounded-md border border-line"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex flex-col">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                className="flex h-14 items-center justify-between border-b border-line-soft px-6 text-[17px] font-medium"
              >
                {item.label}
                <ChevronRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="px-6 py-6">
            <a href="#contact" onClick={closeMenu} className="btn btn-primary w-full">
              Email me
            </a>
            <div className="mt-6 space-y-3 text-[14px] text-ink-muted">
              <a href={`mailto:${person.email}`} className="flex items-center gap-2">
                <Mail className="h-4 w-4" aria-hidden="true" /> {person.email}
              </a>
              <a href={person.phoneHref} className="flex items-center gap-2">
                <Phone className="h-4 w-4" aria-hidden="true" /> {person.phone}
              </a>
              <a
                href={person.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" /> {person.linkedin.label}
              </a>
              <a
                href={person.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Github className="h-4 w-4" aria-hidden="true" /> {person.github.label}
              </a>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4" aria-hidden="true" /> {person.location}
              </p>
              <p className="flex items-center gap-2">
                <ExternalLink className="h-4 w-4" aria-hidden="true" /> Portfolio, 2026
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
