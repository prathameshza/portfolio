import { ArrowRight } from "lucide-react";
import { skillGroups } from "@/data/portfolio";
import ToolIcon from "./ToolIcon";

interface SkillsProps {
  query: string;
  onClear: () => void;
}

const Skills = ({ query, onClear }: SkillsProps) => {
  const q = query.trim().toLowerCase();
  const total = skillGroups.reduce((count, group) => count + group.tools.length, 0);
  const groups = skillGroups
    .map((group) => ({
      ...group,
      tools: group.tools.filter((tool) => !q || tool.name.toLowerCase().includes(q)),
    }))
    .filter((group) => group.tools.length > 0);

  return (
    <section id="skills" aria-labelledby="skills-h" className="section-screen">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-6">
          <h2
            id="skills-h"
            className="max-w-[14ch] text-[32px] leading-[1.06] tracking-[-0.035em] sm:text-[40px] md:text-[44px]"
          >
            What I build with.
          </h2>
          <p className="mt-4 max-w-[40ch] text-[16px] leading-[1.6] text-ink-soft">
            {total} tools in four groups: the front end I work in daily, the back end and pipeline
            around it, the cloud it runs on, and the models I keep learning.
          </p>
          <a
            href="#projects"
            className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-medium underline decoration-line underline-offset-4 hover:decoration-ink"
          >
            See them in the projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          {q && (
            <p className="mt-5 text-[13px] text-ink-muted">
              Filtered by “{query}”.{" "}
              <button
                type="button"
                onClick={onClear}
                className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
              >
                Clear
              </button>
            </p>
          )}
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="card overflow-hidden shadow-card">
            <div className="flex items-center justify-between border-b border-line-soft bg-surface px-4 py-3">
              <p className="text-[15px] font-semibold">Toolbox</p>
              <span className="text-[12px] text-ink-muted">Grouped by where I use them</span>
            </div>
            {groups.length > 0 ? (
              <div className="divide-y divide-line-soft">
                {groups.map((group) => (
                  <div key={group.title} className="px-4 py-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <p className="text-[15px] font-semibold">{group.title}</p>
                      <p className="text-[12px] text-ink-muted">{group.note}</p>
                    </div>
                    <ul className="mt-2.5 flex flex-wrap gap-1.5">
                      {group.tools.map((tool) => (
                        <li
                          key={tool.name}
                          className="inline-flex h-9 items-center gap-2 rounded-md border border-line bg-white px-2.5 text-[13px] font-medium text-ink"
                        >
                          <ToolIcon tool={tool} />
                          {tool.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <div className="px-4 py-8">
                <p className="text-[14px] text-ink-muted">
                  No tool matches “{query}”. Try React, Azure, Python or Git.
                </p>
                <button
                  type="button"
                  onClick={onClear}
                  className="btn btn-secondary mt-4 h-10 text-[14px]"
                >
                  Clear the search
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
