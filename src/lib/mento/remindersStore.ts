import { useSyncExternalStore } from "react";

export type ReminderCategory = "Bill" | "EMI" | "Health" | "Medicine" | "Birthday" | "Goal" | "Study" | "Other";
export type Repeat = "none" | "daily" | "weekly" | "monthly";
export type Urgency = "low" | "normal" | "high";

export type Reminder = {
  id: string;
  title: string;
  datetime: string; // ISO
  category: ReminderCategory;
  notes?: string;
  repeat: Repeat;
  urgency: Urgency;
  done: boolean;
};

const KEY = "mento.reminders";

const seed: Reminder[] = [
  { id: "r1", title: "Pay Credit Card Bill", datetime: new Date(Date.now() + 6 * 3600_000).toISOString(), category: "EMI", repeat: "monthly", urgency: "high", done: false },
  { id: "r2", title: "Drink Water", datetime: new Date(Date.now() + 2 * 3600_000).toISOString(), category: "Health", repeat: "daily", urgency: "low", done: true },
  { id: "r3", title: "SIP Investment", datetime: new Date(Date.now() + 5 * 86400_000).toISOString(), category: "Goal", repeat: "monthly", urgency: "normal", done: false },
];

let state: Reminder[] = load();
const listeners = new Set<() => void>();

function load(): Reminder[] {
  if (typeof window === "undefined") return seed;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seed;
    return JSON.parse(raw) as Reminder[];
  } catch {
    return seed;
  }
}

function persist() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
  listeners.forEach((l) => l());
}

export const remindersStore = {
  getAll: () => state,
  add: (r: Omit<Reminder, "id" | "done">) => {
    state = [{ ...r, id: crypto.randomUUID(), done: false }, ...state];
    persist();
  },
  toggle: (id: string) => {
    state = state.map((r) => (r.id === id ? { ...r, done: !r.done } : r));
    persist();
  },
  remove: (id: string) => {
    state = state.filter((r) => r.id !== id);
    persist();
  },
  subscribe: (cb: () => void) => {
    listeners.add(cb);
    return () => listeners.delete(cb);
  },
};

export function useReminders() {
  return useSyncExternalStore(
    (cb) => {
      const u = remindersStore.subscribe(cb);
      return () => { u; };
    },
    () => state,
    () => seed,
  );
}