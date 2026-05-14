import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  XAxis,
  Tooltip,
} from "recharts";
import { Sparkles, TrendingUp, TrendingDown, Coffee, Receipt, Plane, ShoppingBag, MoreHorizontal } from "lucide-react";

const trend = [
  { d: "Mon", v: 1200 },
  { d: "Tue", v: 2400 },
  { d: "Wed", v: 1800 },
  { d: "Thu", v: 3200 },
  { d: "Fri", v: 2200 },
  { d: "Sat", v: 4100 },
  { d: "Sun", v: 1600 },
];

const months = [
  { m: "Jan", inc: 78, exp: 42 },
  { m: "Feb", inc: 82, exp: 38 },
  { m: "Mar", inc: 80, exp: 45 },
  { m: "Apr", inc: 84, exp: 31 },
  { m: "May", inc: 84, exp: 28 },
];

const categories = [
  { name: "Food", value: 12200, color: "var(--magenta)", Icon: Coffee },
  { name: "Bills", value: 7600, color: "var(--primary)", Icon: Receipt },
  { name: "Travel", value: 5800, color: "var(--accent)", Icon: Plane },
  { name: "Shopping", value: 3900, color: "var(--warning)", Icon: ShoppingBag },
  { name: "Other", value: 2070, color: "var(--success)", Icon: MoreHorizontal },
];

export function AnalyticsScreen() {
  return (
    <div className="space-y-6 pb-32 pt-2">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs text-muted-foreground">Overview</p>
          <h1 className="font-display text-2xl font-bold">Analytics</h1>
        </div>
        <div className="flex gap-1 rounded-full bg-secondary p-1">
          {["W", "M", "Y"].map((t, i) => (
            <button
              key={t}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                i === 1
                  ? "bg-card text-foreground shadow-soft"
                  : "text-muted-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Spend trend */}
      <div className="rounded-3xl border border-border/60 bg-card p-5 shadow-card">
        <div className="flex items-baseline justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Weekly spend</p>
            <p className="font-display text-2xl font-bold">₹16,500</p>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-success/10 px-2.5 py-1 text-xs font-semibold text-success">
            <TrendingDown className="h-3.5 w-3.5" />
            12% lower
          </span>
        </div>
        <div className="mt-4 h-40">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trend} margin={{ left: 0, right: 0, top: 4, bottom: 0 }}>
              <defs>
                <linearGradient id="grad1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="d"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
              />
              <Tooltip
                contentStyle={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: 12,
                  fontSize: 12,
                }}
              />
              <Area
                type="monotone"
                dataKey="v"
                stroke="var(--primary)"
                strokeWidth={2.5}
                fill="url(#grad1)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Premium Spending breakdown */}
      <PremiumBreakdown />

      {/* Monthly comparison */}
      <div className="rounded-3xl border border-border/60 bg-card p-5 shadow-card">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-base font-semibold">Income vs Expense</h3>
          <div className="flex gap-3 text-[11px]">
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-primary" /> Income
            </span>
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-magenta" /> Expense
            </span>
          </div>
        </div>
        <div className="h-44">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={months} barCategoryGap={18}>
              <XAxis
                dataKey="m"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
              />
              <Tooltip
                contentStyle={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: 12,
                  fontSize: 12,
                }}
              />
              <Bar dataKey="inc" fill="var(--primary)" radius={[8, 8, 0, 0]} />
              <Bar dataKey="exp" fill="var(--magenta)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI recommendations */}
      <div className="rounded-3xl gradient-primary p-[1.5px] shadow-card">
        <div className="rounded-[calc(1.5rem-1.5px)] bg-card p-5">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              AI Recommendations
            </p>
          </div>
          <ul className="mt-3 space-y-3 text-sm">
            <Recommendation
              icon={<TrendingUp className="h-4 w-4" />}
              text="Cut food delivery by ₹1,800 to hit your savings target."
            />
            <Recommendation
              icon={<Sparkles className="h-4 w-4" />}
              text="Move idle ₹15K from savings to a 7.1% liquid fund."
            />
            <Recommendation
              icon={<TrendingDown className="h-4 w-4" />}
              text="Subscriptions up 18% — review 3 inactive services."
            />
          </ul>
        </div>
      </div>
    </div>
  );
}

function Recommendation({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </span>
      <span className="text-foreground/90">{text}</span>
    </li>
  );
}

function PremiumBreakdown() {
  const total = categories.reduce((s, c) => s + c.value, 0);
  const top = categories.reduce((a, b) => (a.value > b.value ? a : b));
  return (
    <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card p-5 shadow-card">
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-12 bottom-0 h-40 w-40 rounded-full bg-magenta/10 blur-3xl" />

      <div className="relative mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-display text-base font-bold">Spending Breakdown</h3>
          <p className="text-[11px] text-muted-foreground">Smart category insights</p>
        </div>
        <span className="rounded-full border border-border bg-background/60 px-2.5 py-1 text-[10px] font-semibold backdrop-blur">
          May
        </span>
      </div>

      <div className="relative flex items-center gap-5">
        <div className="relative h-40 w-40 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <defs>
                {categories.map((c, i) => (
                  <linearGradient key={i} id={`pie-${i}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={c.color} stopOpacity={0.9} />
                    <stop offset="100%" stopColor={c.color} stopOpacity={0.55} />
                  </linearGradient>
                ))}
              </defs>
              <Pie
                data={categories}
                innerRadius={48}
                outerRadius={74}
                paddingAngle={4}
                dataKey="value"
                stroke="var(--card)"
                strokeWidth={2}
              >
                {categories.map((_, i) => (
                  <Cell key={i} fill={`url(#pie-${i})`} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Total</p>
            <p className="font-display text-lg font-bold">₹{(total / 1000).toFixed(1)}K</p>
            <p className="mt-0.5 text-[10px] font-semibold text-success">-12% MoM</p>
          </div>
        </div>

        <ul className="flex-1 space-y-2">
          {categories.map((c) => {
            const pct = Math.round((c.value / total) * 100);
            return (
              <li key={c.name}>
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 font-semibold">
                    <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
                    {c.name}
                  </span>
                  <span className="font-bold">{pct}%</span>
                </div>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${pct}%`,
                      background: `linear-gradient(90deg, ${c.color}, color-mix(in oklab, ${c.color} 60%, white))`,
                      boxShadow: `0 0 12px ${c.color}`,
                    }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="relative mt-5 grid grid-cols-3 gap-2">
        {categories.slice(0, 3).map((c) => (
          <div
            key={c.name}
            className="rounded-2xl border border-border/60 bg-background/40 p-3 backdrop-blur transition hover:scale-[1.03]"
          >
            <span
              className="flex h-7 w-7 items-center justify-center rounded-lg"
              style={{ background: `color-mix(in oklab, ${c.color} 18%, transparent)`, color: c.color }}
            >
              <c.Icon className="h-4 w-4" />
            </span>
            <p className="mt-2 text-[11px] text-muted-foreground">{c.name}</p>
            <p className="font-display text-sm font-bold">₹{(c.value / 1000).toFixed(1)}K</p>
          </div>
        ))}
      </div>

      <div className="relative mt-4 flex items-start gap-2.5 rounded-2xl border border-primary/30 bg-primary/5 p-3">
        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <p className="text-xs text-foreground/90">
          <span className="font-bold text-primary">{top.name}</span> takes{" "}
          <span className="font-bold">{Math.round((top.value / total) * 100)}%</span> of your spend. Try a weekly cap to save ~₹2,400.
        </p>
      </div>
    </div>
  );
}