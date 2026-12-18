import {
  BadgeCheck,
  Briefcase,
  ChevronRight,
  FolderGit2,
  Github,
  GraduationCap,
  Package,
  Wrench,
} from "lucide-react";
import { person, profileRows } from "@/data/portfolio";

const rowIcons = {
  briefcase: Briefcase,
  folder: FolderGit2,
  package: Package,
  wrench: Wrench,
  badge: BadgeCheck,
  cap: GraduationCap,
  code: Github,
};

const About = () => {
  return (
    <section id="about" aria-labelledby="about-h" className="section-screen bg-surface !pb-12">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-6">
          <h2
            id="about-h"
            className="max-w-[18ch] text-[32px] leading-[1.06] tracking-[-0.035em] sm:text-[40px] md:text-[44px]"
          >
            The interface, and the API behind it.
          </h2>
          <div className="mt-6 max-w-[56ch] space-y-4 text-[16px] leading-[1.65] text-ink-soft md:text-[17px]">
            <p>
              I'm Prathamesh, a software developer in Pune. At CodingEra Software I build Android
              apps and developer tools. Before that, a year at ITC Infotech: React interfaces for an
              agricultural platform, wired to Spring Boot APIs and shipped through Azure DevOps.
            </p>
            <p>
              I studied artificial intelligence and data science at Ajeenkya D Y Patil School of
              Engineering. Outside work I'm usually reading about models, trying a new framework,
              or contributing to open source.
            </p>
            <p>
              Most of what I enjoy sits close to the user: a form that behaves, a page that loads,
              an API that answers what the screen needs.
            </p>
          </div>
          <a
            href="#experience"
            className="link mt-6 inline-flex items-center gap-1.5 text-[15px] font-medium"
          >
            See where I work
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="hidden md:block lg:col-span-6">
          <div className="card overflow-hidden shadow-card">
            <div className="flex items-center justify-between border-b border-line-soft px-4 py-3">
              <p className="text-[16px] font-semibold">Profile</p>
              <a href="#contact" className="link text-[13px] font-medium">
                Contact
              </a>
            </div>
            <ul>
              {profileRows.map((row) => {
                const Icon = rowIcons[row.icon as keyof typeof rowIcons];
                return (
                  <li key={row.title} className="border-b border-line-soft last:border-0">
                    <a
                      href={row.href}
                      {...(row.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="row-link group md:py-4"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-line-soft bg-surface text-ink-soft">
                        <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[14px] font-medium text-ink">{row.title}</span>
                        <span className="block text-[12px] leading-5 text-ink-muted">
                          {row.sub}
                        </span>
                      </span>
                      <ChevronRight
                        className="ml-auto h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
