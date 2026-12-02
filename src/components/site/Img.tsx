import { cn } from "@/lib/utils";

/** Image placeholder: solid dark purple fill until real photos are supplied. */
export function Img({ className, label }: { className?: string; label: string }) {
  return <div role="img" aria-label={label} className={cn("bg-placeholder", className)} />;
}
