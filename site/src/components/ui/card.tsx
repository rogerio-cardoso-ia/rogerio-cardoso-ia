import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("rounded-3xl border border-slate-200 bg-surface p-6 shadow-[0_1px_0_rgba(15,23,42,0.04)] sm:p-7", className)} {...props} />;
}
