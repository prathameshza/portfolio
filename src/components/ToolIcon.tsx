import { Braces, Database, Layers, RefreshCw, Brain, Sparkles, MessageSquare } from "lucide-react";
import type { Tool } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const glyphs = {
  code: Braces,
  api: Braces,
  database: Database,
  layers: Layers,
  refresh: RefreshCw,
  brain: Brain,
  spark: Sparkles,
  chat: MessageSquare,
};

const ToolIcon = ({ tool, className }: { tool: Tool; className?: string }) => {
  if (tool.icon) {
    return (
      <img
        src={tool.icon}
        alt=""
        loading="lazy"
        className={cn("h-5 w-5 shrink-0 object-contain", className)}
      />
    );
  }
  const Glyph = glyphs[tool.glyph ?? "code"];
  return (
    <Glyph
      aria-hidden="true"
      strokeWidth={1.8}
      className={cn("h-5 w-5 shrink-0 text-ink-muted", className)}
    />
  );
};

export default ToolIcon;
