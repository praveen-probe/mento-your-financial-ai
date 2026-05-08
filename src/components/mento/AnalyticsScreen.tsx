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
import { Sparkles, TrendingUp, TrendingDown } from "lucide-react";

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
  { name: "Food", value: 12200, color: "var(--magenta)" },
  { name: "Bills", value: 7600, color: "var(--primary)" },
  { name: "Travel", value: 5800, color: "var(--accent)" },
  { name: "Shopping", value: 3900, color: "var(--warning)" },
  { name: "Other", value: 2070, color: "var(--success)" },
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

      {/* Category breakdown */}
      <div className="rounded-3xl border border-border/60 bg-card p-5 shadow-card">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-base font-semibold">Spending breakdown</h3>
          <span className="text-xs text-muted-foreground">May</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative h-36 w-36 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categories}
                  innerRadius={42}
                  outerRadius={66}
                  paddingAngle={3}
                  dataKey="value"
                  stroke="none"
                >
                  {categories.map((c) => (
                    <Cell key={c.name} fill={c.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                Total
              </p>
              <p className="font-display text-base font-bold">₹31.5K</p>
            </div>
          </div>
          <ul className="flex-1 space-y-2">
            {categories.map((c) => (
              <li key={c.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: c.color }}
                  />
                  <span className="text-xs text-foreground">{c.name}</span>
                </div>
                <span className="text-xs font-semibold text-muted-foreground">
                  ₹{(c.value / 1000).toFixed(1)}K
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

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