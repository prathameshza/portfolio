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
import { products, type Product } from "@/data/portfolio";

const glyphs: Record<Product["glyph"], LucideIcon> = {
  notes: NotebookPen,
  code: Code2,
  shader: Sparkles,
  controller: Gamepad2,
  retro: Joystick,
  ai: Bot,
  pc: MonitorSmartphone,
};

const ProductsSection = () => {
  return (
    <section id="products" aria-labelledby="products-h" className="section-screen">
      <div className="wrap">
        <div className="max-w-[640px]">
          <h2
            id="products-h"
            className="text-[32px] leading-[1.06] tracking-[-0.035em] sm:text-[40px] md:text-[44px]"
          >
            Products I've built.
          </h2>
          <p className="mt-3 max-w-[54ch] text-[16px] leading-[1.6] text-ink-soft">
            Android apps and developer tools, from the first screen to the store listing. Each has
            its own page.
          </p>
        </div>

        <ul className="mt-6 border-t border-line-soft">
          {products.map((product) => {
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

export default ProductsSection;
