import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { remindersStore, type ReminderCategory, type Repeat, type Urgency } from "@/lib/mento/remindersStore";
import {
  CreditCard, Receipt, Droplet, Pill, Cake, Target, BookOpen, Sparkles,
} from "lucide-react";
import { toast } from "sonner";

const CATS: { id: ReminderCategory; Icon: typeof Bell; tint: string }[] = [
  { id: "Bill", Icon: Receipt, tint: "bg-destructive/10 text-destructive" },
  { id: "EMI", Icon: CreditCard, tint: "bg-primary/10 text-primary" },
  { id: "Health", Icon: Droplet, tint: "bg-info/10 text-info" },
  { id: "Medicine", Icon: Pill, tint: "bg-magenta/10 text-magenta" },
  { id: "Birthday", Icon: Cake, tint: "bg-warning/15 text-warning-foreground" },
  { id: "Goal", Icon: Target, tint: "bg-success/10 text-success" },
  { id: "Study", Icon: BookOpen, tint: "bg-accent/10 text-accent" },
  { id: "Other", Icon: Sparkles, tint: "bg-secondary text-foreground" },
];

import { Bell } from "lucide-react";

export function AddReminderSheet({ open, onOpenChange }: { open: boolean; onOpenChange: (b: boolean) => void }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [time, setTime] = useState("09:00");
  const [category, setCategory] = useState<ReminderCategory>("Bill");
  const [notes, setNotes] = useState("");
  const [repeat, setRepeat] = useState<Repeat>("none");
  const [urgency, setUrgency] = useState<Urgency>("normal");

  const reset = () => {
    setTitle(""); setDate(new Date().toISOString().slice(0, 10)); setTime("09:00");
    setCategory("Bill"); setNotes(""); setRepeat("none"); setUrgency("normal");
  };

  const submit = () => {
    if (!title.trim()) { toast.error("Add a title"); return; }
    const dt = new Date(`${date}T${time}`);
    if (isNaN(dt.getTime())) { toast.error("Invalid date/time"); return; }
    remindersStore.add({
      title: title.trim(),
      datetime: dt.toISOString(),
      category,
      notes: notes.trim() || undefined,
      repeat,
      urgency,
    });
    toast.success("Reminder created", { description: title });
    reset();
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="max-h-[92vh] overflow-y-auto rounded-t-3xl border-t border-border/60 bg-background p-0">
        <div className="mx-auto max-w-md px-5 pb-8 pt-2">
          <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-border" />
          <SheetHeader className="text-left">
            <SheetTitle className="font-display text-2xl font-bold">New Reminder</SheetTitle>
          </SheetHeader>

          <div className="mt-5 space-y-5">
            <Field label="Title">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Pay electricity bill"
                className="w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm font-medium outline-none shadow-soft focus:ring-2 focus:ring-primary/30"
              />
            </Field>

            <div className="grid grid-cols-2 gap-3">
              <Field label="Date">
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm font-medium outline-none shadow-soft focus:ring-2 focus:ring-primary/30" />
              </Field>
              <Field label="Time">
                <input type="time" value={time} onChange={(e) => setTime(e.target.value)}
                  className="w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm font-medium outline-none shadow-soft focus:ring-2 focus:ring-primary/30" />
              </Field>
            </div>

            <Field label="Category">
              <div className="grid grid-cols-4 gap-2">
                {CATS.map(({ id, Icon, tint }) => {
                  const active = category === id;
                  return (
                    <button
                      key={id}
                      onClick={() => setCategory(id)}
                      className={`flex flex-col items-center gap-1.5 rounded-2xl border p-2.5 transition ${
                        active ? "border-primary bg-primary/5 shadow-soft" : "border-border bg-card"
                      }`}
                    >
                      <span className={`flex h-8 w-8 items-center justify-center rounded-xl ${tint}`}>
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-[10px] font-semibold">{id}</span>
                    </button>
                  );
                })}
              </div>
            </Field>

            <Field label="Repeat">
              <div className="flex gap-2">
                {(["none", "daily", "weekly", "monthly"] as Repeat[]).map((r) => (
                  <button
                    key={r}
                    onClick={() => setRepeat(r)}
                    className={`flex-1 rounded-full px-3 py-2 text-xs font-semibold capitalize ${
                      repeat === r ? "gradient-primary text-primary-foreground shadow-soft" : "bg-secondary text-secondary-foreground"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </Field>

            <Field label="Urgency">
              <div className="flex gap-2">
                {([
                  { id: "low" as Urgency, label: "Low", cls: "bg-secondary text-secondary-foreground" },
                  { id: "normal" as Urgency, label: "Normal", cls: "bg-info/10 text-info" },
                  { id: "high" as Urgency, label: "High", cls: "bg-destructive/10 text-destructive" },
                ]).map((u) => (
                  <button
                    key={u.id}
                    onClick={() => setUrgency(u.id)}
                    className={`flex-1 rounded-2xl border px-3 py-2.5 text-xs font-semibold ${
                      urgency === u.id ? "border-primary shadow-soft" : "border-border"
                    } ${u.cls}`}
                  >
                    {u.label}
                  </button>
                ))}
              </div>
            </Field>

            <Field label="Notes (optional)">
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                placeholder="Add details..."
                className="w-full resize-none rounded-2xl border border-border bg-card px-4 py-3 text-sm font-medium outline-none shadow-soft focus:ring-2 focus:ring-primary/30"
              />
            </Field>

            <button
              onClick={submit}
              className="flex h-14 w-full items-center justify-center rounded-2xl gradient-primary text-base font-semibold text-primary-foreground shadow-glow transition active:scale-[0.98]"
            >
              Create Reminder
            </button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block px-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      {children}
    </div>
  );
}