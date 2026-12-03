// Own-your-code bento grid, in the spirit of Magic UI's BentoGrid.
import { cn } from "@/lib/utils";

export function BentoGrid({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("grid auto-rows-auto gap-5 lg:grid-cols-3", className)} {...props} />;
}

export function BentoCard({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("relative flex flex-col gap-4 overflow-hidden rounded-3xl border border-slate-200 bg-surface p-6 shadow-[0_1px_0_rgba(15,23,42,0.04)] sm:p-7", className)}
      {...props}
    />
  );
}
