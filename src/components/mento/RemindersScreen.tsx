import {
  Bell,
  Receipt,
  Droplet,
  Pill,
  Cake,
  Target,
  BookOpen,
  CreditCard,
  Plus,
} from "lucide-react";

const reminders = [
  { id: 1, title: "Pay Credit Card Bill", time: "Today · 6:00 PM", cat: "EMI", Icon: CreditCard, tint: "bg-primary/10 text-primary", urgent: true },
  { id: 2, title: "Drink Water", time: "Every 2 hours", cat: "Health", Icon: Droplet, tint: "bg-info/10 text-info" },
  { id: 3, title: "Vitamin D", time: "Daily · 9:00 AM", cat: "Medicine", Icon: Pill, tint: "bg-magenta/10 text-magenta" },
  { id: 4, title: "Riya's Birthday", time: "May 12", cat: "Birthday", Icon: Cake, tint: "bg-warning/15 text-warning-foreground" },
  { id: 5, title: "SIP Investment", time: "May 15 · 9:00 AM", cat: "Goal", Icon: Target, tint: "bg-success/10 text-success" },
  { id: 6, title: "Read 30 mins", time: "Daily · 10:00 PM", cat: "Study", Icon: BookOpen, tint: "bg-accent/10 text-accent" },
  { id: 7, title: "Electricity Bill", time: "May 18", cat: "Bill", Icon: Receipt, tint: "bg-destructive/10 text-destructive" },
];

export function RemindersScreen() {
  return (
    <div className="space-y-6 pb-32 pt-2">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs text-muted-foreground">Stay on track</p>
          <h1 className="font-display text-2xl font-bold">Reminders</h1>
        </div>
        <button className="flex h-11 w-11 items-center justify-center rounded-2xl gradient-primary text-primary-foreground shadow-glow">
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
            <p className="font-display text-xl font-bold">3 reminders today</p>
          </div>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        {["All", "Today", "Bills", "EMI", "Health", "Goals", "Birthdays"].map(
          (f, i) => (
            <button
              key={f}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold ${
                i === 0
                  ? "gradient-primary text-primary-foreground shadow-soft"
                  : "bg-secondary text-secondary-foreground"
              }`}
            >
              {f}
            </button>
          ),
        )}
      </div>

      <div className="space-y-2.5">
        {reminders.map((r) => (
          <div
            key={r.id}
            className="flex items-center gap-3 rounded-2xl border border-border/60 bg-card p-4 shadow-soft"
          >
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-xl ${r.tint}`}
            >
              <r.Icon className="h-5 w-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="truncate text-sm font-semibold">{r.title}</p>
                {r.urgent && (
                  <span className="rounded-full bg-destructive/10 px-1.5 py-0.5 text-[9px] font-bold uppercase text-destructive">
                    Urgent
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground">{r.time}</p>
            </div>
            <label className="relative inline-flex items-center">
              <input
                type="checkbox"
                defaultChecked={r.id % 2 === 0}
                className="peer sr-only"
              />
              <span className="h-6 w-11 rounded-full bg-secondary transition-colors peer-checked:bg-primary" />
              <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-soft transition-transform peer-checked:translate-x-5" />
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}