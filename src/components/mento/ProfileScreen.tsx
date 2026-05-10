import {
  Sparkles,
  Sun,
  Moon,
  Flame,
  Bell,
  Lock,
  Download,
  Cloud,
  CreditCard,
  HelpCircle,
  ChevronRight,
  LogOut,
  Crown,
} from "lucide-react";
import { useTheme, type Theme } from "@/lib/mento/theme";
import { useAuth } from "@/lib/mento/auth";

function Row({
  Icon,
  label,
  meta,
  tint = "bg-secondary text-foreground",
}: {
  Icon: typeof Bell;
  label: string;
  meta?: React.ReactNode;
  tint?: string;
}) {
  return (
    <button className="flex w-full items-center gap-3 px-4 py-3.5">
      <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${tint}`}>
        <Icon className="h-4.5 w-4.5" />
      </span>
      <span className="flex-1 text-left text-sm font-medium">{label}</span>
      {meta ?? <ChevronRight className="h-4 w-4 text-muted-foreground" />}
    </button>
  );
}

function Toggle({ defaultOn = false }: { defaultOn?: boolean }) {
  return (
    <label className="relative inline-flex items-center">
      <input type="checkbox" defaultChecked={defaultOn} className="peer sr-only" />
      <span className="h-6 w-11 rounded-full bg-secondary transition-colors peer-checked:bg-primary" />
      <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-soft transition-transform peer-checked:translate-x-5" />
    </label>
  );
}

export function ProfileScreen() {
  const { user, signOut } = useAuth();
  const initials = user?.initials ?? "AS";
  const name = user?.name ?? "Aarav Sharma";
  const email = user?.email ?? "aarav.sharma@gmail.com";

  return (
    <div className="space-y-6 pb-32 pt-2">
      <h1 className="font-display text-2xl font-bold">Profile</h1>

      {/* Profile card */}
      <div className="rounded-3xl border border-border/60 bg-card p-5 shadow-card">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl gradient-hero font-display text-2xl font-bold text-primary-foreground shadow-glow">
              {initials}
            </div>
            <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full gradient-warm text-warning-foreground ring-2 ring-card">
              <Crown className="h-3 w-3" />
            </span>
          </div>
          <div className="flex-1">
            <p className="font-display text-lg font-bold">{name}</p>
            <p className="text-xs text-muted-foreground">{email}</p>
            {user?.phone && <p className="text-[11px] text-muted-foreground">{user.phone}</p>}
            <span className="mt-1.5 inline-block rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
              MENTO Pro
            </span>
          </div>
        </div>
      </div>

      {/* Pro upgrade */}
      <div className="overflow-hidden rounded-3xl gradient-primary p-5 text-primary-foreground shadow-elevated">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
            <Sparkles className="h-6 w-6" />
          </div>
          <div className="flex-1">
            <p className="font-display text-base font-bold">AI Pro Insights</p>
            <p className="text-xs text-primary-foreground/80">
              Unlock predictive analytics & smart goals
            </p>
          </div>
          <button className="rounded-full bg-white text-primary px-3 py-1.5 text-xs font-bold">
            Upgrade
          </button>
        </div>
      </div>

      {/* Preferences */}
      <Section title="Preferences">
        <ThemeRow />
        <Row Icon={Bell} label="Notifications" meta={<Toggle defaultOn />} tint="bg-warning/15 text-warning-foreground" />
        <Row Icon={Lock} label="Security & Privacy" tint="bg-destructive/10 text-destructive" />
      </Section>

      <Section title="Data">
        <Row Icon={Cloud} label="Cloud Sync" meta={<span className="text-xs text-success font-semibold">On</span>} tint="bg-info/10 text-info" />
        <Row Icon={Download} label="Export PDF Report" tint="bg-magenta/10 text-magenta" />
        <Row Icon={CreditCard} label="Linked Accounts" tint="bg-accent/10 text-accent" />
      </Section>

      <Section title="Support">
        <Row Icon={HelpCircle} label="Help Center" />
        <button
          onClick={signOut}
          className="flex w-full items-center gap-3 px-4 py-3.5"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
            <LogOut className="h-4 w-4" />
          </span>
          <span className="flex-1 text-left text-sm font-medium">Sign out</span>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        </button>
      </Section>

      <p className="pt-2 text-center text-[11px] text-muted-foreground">
        MENTO · v1.0.0 · Made with care
      </p>
    </div>
  );
}

function ThemeRow() {
  const { theme, setTheme } = useTheme();
  const opts: { id: Theme; label: string; Icon: typeof Sun }[] = [
    { id: "light", label: "Light", Icon: Sun },
    { id: "dark", label: "Dark", Icon: Moon },
    { id: "warm", label: "Warm", Icon: Flame },
  ];
  return (
    <div className="px-4 py-3.5">
      <div className="mb-2 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Sun className="h-4 w-4" />
        </span>
        <span className="flex-1 text-sm font-medium">Appearance</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {opts.map(({ id, label, Icon }) => {
          const active = theme === id;
          return (
            <button
              key={id}
              onClick={() => setTheme(id)}
              className={`flex flex-col items-center gap-1 rounded-2xl border p-2.5 transition ${
                active ? "border-primary bg-primary/5 shadow-soft" : "border-border bg-card"
              }`}
            >
              <Icon className={`h-4 w-4 ${active ? "text-primary" : "text-muted-foreground"}`} />
              <span className="text-[11px] font-semibold">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {title}
      </h3>
      <div className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-soft divide-y divide-border/60">
        {children}
      </div>
    </div>
  );
}