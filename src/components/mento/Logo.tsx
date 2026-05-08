import { cn } from "@/lib/utils";

export function MentoLogo({ className, size = 40 }: { className?: string; size?: number }) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center rounded-2xl gradient-hero shadow-glow",
        className,
      )}
      style={{ width: size, height: size }}
    >
      <span
        className="font-display font-extrabold text-primary-foreground"
        style={{ fontSize: size * 0.5, letterSpacing: "-0.05em" }}
      >
        M
      </span>
      <span
        className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-accent ring-2 ring-background"
        aria-hidden
      />
    </div>
  );
}

export function MentoWordmark({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <MentoLogo size={32} />
      <span className="font-display text-xl font-bold tracking-tight">
        MENTO
      </span>
    </div>
  );
}