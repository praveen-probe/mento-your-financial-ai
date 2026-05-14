import {
  ArrowDownLeft,
  ArrowUpRight,
  TrendingUp,
  PiggyBank,
  Sparkles,
  ChevronRight,
  Wallet,
  Receipt,
  Calendar,
  Coffee,
  ShoppingBag,
  Car,
  Zap,
} from "lucide-react";
import { MentoLogo } from "./Logo";
import { Bell } from "lucide-react";
import { useAuth } from "@/lib/mento/auth";
import { useNav, type DetailScreen } from "@/lib/mento/nav";

function formatINR(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}

const recent = [
  { id: 1, name: "Starbucks", cat: "Food & Drink", amt: -420, Icon: Coffee, tone: "destructive" },
  { id: 2, name: "Salary · Acme Inc.", cat: "Income", amt: 84000, Icon: Wallet, tone: "success" },
  { id: 3, name: "Amazon", cat: "Shopping", amt: -2199, Icon: ShoppingBag, tone: "destructive" },
  { id: 4, name: "Uber", cat: "Transport", amt: -310, Icon: Car, tone: "destructive" },
  { id: 5, name: "Electricity Bill", cat: "Utilities", amt: -1840, Icon: Zap, tone: "destructive" },
] as const;

const upcoming = [
  { name: "Netflix", date: "Tomorrow", amt: 649, color: "bg-magenta/15 text-magenta" },
  { name: "Home EMI", date: "May 12", amt: 24500, color: "bg-primary/15 text-primary" },
  { name: "Internet", date: "May 14", amt: 999, color: "bg-accent/15 text-accent" },
];

