import { cn } from "@/lib/utils";

/** The brand mark: three rounded bars, a build stack. */
const Mark = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 20 20"
    aria-hidden="true"
    className={cn("h-5 w-5", className)}
    fill="currentColor"
  >
    <rect x="1.5" y="2.8" width="17" height="3.5" rx="1.75" />
    <rect x="1.5" y="8.25" width="12" height="3.5" rx="1.75" />
    <rect x="1.5" y="13.7" width="7" height="3.5" rx="1.75" />
  </svg>
);

export default Mark;
