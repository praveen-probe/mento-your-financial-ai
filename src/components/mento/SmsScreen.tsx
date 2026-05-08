import { useMemo, useState } from "react";
import {
  Shield,
  ShieldCheck,
  Sparkles,
  MessageSquare,
  Trash2,
  Play,
  Lock,
  ArrowDownLeft,
  ArrowUpRight,
  Coffee,
  ShoppingBag,
  Car,
  Zap,
  Wallet,
  Receipt,
  Plane,
  Heart,
  ShoppingCart,
  TrendingUp,
  Building2,
  CircleDollarSign,
} from "lucide-react";
import {
  ingestSms,
  clearTxns,
  setPermission,
  usePermission,
  useTxns,
} from "@/lib/mento/txnStore";
import { SAMPLE_SMS, type Category, type ParsedTxn } from "@/lib/mento/smsParser";

const CATEGORY_META: Record<Category, { Icon: typeof Coffee; tint: string }> = {
  "Food & Drink": { Icon: Coffee, tint: "bg-warning/15 text-warning-foreground" },
  Shopping: { Icon: ShoppingBag, tint: "bg-magenta/10 text-magenta" },
  Transport: { Icon: Car, tint: "bg-info/10 text-info" },
  "Bills & Utilities": { Icon: Zap, tint: "bg-destructive/10 text-destructive" },
  Entertainment: { Icon: Play, tint: "bg-accent/10 text-accent" },
  Groceries: { Icon: ShoppingCart, tint: "bg-success/10 text-success" },
  Health: { Icon: Heart, tint: "bg-destructive/10 text-destructive" },
  Travel: { Icon: Plane, tint: "bg-primary/10 text-primary" },
  Salary: { Icon: Wallet, tint: "bg-success/10 text-success" },
  Transfer: { Icon: CircleDollarSign, tint: "bg-primary/10 text-primary" },
  Investment: { Icon: TrendingUp, tint: "bg-accent/10 text-accent" },
  Other: { Icon: Receipt, tint: "bg-secondary text-foreground" },
};

function inr(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}

function relativeTime(ts: number) {
  const d = Math.floor((Date.now() - ts) / 1000);
  if (d < 5) return "just now";
  if (d < 60) return `${d}s ago`;
  if (d < 3600) return `${Math.floor(d / 60)}m ago`;
  if (d < 86400) return `${Math.floor(d / 3600)}h ago`;
  return new Date(ts).toLocaleDateString();
}

