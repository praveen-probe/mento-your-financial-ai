import { useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  PiggyBank,
  Coffee,
  ShoppingBag,
  Car,
  Zap,
  Home,
  Heart,
  Plane,
  Calendar,
  Wallet,
} from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "expense", label: "Expense", Icon: ArrowUpRight, color: "bg-destructive text-destructive-foreground" },
  { id: "income", label: "Income", Icon: ArrowDownLeft, color: "gradient-success text-success-foreground" },
  { id: "save", label: "Save", Icon: PiggyBank, color: "gradient-primary text-primary-foreground" },
] as const;

const cats = [
  { id: "food", label: "Food", Icon: Coffee },
  { id: "shop", label: "Shopping", Icon: ShoppingBag },
  { id: "transport", label: "Transport", Icon: Car },
  { id: "bills", label: "Bills", Icon: Zap },
  { id: "rent", label: "Rent", Icon: Home },
  { id: "health", label: "Health", Icon: Heart },
  { id: "travel", label: "Travel", Icon: Plane },
  { id: "other", label: "Other", Icon: Wallet },
];

export function AddScreen() {
  const [tab, setTab] = useState<typeof tabs[number]["id"]>("expense");
  const [amount, setAmount] = useState("420");
  const [cat, setCat] = useState("food");

  return (
    <div className="space-y-6 pb-32 pt-2">
      <div>
        <p className="text-xs text-muted-foreground">New entry</p>
        <h1 className="font-display text-2xl font-bold">Add Transaction</h1>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-3 gap-2 rounded-2xl bg-secondary p-1.5">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              "flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-semibold transition-all",
              tab === t.id
                ? `${t.color} shadow-soft`
                : "text-muted-foreground",
            )}
          >
            <t.Icon className="h-4 w-4" />
            {t.label}
          </button>
        ))}
      </div>

      {/* Amount */}
      <div className="rounded-3xl gradient-hero p-6 text-primary-foreground shadow-elevated">
        <p className="text-xs uppercase tracking-widest text-primary-foreground/70">
          Amount
        </p>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-display text-3xl font-bold">₹</span>
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))}
            inputMode="decimal"
            className="w-full bg-transparent font-display text-5xl font-bold tracking-tight outline-none placeholder:text-primary-foreground/40"
            placeholder="0"
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {[100, 500, 1000, 2500].map((v) => (
            <button
              key={v}
              onClick={() => setAmount(String(v))}
              className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur"
            >
              ₹{v}
            </button>
          ))}
        </div>
      </div>

      {/* Category */}
      <div>
        <h3 className="mb-3 text-sm font-semibold">Category</h3>
        <div className="grid grid-cols-4 gap-3">
          {cats.map((c) => {
            const active = cat === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setCat(c.id)}
                className={cn(
                  "flex flex-col items-center gap-2 rounded-2xl border p-3 transition-all",
                  active
                    ? "border-primary/40 bg-primary/5 shadow-soft"
                    : "border-border/60 bg-card",
                )}
              >
                <span
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-xl",
                    active
                      ? "gradient-primary text-primary-foreground shadow-glow"
                      : "bg-secondary text-foreground",
                  )}
                >
                  <c.Icon className="h-5 w-5" />
                </span>
                <span className="text-[11px] font-medium">{c.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Note + date */}
      <div className="space-y-3">
        <div className="rounded-2xl border border-border/60 bg-card p-4">
          <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
            Note
          </p>
          <input
            placeholder="Add a note..."
            className="mt-1 w-full bg-transparent text-sm outline-none"
          />
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-border/60 bg-card p-4">
          <Calendar className="h-5 w-5 text-primary" />
          <div className="flex-1">
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
              Date
            </p>
            <p className="text-sm font-semibold">Today, May 8</p>
          </div>
          <button className="rounded-full bg-secondary px-3 py-1 text-xs font-medium">
            Change
          </button>
        </div>
      </div>

      <button className="w-full rounded-2xl gradient-primary py-4 text-sm font-semibold text-primary-foreground shadow-glow active:scale-[0.99] transition-transform">
        Save Transaction
      </button>
    </div>
  );
}