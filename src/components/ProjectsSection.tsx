import { useState } from "react";
import { ArrowUpRight, SearchX } from "lucide-react";
import { projects } from "@/data/portfolio";
import ProjectDiagram from "./ProjectDiagram";

type Filter = "all" | "frontend" | "ai";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "frontend", label: "Front-end" },
  { id: "ai", label: "AI & ML" },
];

interface ProjectsProps {
  query: string;
  onClear: () => void;
}

const Projects = ({ query, onClear }: ProjectsProps) => {
  const [filter, setFilter] = useState<Filter>("all");
  const q = query.trim().toLowerCase();

  const visible = projects.filter((project) => {
    const inFilter = filter === "all" || project.category === filter;
    const inQuery =
      !q || [project.title, project.blurb, ...project.tech].join(" ").toLowerCase().includes(q);
    return inFilter && inQuery;
  });

  return (
    <section id="projects" aria-labelledby="projects-h" className="section-screen">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[640px]">
            <h2
              id="projects-h"
              className="text-[32px] leading-[1.06] tracking-[-0.035em] sm:text-[40px] md:text-[44px]"
            >
              Three projects, three problems.
            </h2>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
              className="chip h-9 px-4 text-[13px]"
            >
              {item.label}
            </button>
          ))}
          {q && (
            <button
              type="button"
              onClick={onClear}
              className="ml-1 text-[13px] font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
            >
              Clear “{query}”
            </button>
          )}
        </div>

        {visible.length > 0 ? (
          <div className="mt-5 grid gap-4 md:mt-6 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {visible.map((project) => (
              <article
                key={project.slug}
                id={`project-${project.slug}`}
                className="group card flex scroll-mt-[168px] flex-col overflow-hidden transition-[border-color,box-shadow] duration-200 hover:border-[#a7adad] hover:shadow-card"
              >
                <div className="aspect-[21/10] border-b border-line-soft bg-surface p-3.5 sm:aspect-[16/9]">
                  <ProjectDiagram project={project} />
                </div>
                <div className="flex flex-1 flex-col p-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[18px] font-semibold leading-snug tracking-[-0.02em]">
                      {project.title}
                    </h3>
                    <span className="shrink-0 text-[12px] text-ink-muted">{project.year}</span>
                  </div>
                  <p className="mt-2 text-[16px] leading-[1.55] text-ink-soft">{project.blurb}</p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <li key={tech} className="tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                  {project.link && (
                    <a
                      href={project.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center gap-1 pt-4 text-[13px] font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                    >
                      {project.link.label}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-6 flex flex-col items-start rounded-lg border border-dashed border-line bg-surface p-8">
            <SearchX className="h-6 w-6 text-ink-muted" aria-hidden="true" />
            <h3 className="mt-3 text-[18px] font-semibold">No project matches “{query}”.</h3>
            <p className="mt-1 max-w-[52ch] text-[14px] leading-6 text-ink-muted">
              Try a tool or a topic: React, Azure, Python, OCR, Gemini.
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
    </section>
  );
};

export default Projects;
