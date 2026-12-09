import { ArrowDown, ArrowRight } from "lucide-react";
import type { Project } from "@/data/portfolio";

const chip = "rounded border border-line bg-white px-2.5 py-1 text-[11px] font-medium leading-4 text-ink-soft whitespace-nowrap";
const keyChip = "rounded border border-[#e88a00] bg-brand-pale px-2.5 py-1 text-[11px] font-semibold leading-4 text-ink whitespace-nowrap";

const Pipeline = () => (
  <div className="flex h-full flex-col items-center justify-center gap-1">
    <span className={chip}>Back-office user</span>
    <ArrowDown className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
    <div className="flex items-center gap-1.5">
      <span className={keyChip}>React UI</span>
      <span className="rounded border border-line bg-white px-1.5 py-1 text-[10px] leading-4 text-ink-muted">
        EN · PT
      </span>
    </div>
    <ArrowDown className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
    <span className={chip}>Spring Boot API</span>
    <ArrowDown className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
    <span className={chip}>SQL data</span>
  </div>
);

const Fanout = () => (
  <div className="flex h-full flex-col items-center justify-center gap-1.5">
    <span className={chip}>Prompt or file</span>
    <ArrowDown className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
    <span className={keyChip}>Gemini</span>
    <ArrowDown className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
    <div className="flex flex-wrap items-center justify-center gap-1.5">
      <span className={chip}>Chat</span>
      <span className={chip}>Image</span>
      <span className={chip}>Summary</span>
    </div>
  </div>
);

const Stages = () => (
  <div className="flex h-full flex-col items-center justify-center gap-1.5">
    <div className="rounded border border-line bg-white px-3 py-2">
      <div className="h-1 w-14 rounded-full bg-line" />
      <div className="mt-1 h-1 w-11 rounded-full bg-line" />
      <div className="mt-1 h-1 w-12 rounded-full bg-line" />
    </div>
    <ArrowDown className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
    <div className="flex items-center gap-1">
      <span className={keyChip}>DeiT encoder</span>
      <ArrowRight className="h-3 w-3 text-ink-muted" aria-hidden="true" />
      <span className={chip}>BERT decoder</span>
    </div>
    <ArrowDown className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
    <span className={chip}>हिन्दी text</span>
  </div>
);

const ProjectDiagram = ({ project }: { project: Project }) => (
  <div className="flex h-full flex-col rounded-md border border-line-soft bg-white/60 p-3">
    <p className="text-[10px] font-medium leading-4 text-ink-muted">{project.diagramTitle}</p>
    <div className="min-h-0 flex-1">
      {project.diagram === "pipeline" && <Pipeline />}
      {project.diagram === "fanout" && <Fanout />}
      {project.diagram === "stages" && <Stages />}
    </div>
  </div>
);

export default ProjectDiagram;
