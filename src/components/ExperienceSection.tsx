import { ArrowRight, CalendarDays } from "lucide-react";
import { zedlabsProducts } from "@/data/portfolio";

const Experience = () => {
  return (
    <section id="experience" aria-labelledby="experience-h" className="section-screen">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[640px]">
            <h2
              id="experience-h"
              className="text-[32px] leading-[1.06] tracking-[-0.035em] sm:text-[40px] md:text-[44px]"
            >
              Where I've worked.
            </h2>
            <p className="mt-4 max-w-[56ch] text-[16px] leading-[1.6] text-ink-soft">
              Two teams, one thread: build the thing, ship it, keep it running.
            </p>
          </div>
          <a
            href="#zedlabs"
            className="link inline-flex items-center gap-1.5 text-[15px] font-medium"
          >
            See the products
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <article className="card flex flex-col overflow-hidden shadow-card lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3 border-b border-line-soft bg-surface px-5 py-4">
              <span className="flex h-12 w-[116px] shrink-0 items-center justify-center rounded-md border border-line-soft bg-white px-2">
                <img
                  src="/logos/zedlabs-logo.png"
                  alt="Zedlabs"
                  className="max-h-7 w-auto max-w-full object-contain"
                />
              </span>
              <div>
                <p className="text-[17px] font-semibold leading-6">Zedlabs</p>
                <p className="text-[13px] text-ink-muted">Software Developer</p>
              </div>
              <p className="ml-auto flex items-center gap-1.5 text-[12px] text-ink-muted">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                Apr 2025 – Present
              </p>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="text-[12px] font-medium text-ink-muted">Current role · Pune</p>
              <ul className="mt-3 space-y-2.5">
                <li className="flex gap-3 text-[14.5px] leading-[1.6] text-ink-soft">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  Built the studio's seven products end to end, from the app to the Play Store
                  listing.
                </li>
                <li className="flex gap-3 text-[14.5px] leading-[1.6] text-ink-soft">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  Shipped Android apps and developer tools, with documentation and post-launch
                  support.
                </li>
              </ul>
              <div className="mt-4 border-t border-line-soft pt-4">
                <p className="text-[12px] font-medium text-ink-muted">Products</p>
                <p className="mt-1 text-[13px] leading-6 text-ink-soft">
                  {zedlabsProducts.map((product) => product.name).join(" · ")}
                </p>
              </div>
              <a
                href="#zedlabs"
                className="link mt-auto inline-flex items-center gap-1 pt-4 text-[13px] font-medium"
              >
                See each product
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="card flex flex-col overflow-hidden shadow-card lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3 border-b border-line-soft bg-surface px-5 py-4">
              <span className="flex h-11 w-[92px] shrink-0 items-center justify-center rounded-md border border-line-soft bg-white px-2">
                <img
                  src="/logos/itc-infotech.svg"
                  alt="ITC Infotech"
                  className="max-h-6 w-auto max-w-full"
                />
              </span>
              <div>
                <p className="text-[17px] font-semibold leading-6">ITC Infotech</p>
                <p className="text-[13px] text-ink-muted">Associate IT Consultant</p>
              </div>
              <p className="ml-auto flex items-center gap-1.5 text-[12px] text-ink-muted">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                Jul 2024 – Apr 2025
              </p>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="text-[12px] font-medium text-ink-muted">Previous role · Pune</p>
              <ul className="mt-3 space-y-2.5">
                <li className="flex gap-3 text-[14.5px] leading-[1.6] text-ink-soft">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  Built and tested React interfaces, wired to Spring Boot APIs.
                </li>
                <li className="flex gap-3 text-[14.5px] leading-[1.6] text-ink-soft">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  Deployed stories through Azure DevOps and kept weekly test environments in step.
                </li>
                <li className="flex gap-3 text-[14.5px] leading-[1.6] text-ink-soft">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  Worked with analysts to shape APIs and fix reported bugs.
                </li>
              </ul>
              <p className="mt-auto border-t border-line-soft pt-4 text-[12px] leading-5 text-ink-muted">
                React UI → Spring Boot API → Azure DevOps → weekly release
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Experience;
