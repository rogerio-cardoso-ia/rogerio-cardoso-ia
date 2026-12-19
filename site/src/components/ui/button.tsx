import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-engine text-[#030712] shadow-[0_8px_30px_-6px_rgba(56,189,248,0.4)] hover:-translate-y-px",
        outline: "border border-slate-300 bg-slate-100/50 text-ink hover:bg-slate-100",
        ghost: "text-ink hover:bg-slate-100",
        terminal: "bg-terminal-accent text-terminal hover:brightness-110 focus-visible:outline-terminal-accent",
        "terminal-outline": "border border-zinc-700 text-zinc-100 hover:bg-zinc-800 focus-visible:outline-terminal-accent",
      },
      size: { default: "min-h-12 px-6", sm: "min-h-11 px-4 text-sm", icon: "size-11" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
