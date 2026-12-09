import { Award, GraduationCap } from "lucide-react";
import { certifications, education } from "@/data/portfolio";

const Credentials = () => {
  return (
    <section id="credentials" aria-labelledby="credentials-h" className="section-screen">
      <div className="wrap">
        <div className="max-w-[640px]">
          <h2
            id="credentials-h"
            className="text-[32px] leading-[1.06] tracking-[-0.035em] sm:text-[40px] md:text-[44px]"
          >
            Certifications and education.
          </h2>
          <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.6] text-ink-soft">
            Four cloud certifications, one engineering degree, and the years before it.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="card overflow-hidden shadow-card lg:col-span-7">
            <div className="flex items-center justify-between border-b border-line-soft bg-surface px-4 py-3">
              <p className="flex items-center gap-2 text-[15px] font-semibold">
                <Award className="h-4 w-4 text-brand-deep" aria-hidden="true" />
                Certifications
              </p>
              <span className="text-[12px] text-ink-muted">{certifications.length} in all</span>
            </div>
            <ul>
              {certifications.map((cert) => (
                <li
                  key={cert.title}
                  className="flex items-center gap-3 border-b border-line-soft px-4 py-4 last:border-0"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-line-soft bg-white">
                    <img src={cert.icon} alt="" loading="lazy" className="h-5 w-5 object-contain" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-medium leading-5 text-ink">
                      {cert.title}
                    </span>
                    <span className="block text-[13px] leading-5 text-ink-muted">
                      {cert.issuer}
                    </span>
                  </span>
                  <span className="shrink-0 rounded border border-line-soft bg-surface px-2 py-1 text-[11px] font-medium text-ink-soft">
                    {cert.code}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card overflow-hidden shadow-card lg:col-span-5">
            <div className="flex items-center justify-between border-b border-line-soft bg-surface px-4 py-3">
              <p className="flex items-center gap-2 text-[15px] font-semibold">
                <GraduationCap className="h-4 w-4 text-brand-deep" aria-hidden="true" />
                Education
              </p>
              <span className="text-[12px] text-ink-muted">Pune</span>
            </div>
            <ul>
              {education.map((item) => (
                <li
                  key={item.title}
                  className="border-b border-line-soft px-4 py-4 last:border-0"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="text-[14px] font-medium leading-5 text-ink">{item.title}</h4>
                    <span className="shrink-0 text-[12px] text-ink-muted">{item.period}</span>
                  </div>
                  <p className="mt-1 text-[13px] leading-5 text-ink-muted">{item.school}</p>
                  <p className="mt-1.5 inline-flex rounded border border-line-soft bg-surface px-2 py-0.5 text-[11px] font-medium text-ink-soft">
                    {item.score}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Credentials;
