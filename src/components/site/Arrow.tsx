import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Points "forward" in reading direction: right in English, left in Arabic. */
export function Arrow({ className }: { className?: string }) {
  return <ArrowRight aria-hidden className={cn("size-5 rtl:-scale-x-100", className)} />;
}
