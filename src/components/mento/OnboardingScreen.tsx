import { useRef, useState } from "react";
import { ArrowRight, Camera, Check, Loader2, Sparkles, User as UserIcon } from "lucide-react";
import { useAuth } from "@/lib/mento/auth";
import { toast } from "sonner";

const PREFS = [
  { id: "budget", label: "Budgeting" },
  { id: "invest", label: "Investing" },
  { id: "save", label: "Savings goals" },
  { id: "bills", label: "Bill reminders" },
  { id: "ai", label: "AI insights" },
  { id: "crypto", label: "Crypto" },
];

export function OnboardingScreen() {
  const { user, updateUser } = useAuth();
  const [step, setStep] = useState(0);
  const [avatar, setAvatar] = useState<string | null>(user?.avatar ?? null);
  const [fullName, setFullName] = useState(user?.name ?? "");
  const [username, setUsername] = useState(user?.username ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [mobile, setMobile] = useState(user?.phone ?? "");
  const [prefs, setPrefs] = useState<string[]>(user?.preferences ?? []);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const totalSteps = 3;
  const progress = ((step + 1) / totalSteps) * 100;

  const togglePref = (id: string) =>
    setPrefs((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const onPickAvatar = (f: File | undefined) => {
    if (!f) return;
    const r = new FileReader();
    r.onload = () => setAvatar(String(r.result));
    r.readAsDataURL(f);
  };

  const next = () => {
    if (step === 0) {
      if (!fullName.trim()) return toast.error("Enter your full name");
      if (!username.trim()) return toast.error("Pick a username");
    }
    if (step === 1) {
      if (!email.trim()) return toast.error("Enter your email");
      if (mobile.replace(/\D/g, "").length < 10) return toast.error("Enter mobile number");
    }
    if (step < totalSteps - 1) {
      setStep(step + 1);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const initials = fullName
        .split(" ")
        .map((s) => s[0])
        .filter(Boolean)
        .slice(0, 2)
        .join("")
        .toUpperCase() || "M";
      updateUser({
        name: fullName.trim(),
        username: username.trim().replace(/^@/, ""),
        email: email.trim(),
        phone: mobile.startsWith("+") ? mobile : `+91 ${mobile}`,
        initials,
        avatar,
        preferences: prefs,
        onboarded: true,
      });
      toast.success("Profile created", { description: "Welcome to MENTO" });
    }, 800);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-0 opacity-50">
        <div className="absolute -top-32 right-0 h-80 w-80 rounded-full gradient-hero blur-3xl opacity-40" />
        <div className="absolute -bottom-32 -left-10 h-72 w-72 rounded-full gradient-warm blur-3xl opacity-25" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-md flex-col px-6 pb-8 pt-10">
        {/* Progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Step {step + 1} of {totalSteps}
            </p>
            <p className="text-[11px] font-semibold text-primary">{Math.round(progress)}%</p>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full gradient-primary transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {step === 0 && (
          <div className="flex flex-1 flex-col animate-fade-up">
            <h1 className="font-display text-3xl font-bold">Create your profile</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Make MENTO yours with a photo and name.
            </p>

            {/* Avatar */}
            <div className="mt-8 flex flex-col items-center">
              <button
                onClick={() => fileRef.current?.click()}
                className="group relative h-28 w-28 overflow-hidden rounded-3xl gradient-hero shadow-glow"
              >
                {avatar ? (
                  <img src={avatar} alt="" className="h-full w-full object-cover" />
                ) : (
                  <UserIcon className="absolute inset-0 m-auto h-10 w-10 text-primary-foreground/90" />
                )}
                <span className="absolute inset-x-0 bottom-0 flex h-9 items-center justify-center bg-black/40 text-[11px] font-semibold text-white backdrop-blur">
                  <Camera className="mr-1 h-3.5 w-3.5" /> Upload
                </span>
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => onPickAvatar(e.target.files?.[0])}
              />
              <p className="mt-3 text-[11px] text-muted-foreground">PNG / JPG · up to 5MB</p>
            </div>

            <div className="mt-8 space-y-4">
              <FloatField label="Full name" value={fullName} onChange={setFullName} placeholder="Aarav Sharma" />
              <FloatField
                label="Username"
                value={username}
                onChange={(v) => setUsername(v.replace(/\s/g, "").toLowerCase())}
                placeholder="@aarav"
                prefix="@"
              />
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="flex flex-1 flex-col animate-fade-up">
            <h1 className="font-display text-3xl font-bold">Contact details</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              We use these to keep your account secure.
            </p>

            <div className="mt-8 space-y-4">
              <FloatField
                label="Email address"
                type="email"
                value={email}
                onChange={setEmail}
                placeholder="you@example.com"
              />
              <FloatField
                label="Mobile number"
                value={mobile}
                onChange={setMobile}
                placeholder="+91 98765 43210"
                inputMode="tel"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-1 flex-col animate-fade-up">
            <h1 className="font-display text-3xl font-bold">Personalize</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Pick what matters most. We'll tailor your dashboard.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-2.5">
              {PREFS.map((p) => {
                const active = prefs.includes(p.id);
                return (
                  <button
                    key={p.id}
                    onClick={() => togglePref(p.id)}
                    className={`flex items-center justify-between rounded-2xl border p-4 text-sm font-semibold transition ${
                      active
                        ? "border-primary bg-primary/10 text-primary shadow-glow"
                        : "border-border bg-card text-foreground"
                    }`}
                  >
                    {p.label}
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                        active ? "border-primary bg-primary text-primary-foreground" : "border-border"
                      }`}
                    >
                      {active && <Check className="h-3 w-3" strokeWidth={3} />}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-2xl border border-primary/20 bg-primary/5 p-4">
              <div className="flex items-start gap-3">
                <Sparkles className="mt-0.5 h-4 w-4 text-primary" />
                <p className="text-xs text-foreground/90">
                  MENTO will use AI to surface insights based on your selections.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="mt-auto flex gap-3 pt-8">
          {step > 0 && (
            <button
              onClick={() => setStep(step - 1)}
              className="flex h-14 flex-1 items-center justify-center rounded-2xl border border-border bg-card text-sm font-semibold shadow-soft active:scale-[0.98]"
            >
              Back
            </button>
          )}
          <button
            onClick={next}
            disabled={loading}
            className="flex h-14 flex-[2] items-center justify-center gap-2 rounded-2xl gradient-primary text-base font-semibold text-primary-foreground shadow-glow transition active:scale-[0.98] disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <>
                {step === totalSteps - 1 ? "Finish" : "Continue"}
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

function FloatField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  prefix,
  inputMode,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  prefix?: string;
  inputMode?: "text" | "tel" | "email" | "numeric";
}) {
  const hasValue = value.length > 0;
  return (
    <div className="relative">
      <div className="flex items-center rounded-2xl border border-border bg-card px-4 pt-5 pb-2 shadow-soft focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/30">
        {prefix && <span className="mr-1 text-base font-semibold text-muted-foreground">{prefix}</span>}
        <input
          type={type}
          inputMode={inputMode}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent text-base font-semibold outline-none placeholder:text-muted-foreground/60"
        />
      </div>
      <label
        className={`pointer-events-none absolute left-4 transition-all ${
          hasValue
            ? "top-1.5 text-[10px] font-bold uppercase tracking-wider text-primary"
            : "top-4 text-sm text-muted-foreground"
        }`}
      >
        {prefix && hasValue ? "" : ""}
        {label}
      </label>
    </div>
  );
}