import { ArrowRight, ChevronUp } from "lucide-react";
import { person } from "@/data/portfolio";
import Mark from "./Mark";

const columns = [
  {
    title: "This page",
    links: [
      { label: "About me", href: "#about" },
      { label: "Experience", href: "#experience" },
      { label: "Projects", href: "#projects" },
      { label: "Skills", href: "#skills" },
    ],
  },
  {
    title: "Credentials",
    links: [
      { label: "Certifications", href: "#credentials" },
      { label: "Education", href: "#credentials" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="flex min-h-[100svh] scroll-mt-[152px] flex-col pt-[104px] md:pt-[152px]">
      <div className="wrap pb-10 md:pb-12">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="max-w-[20ch] text-[34px] leading-[1.04] tracking-[-0.035em] sm:text-[40px] md:text-[44px]">
              Have a role or a project in mind?
            </h2>
            <p className="mt-3 max-w-[48ch] text-[15px] leading-6 text-ink-soft">
              Send me the details. Email is where I read and reply.
            </p>
          </div>
          <a
            href={`mailto:${person.email}`}
            className="btn btn-primary h-12 shrink-0 px-7 text-[16px]"
          >
            Email me
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="flex flex-1 flex-col bg-navy text-white">
        <div className="wrap grid gap-8 py-8 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-4">
            <a href="#top" className="flex items-center gap-2">
              <Mark className="h-5 w-5 text-brand" />
              <span className="text-[18px] font-semibold tracking-[-0.03em]">
                Prathamesh Zade
              </span>
            </a>
            <p className="mt-3 max-w-[32ch] text-[13px] leading-5 text-white/60">
              Software developer in Pune. I build the interface, the API behind it, and the
              pipeline in between.
            </p>
            <p className="mt-4 text-[13px] text-white/65">
              <a href={person.github.href} target="_blank" rel="noopener noreferrer" className="tap inline-flex items-center hover:text-white hover:underline">
                GitHub
              </a>
              <span className="px-2 text-white/30" aria-hidden="true">
                ·
              </span>
              <a href={person.linkedin.href} target="_blank" rel="noopener noreferrer" className="tap inline-flex items-center hover:text-white hover:underline">
                LinkedIn
              </a>
              <span className="px-2 text-white/30" aria-hidden="true">
                ·
              </span>
              <a href={`mailto:${person.email}`} className="tap inline-flex items-center hover:text-white hover:underline">
                Email
              </a>
            </p>
            <p className="mt-3">
              <a
                href="#top"
                className="tap inline-flex items-center gap-1 text-[13px] font-medium text-white/80 hover:text-white hover:underline"
              >
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                Back to top
              </a>
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title} className="md:col-span-2">
              <h3 className="text-[13px] font-semibold text-white">{column.title}</h3>
              <ul className="mt-2 space-y-0.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="tap inline-flex items-center text-[13px] text-white/65 hover:text-white hover:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-2">
            <h3 className="text-[13px] font-semibold text-white">Elsewhere</h3>
            <ul className="mt-2 space-y-0.5">
              {[
                { label: "LinkedIn", href: person.linkedin.href },
                { label: "GitHub", href: person.github.href },
                { label: "Email", href: `mailto:${person.email}` },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="tap inline-flex items-center text-[13px] text-white/65 hover:text-white hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-[13px] font-semibold text-white">Where</h3>
            <p className="mt-2 text-[13px] leading-5 text-white/65">
              Pune, Maharashtra
              <br />
              India
            </p>
            <p className="mt-3 text-[13px] leading-5 text-white/65">IST · UTC +5:30</p>
          </div>
        </div>

        <div className="mt-auto border-t border-white/10">
          <div className="wrap py-4 text-[12px] text-white/55">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <Mark className="h-4 w-4 text-brand" />
              <span>© {new Date().getFullYear()} Prathamesh Zade</span>
              <span aria-hidden="true">·</span>
              <span>Pune, Maharashtra, India</span>
              <span aria-hidden="true">·</span>
              <span>Designed and built by Prathamesh Zade.</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
