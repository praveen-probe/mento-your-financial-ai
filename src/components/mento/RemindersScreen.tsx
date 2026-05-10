import { useMemo, useState } from "react";
import {
  Bell, Receipt, Droplet, Pill, Cake, Target, BookOpen, CreditCard, Plus, Sparkles, Trash2,
} from "lucide-react";
import { useReminders, remindersStore, type ReminderCategory } from "@/lib/mento/remindersStore";
import { AddReminderSheet } from "./AddReminderSheet";

const CAT_META: Record<ReminderCategory, { Icon: typeof Bell; tint: string }> = {
  Bill: { Icon: Receipt, tint: "bg-destructive/10 text-destructive" },
  EMI: { Icon: CreditCard, tint: "bg-primary/10 text-primary" },
  Health: { Icon: Droplet, tint: "bg-info/10 text-info" },
  Medicine: { Icon: Pill, tint: "bg-magenta/10 text-magenta" },
  Birthday: { Icon: Cake, tint: "bg-warning/15 text-warning-foreground" },
  Goal: { Icon: Target, tint: "bg-success/10 text-success" },
  Study: { Icon: BookOpen, tint: "bg-accent/10 text-accent" },
  Other: { Icon: Sparkles, tint: "bg-secondary text-foreground" },
};

const FILTERS: ("All" | "Today" | ReminderCategory)[] = ["All", "Today", "Bill", "EMI", "Health", "Goal", "Birthday"];

function formatWhen(iso: string) {
  const d = new Date(iso);
  const today = new Date();
  const sameDay = d.toDateString() === today.toDateString();
  const time = d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  if (sameDay) return `Today · ${time}`;
  return `${d.toLocaleDateString([], { month: "short", day: "numeric" })} · ${time}`;
}

export function RemindersScreen() {
  const reminders = useReminders();
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const filtered = useMemo(() => {
    if (filter === "All") return reminders;
    if (filter === "Today") {
      const t = new Date().toDateString();
      return reminders.filter((r) => new Date(r.datetime).toDateString() === t);
    }
    return reminders.filter((r) => r.category === filter);
  }, [reminders, filter]);

  const todayCount = useMemo(() => {
    const t = new Date().toDateString();
    return reminders.filter((r) => !r.done && new Date(r.datetime).toDateString() === t).length;
  }, [reminders]);

  return (
    <div className="space-y-6 pb-32 pt-2">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs text-muted-foreground">Stay on track</p>
          <h1 className="font-display text-2xl font-bold">Reminders</h1>
        </div>
        <button
          onClick={() => setOpen(true)}
          aria-label="Create reminder"
          className="flex h-11 w-11 items-center justify-center rounded-2xl gradient-primary text-primary-foreground shadow-glow active:scale-95 transition"
        >
          <Plus className="h-5 w-5" />
        </button>
      </div>

      <div className="rounded-3xl gradient-warm p-5 text-warning-foreground shadow-card">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/30 backdrop-blur">
            <Bell className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-medium opacity-80">You have</p>
            <p className="font-display text-xl font-bold">{todayCount} reminder{todayCount === 1 ? "" : "s"} today</p>
          </div>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold ${
              filter === f
                ? "gradient-primary text-primary-foreground shadow-soft"
                : "bg-secondary text-secondary-foreground"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-2.5">
        {filtered.length === 0 && (
          <div className="rounded-3xl border border-dashed border-border p-8 text-center">
            <Bell className="mx-auto h-8 w-8 text-muted-foreground" />
            <p className="mt-2 text-sm font-semibold">No reminders here yet</p>
            <p className="text-xs text-muted-foreground">Tap + to create one.</p>
          </div>
        )}
        {filtered.map((r) => {
          const meta = CAT_META[r.category];
          return (
            <div
              key={r.id}
              className="group flex items-center gap-3 rounded-2xl border border-border/60 bg-card p-4 shadow-soft animate-fade-up"
            >
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${meta.tint}`}>
                <meta.Icon className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className={`truncate text-sm font-semibold ${r.done ? "line-through text-muted-foreground" : ""}`}>
                    {r.title}
                  </p>
                  {r.urgency === "high" && (
                    <span className="rounded-full bg-destructive/10 px-1.5 py-0.5 text-[9px] font-bold uppercase text-destructive">
                      Urgent
                    </span>
                  )}
                  {r.repeat !== "none" && (
                    <span className="rounded-full bg-secondary px-1.5 py-0.5 text-[9px] font-bold uppercase text-secondary-foreground">
                      {r.repeat}
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">{formatWhen(r.datetime)}</p>
              </div>
              <button
                onClick={() => remindersStore.remove(r.id)}
                aria-label="Delete"
                className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </button>
              <label className="relative inline-flex items-center">
                <input
                  type="checkbox"
                  checked={r.done}
                  onChange={() => remindersStore.toggle(r.id)}
                  className="peer sr-only"
                />
                <span className="h-6 w-11 rounded-full bg-secondary transition-colors peer-checked:bg-primary" />
                <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-soft transition-transform peer-checked:translate-x-5" />
              </label>
            </div>
          );
        })}
      </div>

      <AddReminderSheet open={open} onOpenChange={setOpen} />
    </div>
  );
}