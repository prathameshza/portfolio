import { ArrowRight, Mail, MapPin } from "lucide-react";
import { person, searchChips } from "@/data/portfolio";

interface HeroProps {
  onSearch: (term: string) => void;
}

const Hero = ({ onSearch }: HeroProps) => {
  return (
    <section
      id="home"
      aria-labelledby="hero-h"
      className="section-screen !pb-10 !pt-[120px] md:!pb-12 md:!pt-[168px]"
    >
      <div className="wrap grid flex-1 content-start gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-6">
        <div className="lg:col-span-6">
          <h1
            id="hero-h"
            className="enter enter-1 max-w-[14ch] text-[42px] font-normal leading-[1.02] tracking-[-0.04em] sm:text-[52px] lg:text-[60px] xl:text-[64px]"
          >
            Software developer in <span className="text-brand-deep">Pune</span>
          </h1>

          <p className="enter enter-2 mt-5 max-w-[46ch] text-[17px] leading-[1.55] text-ink-soft md:text-[19px] md:leading-[1.6]">
            I build Android apps and developer tools at CodingEra Software in Pune, after a year
            on React and Spring Boot at ITC Infotech. BE in AI and data science.
          </p>

          <div className="enter enter-3 mt-6 flex flex-wrap items-center gap-2">
            <span className="text-[13px] font-medium text-ink-muted">Search by topic:</span>
            {searchChips.map((chip) => (
              <button key={chip} type="button" onClick={() => onSearch(chip)} className="chip">
                Find {chip}
              </button>
            ))}
          </div>

          <div className="enter enter-4 mt-7 flex flex-col gap-3 sm:flex-row">
            <a href={`mailto:${person.email}`} className="btn btn-primary">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email me
            </a>
            <a href="#projects" className="btn btn-secondary">
              See my work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <aside
          aria-labelledby="glance-h"
          className="enter enter-5 card hidden self-start p-5 shadow-card md:p-6 lg:col-span-6 lg:col-start-7 lg:block"
        >
          <p className="flex items-center gap-1.5 text-[13px] text-ink-muted">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            Based in Pune, Maharashtra
          </p>
          <p id="glance-h" className="mt-2 text-[24px] font-semibold tracking-[-0.03em]">
            Prathamesh Zade
          </p>
          <p className="mt-1 text-[15px] leading-6 text-ink-soft">
            Software Developer at CodingEra Software
          </p>

          <dl className="mt-5 space-y-0 border-t border-line-soft text-[14px]">
            {[
              ["Currently", "CodingEra Software, Pune"],
              ["Before", "ITC Infotech, 2024–25"],
              ["Result", "8.47 / 10 CGPA"],
              ["Certified", "Azure and AWS, 4 in all"],
              ["The stack", "React, Node, Azure, PyTorch"],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 border-b border-line-soft py-2.5">
                <dt className="shrink-0 text-ink-muted">{label}</dt>
                <dd className="text-right font-medium text-ink">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 border-t border-line-soft pt-3">
            <a
              href="#projects"
              className="link inline-flex items-center gap-1 text-[14px] font-medium"
            >
              See my work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Hero;
