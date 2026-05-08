import { Home, BarChart3, Plus, Bell, User, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

export type Screen = "home" | "analytics" | "add" | "sms" | "reminders" | "profile";

const items: { id: Screen; label: string; Icon: typeof Home }[] = [
  { id: "home", label: "Home", Icon: Home },
  { id: "analytics", label: "Analytics", Icon: BarChart3 },
  { id: "add", label: "Add", Icon: Plus },
  { id: "sms", label: "Inbox", Icon: MessageSquare },
  { id: "reminders", label: "Reminders", Icon: Bell },
  { id: "profile", label: "Profile", Icon: User },
];

export function BottomNav({
  active,
  onChange,
}: {
  active: Screen;
  onChange: (s: Screen) => void;
}) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 px-4 pb-4 pt-2">
      <div className="mx-auto max-w-md glass shadow-elevated rounded-3xl border border-border/40 px-2 py-2">
        <ul className="grid grid-cols-6 items-end">
          {items.map(({ id, label, Icon }) => {
            const isAdd = id === "add";
            const isActive = active === id;
            if (isAdd) {
              return (
                <li key={id} className="flex justify-center">
                  <button
                    onClick={() => onChange(id)}
                    aria-label="Add transaction"
                    className="-mt-7 flex h-14 w-14 items-center justify-center rounded-2xl gradient-hero text-primary-foreground shadow-glow transition-transform active:scale-95"
                  >
                    <Plus className="h-6 w-6" strokeWidth={2.5} />
                  </button>
                </li>
              );
            }
            return (
              <li key={id}>
                <button
                  onClick={() => onChange(id)}
                  className={cn(
                    "flex w-full flex-col items-center gap-1 rounded-2xl px-2 py-2 transition-colors",
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Icon className="h-5 w-5" strokeWidth={isActive ? 2.5 : 2} />
                  <span className="text-[10px] font-medium">{label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}