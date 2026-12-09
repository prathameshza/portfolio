import {
  ArrowUpRight,
  Bot,
  Code2,
  Gamepad2,
  Joystick,
  MonitorSmartphone,
  NotebookPen,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { person, zedlabsProducts, type ZedProduct } from "@/data/portfolio";

const glyphs: Record<ZedProduct["glyph"], LucideIcon> = {
  notes: NotebookPen,
  code: Code2,
  shader: Sparkles,
  controller: Gamepad2,
  retro: Joystick,
  ai: Bot,
  pc: MonitorSmartphone,
};

const ZedlabsProducts = () => {
  return (
    <section id="zedlabs" aria-labelledby="zedlabs-h" className="section-screen">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[640px]">
            <h2
              id="zedlabs-h"
              className="text-[32px] leading-[1.06] tracking-[-0.035em] sm:text-[40px] md:text-[44px]"
            >
              Products I built at Zedlabs.
            </h2>
            <p className="mt-3 max-w-[54ch] text-[16px] leading-[1.6] text-ink-soft">
              Android apps and developer tools from the studio's shelf, each with its own page.
            </p>
          </div>
          <a
            href={person.zedlabs}
            target="_blank"
            rel="noopener noreferrer"
            className="link inline-flex items-center gap-1.5 text-[15px] font-medium"
          >
            Visit Zedlabs
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <ul className="mt-6 border-t border-line-soft">
          {zedlabsProducts.map((product) => {
            const Glyph = glyphs[product.glyph];
            return (
              <li key={product.slug} className="border-b border-line-soft">
                <a
                  href={product.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 py-3 transition-colors hover:bg-surface md:gap-6 md:px-2"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-line-soft bg-surface text-ink-soft transition-colors group-hover:border-[#e88a00] group-hover:text-brand-deep">
                    <Glyph className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                      <span className="text-[16px] font-semibold text-ink">{product.name}</span>
                      <span className="text-[12px] font-medium text-ink-muted">
                        {product.category}
                      </span>
                    </span>
                    <span className="block text-[14px] leading-6 text-ink-soft">
                      {product.blurb}
                    </span>
                  </span>
                  <span className="hidden shrink-0 items-center gap-1 text-[13px] font-medium text-ink md:inline-flex">
                    View details
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default ZedlabsProducts;
