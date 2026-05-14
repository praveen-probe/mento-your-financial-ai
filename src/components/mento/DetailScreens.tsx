import { useState, type ComponentType } from "react";
import { ArrowLeft, ArrowDownLeft, ArrowUpRight, Search, Plus, Copy, Share2, QrCode, Zap, Droplet, Wifi, Tv, Target, TrendingUp, TrendingDown, Filter, Bitcoin, BarChart3, PieChart as PieIcon, Wallet, Coffee, ShoppingBag, Car, Receipt, Sparkles } from "lucide-react";
import { useNav, type DetailScreen } from "@/lib/mento/nav";
import { Area, AreaChart, Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { toast } from "sonner";

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

export function DetailRouter() {
  const { detail, close } = useNav();
  if (!detail) return null;
  const map: Record<DetailScreen, ComponentType> = {
    send: SendMoney,
    receive: Receive,
    bills: Bills,
    goals: Goals,
    income: Income,
    expenses: Expenses,
    budget: Budget,
    portfolio: Portfolio,
  };
  const Page = map[detail];
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-background animate-fade-up">
      <div className="mx-auto min-h-screen max-w-md px-5 pb-12">
        <Header onBack={close} title={titleOf(detail)} />
        <Page />
      </div>
    </div>
  );
}

function titleOf(d: DetailScreen) {
  return {
    send: "Send Money",
    receive: "Receive",
    bills: "Bills",
    goals: "Goals",
    income: "Income",
    expenses: "Expenses",
    budget: "Monthly Budget",
    portfolio: "Portfolio",
  }[d];
}

function Header({ onBack, title }: { onBack: () => void; title: string }) {
  return (
    <header className="sticky top-0 z-10 -mx-5 mb-4 flex items-center gap-3 bg-background/80 px-5 py-3 backdrop-blur-xl">
      <button
        onClick={onBack}
        className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border/60 bg-card shadow-soft active:scale-95"
        aria-label="Back"
      >
        <ArrowLeft className="h-5 w-5" />
      </button>
      <h1 className="font-display text-lg font-bold">{title}</h1>
    </header>
  );
}

/* ---------------- Send Money ---------------- */
const beneficiaries = [
  { name: "Riya Patel", handle: "@riya", initials: "RP", tone: "bg-magenta/15 text-magenta" },
  { name: "Karan Mehta", handle: "@karan", initials: "KM", tone: "bg-primary/15 text-primary" },
  { name: "Anya Iyer", handle: "@anya", initials: "AI", tone: "bg-accent/15 text-accent" },
  { name: "Vikram Rao", handle: "@vikram", initials: "VR", tone: "bg-success/15 text-success" },
  { name: "Priya Singh", handle: "@priya", initials: "PS", tone: "bg-warning/15 text-warning-foreground" },
];
const recentTransfers = [
  { name: "Riya Patel", note: "Lunch split", amt: 480, when: "Today" },
  { name: "Karan Mehta", note: "Trip plan", amt: 2200, when: "Yesterday" },
  { name: "Anya Iyer", note: "Gift", amt: 1500, when: "May 8" },
];