export function HomeScreen() {
  const { user } = useAuth();
  const { open } = useNav();
  const greetingName = user?.name?.split(" ")[0] || user?.username || "there";
  const hour = new Date().getHours();
  const greet = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="space-y-6 pb-32">
      {/* Header */}
      <header className="flex items-center justify-between pt-2">
        <div className="flex items-center gap-3">
          {user?.avatar ? (
            <img src={user.avatar} alt="" className="h-11 w-11 rounded-2xl object-cover shadow-glow" />
          ) : (
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl gradient-hero font-display text-base font-bold text-primary-foreground shadow-glow">
              {user?.initials || "M"}
            </div>
          )}
          <div>
            <p className="text-xs text-muted-foreground">{greet}</p>
            <h1 className="text-base font-semibold leading-tight">
              {greetingName}
              {user?.username && (
                <span className="ml-1 text-xs font-normal text-muted-foreground">@{user.username}</span>
              )}
            </h1>
          </div>
        </div>
        <button
          aria-label="Notifications"
          className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-card shadow-soft border border-border/60"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-destructive ring-2 ring-card" />
        </button>
      </header>

      {/* Balance card */}
      <section className="animate-fade-up">
        <div className="relative overflow-hidden rounded-3xl gradient-hero p-6 text-primary-foreground shadow-elevated">
          <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-accent/30 blur-2xl" />
          <div className="relative">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-widest text-primary-foreground/70">
                Total Balance
              </p>
              <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-medium backdrop-blur">
                All accounts
              </span>
            </div>
            <p className="mt-3 font-display text-4xl font-bold tracking-tight">
              {formatINR(248430)}
            </p>
            <p className="mt-1 flex items-center gap-1 text-xs text-primary-foreground/80">
              <TrendingUp className="h-3.5 w-3.5" />
              +₹12,840 this month · +5.4%
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <Stat label="Income" amount={84000} positive onClick={() => open("income")} />
              <Stat label="Expenses" amount={31570} onClick={() => open("expenses")} />
            </div>
          </div>
        </div>
      </section>

      {/* Quick actions */}
      <section>
        <div className="grid grid-cols-4 gap-3">
          {[
            { Icon: ArrowUpRight, label: "Send", tint: "bg-primary/10 text-primary", to: "send" as DetailScreen },
            { Icon: ArrowDownLeft, label: "Receive", tint: "bg-success/10 text-success", to: "receive" as DetailScreen },
            { Icon: Receipt, label: "Bills", tint: "bg-warning/15 text-warning-foreground", to: "bills" as DetailScreen },
            { Icon: PiggyBank, label: "Goals", tint: "bg-accent/10 text-accent", to: "goals" as DetailScreen },
          ].map(({ Icon, label, tint, to }) => (
            <button
              key={label}
              onClick={() => open(to)}
              className="flex flex-col items-center gap-2 rounded-2xl bg-card border border-border/60 p-3 shadow-soft active:scale-95 transition-transform"
            >
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${tint}`}>
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-[11px] font-medium text-foreground">{label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* AI Insight */}
      <section>
        <div className="rounded-3xl border border-border/60 bg-card p-5 shadow-card">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl gradient-primary text-primary-foreground shadow-glow">
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  AI Insight
                </p>
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                  New
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                You spent <span className="font-semibold">23% less</span> on dining out
                this week. Move ₹2,000 to your{" "}
                <span className="font-semibold">Goa Trip</span> goal?
              </p>
              <div className="mt-3 flex gap-2">
                <button className="rounded-full gradient-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground shadow-soft">
                  Move ₹2,000
                </button>
                <button className="rounded-full bg-secondary px-3.5 py-1.5 text-xs font-medium text-secondary-foreground">
                  Later
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Budget progress */}
      <section>
        <SectionHeader title="Monthly Budget" action="View" onAction={() => open("budget")} />
        <button
          onClick={() => open("budget")}
          className="block w-full text-left rounded-3xl border border-border/60 bg-card p-5 shadow-card active:scale-[0.99] transition-transform"
        >
          <div className="flex items-baseline justify-between">
            <p className="font-display text-2xl font-bold">{formatINR(31570)}</p>
            <p className="text-xs text-muted-foreground">of {formatINR(60000)}</p>
          </div>
          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full gradient-primary"
              style={{ width: "52%" }}
            />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            {[
              { label: "Food", pct: 38, color: "bg-magenta" },
              { label: "Bills", pct: 24, color: "bg-primary" },
              { label: "Travel", pct: 18, color: "bg-accent" },
            ].map((c) => (
              <div key={c.label} className="rounded-xl bg-secondary/60 p-2">
                <div className="flex items-center justify-center gap-1.5">
                  <span className={`h-1.5 w-1.5 rounded-full ${c.color}`} />
                  <span className="text-[11px] text-muted-foreground">{c.label}</span>
                </div>
                <p className="mt-0.5 text-sm font-semibold">{c.pct}%</p>
              </div>
            ))}
          </div>
        </button>
      </section>

      {/* Investments */}
      <section>
        <SectionHeader title="Investments" action="Portfolio" onAction={() => open("portfolio")} />
        <div className="grid grid-cols-2 gap-3">
          <InvestCard label="Stocks" value={142800} delta="+2.4%" positive />
          <InvestCard label="Mutual Funds" value={68420} delta="+0.8%" positive />
          <InvestCard label="Crypto" value={18200} delta="-1.2%" />
          <InvestCard label="Gold" value={32100} delta="+0.3%" positive />
        </div>
      </section>

      {/* Upcoming bills */}
      <section>
        <SectionHeader title="Upcoming Bills" action="All" onAction={() => open("bills")} />
        <div className="space-y-2.5">
          {upcoming.map((b) => (
            <div
              key={b.name}
              className="flex items-center gap-3 rounded-2xl border border-border/60 bg-card p-4 shadow-soft"
            >
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${b.color}`}>
                <Calendar className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold">{b.name}</p>
                <p className="text-xs text-muted-foreground">{b.date}</p>
              </div>
              <p className="text-sm font-semibold">{formatINR(b.amt)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recent */}
      <section>
        <SectionHeader title="Recent Activity" action="See all" />
        <div className="rounded-3xl border border-border/60 bg-card shadow-card divide-y divide-border/60">
          {recent.map((t) => (
            <div key={t.id} className="flex items-center gap-3 p-4">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                  t.tone === "success"
                    ? "bg-success/10 text-success"
                    : "bg-secondary text-foreground"
                }`}
              >
                <t.Icon className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="truncate text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.cat}</p>
              </div>
              <p
                className={`text-sm font-semibold ${
                  t.amt > 0 ? "text-success" : "text-foreground"
                }`}
              >
                {t.amt > 0 ? "+" : "−"}
                {formatINR(Math.abs(t.amt))}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Stat({ label, amount, positive, onClick }: { label: string; amount: number; positive?: boolean; onClick?: () => void }) {
  return (
    <button onClick={onClick} className="text-left rounded-2xl bg-white/12 p-3 backdrop-blur active:scale-95 transition-transform">
      <div className="flex items-center gap-1.5 text-primary-foreground/70">
        {positive ? (
          <ArrowDownLeft className="h-3.5 w-3.5" />
        ) : (
          <ArrowUpRight className="h-3.5 w-3.5" />
        )}
        <span className="text-[11px] uppercase tracking-wider">{label}</span>
      </div>
      <p className="mt-1 font-display text-lg font-semibold">{formatINR(amount)}</p>
    </button>
  );
}

function SectionHeader({ title, action, onAction }: { title: string; action: string; onAction?: () => void }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-base font-semibold">{title}</h2>
      <button onClick={onAction} className="flex items-center gap-0.5 text-xs font-medium text-primary">
        {action} <ChevronRight className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

function InvestCard({
  label,
  value,
  delta,
  positive,
}: {
  label: string;
  value: number;
  delta: string;
  positive?: boolean;
}) {
  const { open } = useNav();
  return (
    <button onClick={() => open("portfolio")} className="text-left rounded-2xl border border-border/60 bg-card p-4 shadow-soft active:scale-95 transition-transform">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 font-display text-lg font-bold">{formatINR(value)}</p>
      <p
        className={`mt-0.5 text-xs font-semibold ${
          positive ? "text-success" : "text-destructive"
        }`}
      >
        {delta}
      </p>
    </button>
  );
}