export function SmsScreen() {
  const granted = usePermission();
  const txns = useTxns();
  const [draft, setDraft] = useState("");
  const [flash, setFlash] = useState<string | null>(null);

  const stats = useMemo(() => {
    const credit = txns.filter((t) => t.type === "credit").reduce((s, t) => s + t.amount, 0);
    const debit = txns.filter((t) => t.type === "debit").reduce((s, t) => s + t.amount, 0);
    return { credit, debit, net: credit - debit, count: txns.length };
  }, [txns]);

  const banks = useMemo(() => {
    const set = new Set(txns.map((t) => t.bank));
    return Array.from(set).slice(0, 4);
  }, [txns]);

  function handleParse(text: string) {
    const t = ingestSms(text);
    if (t) {
      setFlash(`${t.type === "credit" ? "Credited" : "Debited"} ${inr(t.amount)} · ${t.merchant}`);
      setTimeout(() => setFlash(null), 2200);
    } else {
      setFlash("Could not detect a transaction in that SMS");
      setTimeout(() => setFlash(null), 2200);
    }
  }

  function simulateNext() {
    const next = SAMPLE_SMS[txns.length % SAMPLE_SMS.length];
    handleParse(next);
  }

  function simulateAll() {
    SAMPLE_SMS.forEach((s, i) => setTimeout(() => ingestSms(s, Date.now() - i * 1000), i * 220));
  }

  return (
    <div className="space-y-6 pb-32 pt-2">
      <header>
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">Smart Inbox</p>
        <h1 className="font-display text-2xl font-bold">Auto Transactions</h1>
        <p className="mt-1 text-xs text-muted-foreground">
          AI reads your bank SMS and adds expenses & income — instantly, privately.
        </p>
      </header>

      {/* Permission card */}
      <section
        className={`relative overflow-hidden rounded-3xl p-5 shadow-elevated ${
          granted ? "gradient-hero text-primary-foreground" : "border border-border/60 bg-card"
        }`}
      >
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex items-start gap-3">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
              granted ? "bg-white/20 backdrop-blur" : "bg-primary/10 text-primary"
            }`}
          >
            {granted ? <ShieldCheck className="h-5 w-5" /> : <Shield className="h-5 w-5" />}
          </div>
          <div className="flex-1">
            <p className="font-display text-base font-bold">
              {granted ? "SMS Auto-Sync Active" : "Enable SMS Auto-Sync"}
            </p>
            <p
              className={`mt-1 text-xs ${
                granted ? "text-primary-foreground/85" : "text-muted-foreground"
              }`}
            >
              {granted
                ? "MENTO is reading bank SMS on-device. Nothing leaves your phone."
                : "Grant SMS read access so MENTO can detect debits & credits automatically."}
            </p>
            <div className="mt-3 flex items-center gap-2">
              <button
                onClick={() => setPermission(!granted)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                  granted
                    ? "bg-white text-primary"
                    : "gradient-primary text-primary-foreground shadow-soft"
                }`}
              >
                {granted ? "Pause" : "Grant access"}
              </button>
              <span
                className={`flex items-center gap-1 text-[11px] ${
                  granted ? "text-primary-foreground/85" : "text-muted-foreground"
                }`}
              >
                <Lock className="h-3 w-3" /> On-device · Encrypted
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Live stats */}
      <section className="grid grid-cols-3 gap-2.5">
        <Mini label="Detected" value={String(stats.count)} tint="bg-primary/10 text-primary" />
        <Mini label="Credited" value={inr(stats.credit)} tint="bg-success/10 text-success" />
        <Mini label="Debited" value={inr(stats.debit)} tint="bg-destructive/10 text-destructive" />
      </section>

      {/* Banks detected */}
      {banks.length > 0 && (
        <section className="rounded-3xl border border-border/60 bg-card p-4 shadow-soft">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Banks detected
          </p>
          <div className="flex flex-wrap gap-2">
            {banks.map((b) => (
              <span
                key={b}
                className="flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-semibold"
              >
                <Building2 className="h-3.5 w-3.5 text-primary" />
                {b}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Simulator */}
      <section className="rounded-3xl border border-border/60 bg-card p-4 shadow-card">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <p className="text-sm font-semibold">SMS Simulator</p>
        </div>
        <p className="mt-1 text-[11px] text-muted-foreground">
          Paste any bank SMS — or simulate one — to see MENTO parse it live.
        </p>
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="e.g. Rs 500 debited from SBI A/c at SWIGGY..."
          className="mt-3 w-full resize-none rounded-2xl border border-border bg-background px-3 py-2.5 text-xs leading-relaxed outline-none focus:border-primary"
          rows={3}
        />
        <div className="mt-2 flex flex-wrap gap-2">
          <button
            onClick={() => {
              if (draft.trim()) {
                handleParse(draft.trim());
                setDraft("");
              }
            }}
            className="rounded-full gradient-primary px-3.5 py-1.5 text-xs font-bold text-primary-foreground shadow-soft"
          >
            Parse SMS
          </button>
          <button
            onClick={simulateNext}
            className="rounded-full bg-secondary px-3.5 py-1.5 text-xs font-semibold"
          >
            Simulate next
          </button>
          <button
            onClick={simulateAll}
            className="rounded-full bg-secondary px-3.5 py-1.5 text-xs font-semibold"
          >
            Simulate batch
          </button>
          {txns.length > 0 && (
            <button
              onClick={clearTxns}
              className="ml-auto flex items-center gap-1 rounded-full bg-destructive/10 px-3 py-1.5 text-xs font-semibold text-destructive"
            >
              <Trash2 className="h-3.5 w-3.5" /> Clear
            </button>
          )}
        </div>
      </section>

      {/* Flash toast */}
      {flash && (
        <div className="animate-fade-up rounded-2xl gradient-primary px-4 py-3 text-xs font-semibold text-primary-foreground shadow-glow">
          {flash}
        </div>
      )}

      {/* Live feed */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-semibold">Live Activity</h2>
          <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-success/60" />
              <span className="relative h-2 w-2 rounded-full bg-success" />
            </span>
            Streaming
          </span>
        </div>

        {txns.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border/80 bg-card/40 p-8 text-center">
            <MessageSquare className="mx-auto h-8 w-8 text-muted-foreground" />
            <p className="mt-2 text-sm font-semibold">No transactions yet</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Tap “Simulate next” to see live SMS parsing.
            </p>
          </div>
        ) : (
          <ul className="space-y-2.5">
            {txns.map((t) => (
              <TxnCard key={t.id} t={t} />
            ))}
          </ul>
        )}
      </section>

      <p className="pt-2 text-center text-[11px] text-muted-foreground">
        🔒 Privacy-first · SMS parsing runs on-device · MENTO never uploads message contents
      </p>
    </div>
  );
}

function Mini({ label, value, tint }: { label: string; value: string; tint: string }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-card p-3 shadow-soft">
      <span
        className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${tint}`}
      >
        {label}
      </span>
      <p className="mt-1.5 font-display text-sm font-bold leading-tight">{value}</p>
    </div>
  );
}

function TxnCard({ t }: { t: ParsedTxn }) {
  const meta = CATEGORY_META[t.category];
  const Icon = meta.Icon;
  const isCredit = t.type === "credit";
  return (
    <li className="animate-fade-up overflow-hidden rounded-2xl border border-border/60 bg-card shadow-soft">
      <div className="flex items-center gap-3 p-3.5">
        <div
          className={`relative flex h-11 w-11 items-center justify-center rounded-2xl ${meta.tint}`}
        >
          <Icon className="h-5 w-5" />
          <span
            className={`absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full ring-2 ring-card ${
              isCredit ? "bg-success text-success-foreground" : "bg-destructive text-destructive-foreground"
            }`}
          >
            {isCredit ? (
              <ArrowDownLeft className="h-3 w-3" strokeWidth={3} />
            ) : (
              <ArrowUpRight className="h-3 w-3" strokeWidth={3} />
            )}
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <p className="truncate text-sm font-semibold">{t.merchant}</p>
            <span className="rounded-full bg-secondary px-1.5 py-0.5 text-[9px] font-semibold uppercase text-muted-foreground">
              {t.bank}
            </span>
          </div>
          <p className="truncate text-[11px] text-muted-foreground">
            {t.category} · {relativeTime(t.receivedAt)}
            {t.refId ? ` · Ref ${t.refId.slice(0, 8)}` : ""}
          </p>
        </div>
        <div className="text-right">
          <p
            className={`font-display text-sm font-bold ${
              isCredit ? "text-success" : "text-foreground"
            }`}
          >
            {isCredit ? "+" : "−"}
            {inr(t.amount)}
          </p>
          {t.balance !== undefined && (
            <p className="text-[10px] text-muted-foreground">Bal {inr(t.balance)}</p>
          )}
        </div>
      </div>
    </li>
  );
}