function SendMoney() {
  return (
    <div className="space-y-6 pb-12 animate-fade-up">
      <div className="rounded-3xl gradient-hero p-5 text-primary-foreground shadow-elevated">
        <p className="text-[11px] uppercase tracking-widest text-primary-foreground/70">Available</p>
        <p className="mt-1 font-display text-3xl font-bold">{inr(248430)}</p>
        <div className="mt-4 flex items-center gap-2 rounded-2xl bg-white/15 p-2 backdrop-blur">
          <Search className="ml-2 h-4 w-4 text-primary-foreground/80" />
          <input
            placeholder="Search name, @username, UPI"
            className="flex-1 bg-transparent py-2 text-sm placeholder:text-primary-foreground/60 outline-none"
          />
        </div>
      </div>

      <Section title="Quick amount">
        <div className="grid grid-cols-4 gap-2">
          {[100, 500, 1000, 5000].map((a) => (
            <button
              key={a}
              onClick={() => toast.success(`₹${a.toLocaleString()} ready to send`)}
              className="rounded-2xl border border-border bg-card py-3 text-sm font-bold shadow-soft active:scale-95"
            >
              ₹{a.toLocaleString()}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Saved beneficiaries" action="Manage">
        <div className="-mx-5 flex gap-3 overflow-x-auto px-5 no-scrollbar">
          <button className="flex w-20 shrink-0 flex-col items-center gap-2">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-dashed border-border bg-card text-primary">
              <Plus className="h-5 w-5" />
            </span>
            <span className="text-[11px] font-medium">Add</span>
          </button>
          {beneficiaries.map((b) => (
            <button key={b.handle} className="flex w-20 shrink-0 flex-col items-center gap-2">
              <span className={`flex h-14 w-14 items-center justify-center rounded-2xl font-display text-base font-bold shadow-soft ${b.tone}`}>
                {b.initials}
              </span>
              <span className="truncate text-[11px] font-semibold">{b.name.split(" ")[0]}</span>
            </button>
          ))}
        </div>
      </Section>

      <Section title="Recent transfers" action="History">
        <ul className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-card divide-y divide-border/60">
          {recentTransfers.map((t) => (
            <li key={t.name + t.when} className="flex items-center gap-3 p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <ArrowUpRight className="h-5 w-5" />
              </span>
              <div className="flex-1 min-w-0">
                <p className="truncate text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.note} · {t.when}</p>
              </div>
              <p className="text-sm font-bold">{inr(t.amt)}</p>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}

/* ---------------- Receive ---------------- */
function Receive() {
  const upi = "aarav@mentobank";
  return (
    <div className="space-y-6 pb-12 animate-fade-up">
      <div className="overflow-hidden rounded-3xl border border-border/60 glass p-6 shadow-elevated">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Scan to pay me
        </p>
        <div className="mx-auto mt-4 flex h-56 w-56 items-center justify-center rounded-3xl bg-white p-4 shadow-glow">
          <FakeQR />
        </div>
        <p className="mt-4 text-center font-display text-base font-bold">{upi}</p>
        <div className="mt-4 flex gap-2">
          <button
            onClick={() => { navigator.clipboard?.writeText(upi); toast.success("UPI ID copied"); }}
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-2xl border border-border bg-card text-sm font-semibold shadow-soft active:scale-95"
          >
            <Copy className="h-4 w-4" /> Copy
          </button>
          <button
            onClick={() => toast.success("Share sheet opened")}
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-2xl gradient-primary text-sm font-semibold text-primary-foreground shadow-glow active:scale-95"
          >
            <Share2 className="h-4 w-4" /> Share
          </button>
        </div>
      </div>

      <Section title="Account details">
        <div className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-card divide-y divide-border/60">
          <KV k="Account holder" v="Aarav Sharma" />
          <KV k="Account number" v="•••• •••• 4821" copy />
          <KV k="IFSC" v="MENT0000123" copy />
          <KV k="Bank" v="MENTO Neo Bank" />
        </div>
      </Section>

      <Section title="Recent received">
        <ul className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-card divide-y divide-border/60">
          {[
            { n: "Acme Inc.", note: "Salary · May", amt: 84000 },
            { n: "Riya Patel", note: "Dinner split", amt: 480 },
            { n: "Refund · Amazon", note: "Order #1842", amt: 1299 },
          ].map((r) => (
            <li key={r.n} className="flex items-center gap-3 p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-success/10 text-success">
                <ArrowDownLeft className="h-5 w-5" />
              </span>
              <div className="flex-1">
                <p className="text-sm font-semibold">{r.n}</p>
                <p className="text-xs text-muted-foreground">{r.note}</p>
              </div>
              <p className="text-sm font-bold text-success">+{inr(r.amt)}</p>
            </li>
          ))}
        </ul>
      </Section>

      <button className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl border border-border bg-card text-sm font-semibold shadow-soft active:scale-[0.98]">
        <QrCode className="h-4 w-4" /> Request a specific amount
      </button>
    </div>
  );
}

function FakeQR() {
  // simple decorative QR-like pattern
  const cells = Array.from({ length: 25 * 25 }, (_, i) => (i * 9301 + 49297) % 233280 / 233280 > 0.55);
  return (
    <div className="grid h-full w-full grid-cols-25 gap-[1px]" style={{ gridTemplateColumns: "repeat(25, 1fr)" }}>
      {cells.map((on, i) => (
        <span key={i} className={on ? "bg-foreground" : "bg-transparent"} />
      ))}
    </div>
  );
}

/* ---------------- Bills ---------------- */
const billCats = [
  { id: "elec", name: "Electricity", Icon: Zap, due: "May 14", amt: 1840, color: "bg-warning/20 text-warning-foreground", overdue: false },
  { id: "water", name: "Water", Icon: Droplet, due: "May 18", amt: 420, color: "bg-info/15 text-info", overdue: false },
  { id: "net", name: "Internet", Icon: Wifi, due: "May 14", amt: 999, color: "bg-primary/15 text-primary", overdue: false },
  { id: "stream", name: "Netflix", Icon: Tv, due: "Tomorrow", amt: 649, color: "bg-magenta/15 text-magenta", overdue: false },
  { id: "spot", name: "Spotify", Icon: Tv, due: "May 22", amt: 199, color: "bg-success/15 text-success", overdue: false },
  { id: "gas", name: "Gas", Icon: Zap, due: "Overdue", amt: 720, color: "bg-destructive/15 text-destructive", overdue: true },
];

function Bills() {
  const total = billCats.reduce((s, b) => s + b.amt, 0);
  return (
    <div className="space-y-6 pb-12 animate-fade-up">
      <div className="rounded-3xl gradient-hero p-5 text-primary-foreground shadow-elevated">
        <p className="text-[11px] uppercase tracking-widest text-primary-foreground/70">Due this month</p>
        <p className="mt-1 font-display text-3xl font-bold">{inr(total)}</p>
        <p className="mt-1 text-xs text-primary-foreground/80">{billCats.length} bills · 1 overdue</p>
      </div>

      <Section title="All bills" action="Add">
        <div className="grid grid-cols-2 gap-3">
          {billCats.map((b) => (
            <button
              key={b.id}
              onClick={() => toast.success(`${b.name} payment started`)}
              className="rounded-3xl border border-border/60 bg-card p-4 text-left shadow-soft active:scale-[0.98]"
            >
              <div className="flex items-center justify-between">
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${b.color}`}>
                  <b.Icon className="h-5 w-5" />
                </span>
                {b.overdue && (
                  <span className="rounded-full bg-destructive/15 px-2 py-0.5 text-[10px] font-bold uppercase text-destructive">
                    Overdue
                  </span>
                )}
              </div>
              <p className="mt-3 text-sm font-semibold">{b.name}</p>
              <p className="text-[11px] text-muted-foreground">Due {b.due}</p>
              <p className="mt-1 font-display text-base font-bold">{inr(b.amt)}</p>
            </button>
          ))}
        </div>
      </Section>

      <div className="rounded-3xl border border-primary/30 bg-primary/5 p-4">
        <div className="flex items-start gap-3">
          <Sparkles className="mt-0.5 h-4 w-4 text-primary" />
          <p className="text-xs text-foreground/90">
            Enable AutoPay on Netflix and Spotify to save 5 mins each month.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Goals ---------------- */
const goals = [
  { id: "goa", name: "Goa Trip", saved: 32000, target: 60000, color: "var(--primary)", icon: "🌴" },
  { id: "iphone", name: "iPhone 16 Pro", saved: 78000, target: 130000, color: "var(--magenta)", icon: "📱" },
  { id: "emerg", name: "Emergency Fund", saved: 145000, target: 200000, color: "var(--accent)", icon: "🛡️" },
  { id: "bike", name: "Royal Enfield", saved: 18000, target: 215000, color: "var(--warning)", icon: "🏍️" },
];

function Goals() {
  return (
    <div className="space-y-6 pb-12 animate-fade-up">
      <div className="rounded-3xl gradient-hero p-5 text-primary-foreground shadow-elevated">
        <p className="text-[11px] uppercase tracking-widest text-primary-foreground/70">Total saved</p>
        <p className="mt-1 font-display text-3xl font-bold">{inr(273000)}</p>
        <p className="mt-1 text-xs text-primary-foreground/80">Across 4 active goals · +₹14,200 this month</p>
      </div>

      <button
        onClick={() => toast.success("New goal flow")}
        className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-primary/40 bg-primary/5 text-sm font-semibold text-primary active:scale-[0.98]"
      >
        <Plus className="h-4 w-4" /> Create new goal
      </button>

      <div className="space-y-4">
        {goals.map((g) => {
          const pct = Math.round((g.saved / g.target) * 100);
          return (
            <div key={g.id} className="rounded-3xl border border-border/60 bg-card p-5 shadow-card">
              <div className="flex items-center gap-4">
                <RingProgress pct={pct} color={g.color} icon={g.icon} />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-display text-base font-bold">{g.name}</p>
                    <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-bold">{pct}%</span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {inr(g.saved)} of {inr(g.target)}
                  </p>
                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-secondary">
                    <div className="h-full rounded-full" style={{ width: `${pct}%`, background: g.color }} />
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button className="flex-1 rounded-full gradient-primary px-3 py-1.5 text-xs font-bold text-primary-foreground">
                      <Target className="mr-1 inline h-3 w-3" /> Add money
                    </button>
                    <button className="rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold">Edit</button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function RingProgress({ pct, color, icon }: { pct: number; color: string; icon: string }) {
  const r = 30;
  const c = 2 * Math.PI * r;
  const offset = c - (pct / 100) * c;
  return (
    <div className="relative h-20 w-20 shrink-0">
      <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
        <circle cx="40" cy="40" r={r} fill="none" stroke="var(--secondary)" strokeWidth="6" />
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1s ease" }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-2xl">{icon}</span>
    </div>
  );
}

/* ---------------- Income ---------------- */
const incomeTrend = [
  { m: "Dec", v: 78 },
  { m: "Jan", v: 82 },
  { m: "Feb", v: 80 },
  { m: "Mar", v: 88 },
  { m: "Apr", v: 84 },
  { m: "May", v: 92 },
];
const incomeCats = [
  { name: "Salary", value: 84000, color: "var(--primary)" },
  { name: "Freelance", value: 18000, color: "var(--accent)" },
  { name: "Dividends", value: 4200, color: "var(--success)" },
  { name: "Interest", value: 1800, color: "var(--warning)" },
];

function Income() {
  const total = incomeCats.reduce((s, c) => s + c.value, 0);
  return (
    <div className="space-y-6 pb-12 animate-fade-up">
      <div className="rounded-3xl gradient-success p-5 text-primary-foreground shadow-elevated">
        <p className="text-[11px] uppercase tracking-widest text-primary-foreground/80">Income · May</p>
        <p className="mt-1 font-display text-3xl font-bold">{inr(total)}</p>
        <p className="mt-1 flex items-center gap-1 text-xs text-primary-foreground/90">
          <TrendingUp className="h-3.5 w-3.5" /> +9.5% vs last month
        </p>
      </div>

      <div className="rounded-3xl border border-border/60 bg-card p-5 shadow-card">
        <h3 className="text-base font-semibold">Monthly trend</h3>
        <div className="mt-3 h-44">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={incomeTrend}>
              <defs>
                <linearGradient id="incgrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--success)" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="var(--success)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="m" tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} />
              <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 12 }} />
              <Area type="monotone" dataKey="v" stroke="var(--success)" strokeWidth={2.5} fill="url(#incgrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <Section title="Categories">
        <ul className="space-y-2">
          {incomeCats.map((c) => (
            <li key={c.name} className="rounded-2xl border border-border/60 bg-card p-4 shadow-soft">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.color }} />
                  <span className="text-sm font-semibold">{c.name}</span>
                </div>
                <span className="font-display text-sm font-bold">{inr(c.value)}</span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                <div className="h-full rounded-full" style={{ width: `${(c.value / total) * 100}%`, background: c.color }} />
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Recent income">
        <ul className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-card divide-y divide-border/60">
          {[
            { n: "Salary · Acme Inc.", d: "May 1", a: 84000 },
            { n: "Freelance · Logo", d: "May 4", a: 12000 },
            { n: "Dividends · HDFC", d: "May 10", a: 2100 },
          ].map((r) => (
            <li key={r.n} className="flex items-center gap-3 p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-success/10 text-success">
                <Wallet className="h-5 w-5" />
              </span>
              <div className="flex-1">
                <p className="text-sm font-semibold">{r.n}</p>
                <p className="text-xs text-muted-foreground">{r.d}</p>
              </div>
              <p className="text-sm font-bold text-success">+{inr(r.a)}</p>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}

/* ---------------- Expenses ---------------- */
const expCats = [
  { name: "Food", value: 12200, color: "var(--magenta)", Icon: Coffee },
  { name: "Bills", value: 7600, color: "var(--primary)", Icon: Receipt },
  { name: "Travel", value: 5800, color: "var(--accent)", Icon: Car },
  { name: "Shopping", value: 3900, color: "var(--warning)", Icon: ShoppingBag },
  { name: "Other", value: 2070, color: "var(--success)", Icon: Wallet },
];

function Expenses() {
  const total = expCats.reduce((s, c) => s + c.value, 0);
  return (
    <div className="space-y-6 pb-12 animate-fade-up">
      <div className="rounded-3xl gradient-hero p-5 text-primary-foreground shadow-elevated">
        <p className="text-[11px] uppercase tracking-widest text-primary-foreground/70">Spent · May</p>
        <p className="mt-1 font-display text-3xl font-bold">{inr(total)}</p>
        <p className="mt-1 flex items-center gap-1 text-xs text-primary-foreground/80">
          <TrendingDown className="h-3.5 w-3.5" /> -12% vs last month
        </p>
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1">
        {["All", "Food", "Bills", "Travel", "Shopping"].map((f, i) => (
          <button
            key={f}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold ${
              i === 0 ? "gradient-primary text-primary-foreground shadow-soft" : "bg-secondary text-foreground"
            }`}
          >
            {f}
          </button>
        ))}
        <button className="ml-auto shrink-0 flex items-center gap-1 rounded-full bg-secondary px-3 py-2 text-xs font-semibold">
          <Filter className="h-3.5 w-3.5" /> Filter
        </button>
      </div>

      <div className="rounded-3xl border border-border/60 bg-card p-5 shadow-card">
        <h3 className="text-base font-semibold">Spending breakdown</h3>
        <div className="mt-3 flex items-center gap-4">
          <div className="relative h-36 w-36 shrink-0">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={expCats} innerRadius={42} outerRadius={66} paddingAngle={3} dataKey="value" stroke="none">
                  {expCats.map((c) => <Cell key={c.name} fill={c.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Total</p>
              <p className="font-display text-base font-bold">{inr(total)}</p>
            </div>
          </div>
          <ul className="flex-1 space-y-2">
            {expCats.map((c) => (
              <li key={c.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.color }} />
                  <span className="text-xs">{c.name}</span>
                </div>
                <span className="text-xs font-bold">{inr(c.value)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Section title="Recent transactions">
        <ul className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-card divide-y divide-border/60">
          {[
            { n: "Starbucks", c: "Food", a: 420, Icon: Coffee },
            { n: "Amazon", c: "Shopping", a: 2199, Icon: ShoppingBag },
            { n: "Uber", c: "Travel", a: 310, Icon: Car },
            { n: "Electricity", c: "Bills", a: 1840, Icon: Zap },
          ].map((t) => (
            <li key={t.n} className="flex items-center gap-3 p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-foreground">
                <t.Icon className="h-5 w-5" />
              </span>
              <div className="flex-1">
                <p className="text-sm font-semibold">{t.n}</p>
                <p className="text-xs text-muted-foreground">{t.c}</p>
              </div>
              <p className="text-sm font-bold">−{inr(t.a)}</p>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}

/* ---------------- Budget ---------------- */
const initialBudgets = [
  { name: "Food", spent: 12200, limit: 15000, color: "var(--magenta)" },
  { name: "Bills", spent: 7600, limit: 9000, color: "var(--primary)" },
  { name: "Travel", spent: 5800, limit: 6000, color: "var(--accent)" },
  { name: "Shopping", spent: 3900, limit: 5000, color: "var(--warning)" },
  { name: "Other", spent: 2070, limit: 5000, color: "var(--success)" },
];

function Budget() {
  const [budgets, setBudgets] = useState(initialBudgets);
  const totalLimit = budgets.reduce((s, b) => s + b.limit, 0);
  const totalSpent = budgets.reduce((s, b) => s + b.spent, 0);
  const remaining = totalLimit - totalSpent;
  return (
    <div className="space-y-6 pb-12 animate-fade-up">
      <div className="rounded-3xl gradient-hero p-5 text-primary-foreground shadow-elevated">
        <p className="text-[11px] uppercase tracking-widest text-primary-foreground/70">Monthly budget</p>
        <p className="mt-1 font-display text-3xl font-bold">{inr(totalLimit)}</p>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/20">
          <div className="h-full rounded-full bg-white" style={{ width: `${(totalSpent / totalLimit) * 100}%` }} />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-white/15 p-3 backdrop-blur">
            <p className="text-[11px] uppercase text-primary-foreground/70">Spent</p>
            <p className="mt-0.5 font-display text-base font-bold">{inr(totalSpent)}</p>
          </div>
          <div className="rounded-2xl bg-white/15 p-3 backdrop-blur">
            <p className="text-[11px] uppercase text-primary-foreground/70">Remaining</p>
            <p className="mt-0.5 font-display text-base font-bold">{inr(remaining)}</p>
          </div>
        </div>
      </div>

      <Section title="Category limits">
        <div className="space-y-3">
          {budgets.map((b, i) => {
            const pct = (b.spent / b.limit) * 100;
            const over = pct >= 100;
            const warn = pct >= 85 && !over;
            return (
              <div key={b.name} className="rounded-3xl border border-border/60 bg-card p-4 shadow-soft">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: b.color }} />
                    <p className="text-sm font-semibold">{b.name}</p>
                  </div>
                  <p className="text-xs font-bold">
                    {inr(b.spent)} <span className="text-muted-foreground">/ {inr(b.limit)}</span>
                  </p>
                </div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${Math.min(pct, 100)}%`,
                      background: over ? "var(--destructive)" : warn ? "var(--warning)" : b.color,
                    }}
                  />
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <input
                    type="range"
                    min={1000}
                    max={30000}
                    step={500}
                    value={b.limit}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setBudgets((arr) => arr.map((x, j) => (j === i ? { ...x, limit: v } : x)));
                    }}
                    className="flex-1 accent-[var(--primary)]"
                  />
                  <span className="w-16 text-right text-xs font-bold">{inr(b.limit)}</span>
                </div>
                {(warn || over) && (
                  <p className={`mt-2 text-[11px] font-semibold ${over ? "text-destructive" : "text-warning-foreground"}`}>
                    {over ? "Limit exceeded" : "Approaching limit"}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </Section>
    </div>
  );
}

/* ---------------- Portfolio ---------------- */
const portfolioPerf = [
  { d: "W1", v: 220 },
  { d: "W2", v: 235 },
  { d: "W3", v: 228 },
  { d: "W4", v: 252 },
  { d: "W5", v: 261 },
  { d: "W6", v: 274 },
];
const holdings = [
  { n: "TCS", t: "Stock", v: 38400, d: "+2.4%", up: true, Icon: BarChart3, color: "bg-primary/15 text-primary" },
  { n: "Reliance", t: "Stock", v: 42100, d: "+1.1%", up: true, Icon: BarChart3, color: "bg-primary/15 text-primary" },
  { n: "Bitcoin", t: "Crypto", v: 18200, d: "-1.2%", up: false, Icon: Bitcoin, color: "bg-warning/15 text-warning-foreground" },
  { n: "Parag Parikh Flexi", t: "Mutual Fund", v: 68420, d: "+0.8%", up: true, Icon: PieIcon, color: "bg-accent/15 text-accent" },
  { n: "Axis Small Cap", t: "Mutual Fund", v: 24300, d: "+1.5%", up: true, Icon: PieIcon, color: "bg-accent/15 text-accent" },
];

function Portfolio() {
  const total = holdings.reduce((s, h) => s + h.v, 0);
  return (
    <div className="space-y-6 pb-12 animate-fade-up">
      <div className="rounded-3xl gradient-hero p-5 text-primary-foreground shadow-elevated">
        <p className="text-[11px] uppercase tracking-widest text-primary-foreground/70">Portfolio value</p>
        <p className="mt-1 font-display text-3xl font-bold">{inr(total)}</p>
        <p className="mt-1 flex items-center gap-1 text-xs text-primary-foreground/80">
          <TrendingUp className="h-3.5 w-3.5" /> +₹14,820 (+7.6%) all-time
        </p>
        <div className="mt-4 h-28">
          <ResponsiveContainer>
            <AreaChart data={portfolioPerf}>
              <defs>
                <linearGradient id="pgrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fff" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#fff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="v" stroke="#fff" strokeWidth={2.5} fill="url(#pgrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { l: "Stocks", v: 80500, d: "+1.7%" },
          { l: "Mutual", v: 92720, d: "+1.0%" },
          { l: "Crypto", v: 18200, d: "-1.2%" },
        ].map((c) => (
          <div key={c.l} className="rounded-2xl border border-border/60 bg-card p-3 shadow-soft">
            <p className="text-[11px] text-muted-foreground">{c.l}</p>
            <p className="mt-1 font-display text-sm font-bold">{inr(c.v)}</p>
            <p className={`text-[10px] font-bold ${c.d.startsWith("+") ? "text-success" : "text-destructive"}`}>{c.d}</p>
          </div>
        ))}
      </div>

      <Section title="Holdings">
        <ul className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-card divide-y divide-border/60">
          {holdings.map((h) => (
            <li key={h.n} className="flex items-center gap-3 p-4">
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${h.color}`}>
                <h.Icon className="h-5 w-5" />
              </span>
              <div className="flex-1 min-w-0">
                <p className="truncate text-sm font-semibold">{h.n}</p>
                <p className="text-xs text-muted-foreground">{h.t}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold">{inr(h.v)}</p>
                <p className={`text-[11px] font-bold ${h.up ? "text-success" : "text-destructive"}`}>{h.d}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}

/* ---------------- Shared bits ---------------- */
function Section({ title, action, children }: { title: string; action?: string; children: React.ReactNode }) {
  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-base font-semibold">{title}</h2>
        {action && <button className="text-xs font-semibold text-primary">{action}</button>}
      </div>
      {children}
    </section>
  );
}

function KV({ k, v, copy }: { k: string; v: string; copy?: boolean }) {
  return (
    <div className="flex items-center justify-between px-4 py-3.5">
      <span className="text-xs text-muted-foreground">{k}</span>
      <span className="flex items-center gap-2 text-sm font-semibold">
        {v}
        {copy && (
          <button
            onClick={() => { navigator.clipboard?.writeText(v); toast.success(`${k} copied`); }}
            className="text-muted-foreground"
            aria-label={`Copy ${k}`}
          >
            <Copy className="h-3.5 w-3.5" />
          </button>
        )}
      </span>
    </div>
  );
}