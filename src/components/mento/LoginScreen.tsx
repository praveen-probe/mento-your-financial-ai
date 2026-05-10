import { useState, useRef, useEffect } from "react";
import { ArrowLeft, ArrowRight, Loader2, ShieldCheck, Sparkles } from "lucide-react";
import { MentoLogo } from "./Logo";
import { useAuth } from "@/lib/mento/auth";
import { toast } from "sonner";

type Step = "welcome" | "phone" | "otp";

export function LoginScreen() {
  const { signIn } = useAuth();
  const [step, setStep] = useState<Step>("welcome");
  const [loading, setLoading] = useState(false);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [googleEmail, setGoogleEmail] = useState<string | null>(null);

  useEffect(() => {
    if (step === "otp") otpRefs.current[0]?.focus();
  }, [step]);

  const handleGoogle = () => {
    setLoading(true);
    setTimeout(() => {
      setGoogleEmail("aarav.sharma@gmail.com");
      setLoading(false);
      setStep("phone");
      toast.success("Google account connected");
    }, 900);
  };

  const handleSendOtp = () => {
    if (phone.replace(/\D/g, "").length < 10) {
      toast.error("Enter a valid 10-digit number");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("otp");
      toast.success(`OTP sent to +91 ${phone}`, { description: "Use 123456 for demo" });
    }, 800);
  };

  const handleOtpChange = (i: number, v: string) => {
    const digit = v.replace(/\D/g, "").slice(-1);
    const next = [...otp];
    next[i] = digit;
    setOtp(next);
    if (digit && i < 5) otpRefs.current[i + 1]?.focus();
  };

  const handleVerify = () => {
    const code = otp.join("");
    if (code.length < 6) {
      toast.error("Enter the 6-digit code");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      signIn({
        name: "Aarav Sharma",
        email: googleEmail ?? "user@mento.app",
        phone: `+91 ${phone}`,
        initials: "AS",
      });
      toast.success("Welcome to MENTO");
    }, 700);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Ambient gradient background */}
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute -top-32 -left-20 h-80 w-80 rounded-full gradient-hero blur-3xl opacity-40" />
        <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full gradient-warm blur-3xl opacity-30" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-md flex-col px-6 pb-10 pt-12">
        {step !== "welcome" && (
          <button
            onClick={() => setStep(step === "otp" ? "phone" : "welcome")}
            className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl border border-border/60 bg-card/80 backdrop-blur shadow-soft"
            aria-label="Back"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
        )}

        {step === "welcome" && <Welcome onGoogle={handleGoogle} loading={loading} />}
        {step === "phone" && (
          <PhoneStep
            phone={phone}
            setPhone={setPhone}
            onContinue={handleSendOtp}
            loading={loading}
            email={googleEmail}
          />
        )}
        {step === "otp" && (
          <OtpStep
            otp={otp}
            onChange={handleOtpChange}
            refs={otpRefs}
            phone={phone}
            onVerify={handleVerify}
            onResend={() => toast.info("OTP resent")}
            loading={loading}
          />
        )}
      </div>
    </div>
  );
}

function Welcome({ onGoogle, loading }: { onGoogle: () => void; loading: boolean }) {
  return (
    <div className="flex flex-1 flex-col animate-fade-up">
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <MentoLogo className="h-20 w-20" />
        <h1 className="mt-6 font-display text-4xl font-bold tracking-tight">MENTO</h1>
        <p className="mt-2 text-sm text-muted-foreground">Smart finance. Smarter you.</p>

        <div className="mt-10 grid w-full grid-cols-3 gap-3">
          {[
            { Icon: Sparkles, label: "AI Insights" },
            { Icon: ShieldCheck, label: "Bank-grade" },
            { Icon: ArrowRight, label: "Auto-track" },
          ].map(({ Icon, label }) => (
            <div key={label} className="rounded-2xl border border-border/60 bg-card/70 p-3 text-center shadow-soft backdrop-blur">
              <Icon className="mx-auto h-5 w-5 text-primary" />
              <p className="mt-1.5 text-[11px] font-semibold">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <button
          onClick={onGoogle}
          disabled={loading}
          className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl border border-border bg-card text-sm font-semibold shadow-card transition active:scale-[0.98] disabled:opacity-60"
        >
          {loading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <>
              <GoogleIcon />
              Continue with Google
            </>
          )}
        </button>
        <p className="px-4 text-center text-[11px] leading-relaxed text-muted-foreground">
          By continuing you agree to MENTO's <span className="font-semibold text-foreground">Terms</span> and{" "}
          <span className="font-semibold text-foreground">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
}

function PhoneStep({
  phone, setPhone, onContinue, loading, email,
}: { phone: string; setPhone: (s: string) => void; onContinue: () => void; loading: boolean; email: string | null }) {
  return (
    <div className="flex flex-1 flex-col animate-fade-up">
      <h2 className="font-display text-3xl font-bold">Verify your phone</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        {email ? <>Signed in as <span className="font-semibold text-foreground">{email}</span>. </> : null}
        Add a phone number to secure your account.
      </p>

      <div className="mt-8">
        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Phone number</label>
        <div className="mt-2 flex items-center gap-2 rounded-2xl border border-border bg-card px-4 py-3 shadow-soft focus-within:ring-2 focus-within:ring-primary/40">
          <span className="text-sm font-semibold">🇮🇳 +91</span>
          <input
            inputMode="numeric"
            maxLength={10}
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
            placeholder="98765 43210"
            className="flex-1 bg-transparent text-base font-semibold outline-none placeholder:text-muted-foreground"
          />
        </div>
      </div>

      <div className="mt-auto pt-8">
        <button
          onClick={onContinue}
          disabled={loading}
          className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl gradient-primary text-base font-semibold text-primary-foreground shadow-glow transition active:scale-[0.98] disabled:opacity-60"
        >
          {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <>Send OTP <ArrowRight className="h-4 w-4" /></>}
        </button>
      </div>
    </div>
  );
}

function OtpStep({
  otp, onChange, refs, phone, onVerify, onResend, loading,
}: {
  otp: string[];
  onChange: (i: number, v: string) => void;
  refs: React.MutableRefObject<Array<HTMLInputElement | null>>;
  phone: string;
  onVerify: () => void;
  onResend: () => void;
  loading: boolean;
}) {
  return (
    <div className="flex flex-1 flex-col animate-fade-up">
      <h2 className="font-display text-3xl font-bold">Enter OTP</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        We sent a 6-digit code to <span className="font-semibold text-foreground">+91 {phone}</span>
      </p>

      <div className="mt-8 flex justify-between gap-2">
        {otp.map((d, i) => (
          <input
            key={i}
            ref={(el) => { refs.current[i] = el; }}
            value={d}
            onChange={(e) => onChange(i, e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !d && i > 0) refs.current[i - 1]?.focus();
            }}
            inputMode="numeric"
            maxLength={1}
            className="h-14 w-12 rounded-2xl border border-border bg-card text-center font-display text-xl font-bold shadow-soft outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
          />
        ))}
      </div>

      <button onClick={onResend} className="mt-5 self-start text-xs font-semibold text-primary">
        Didn't receive the code? Resend
      </button>

      <div className="mt-auto pt-8">
        <button
          onClick={onVerify}
          disabled={loading}
          className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl gradient-primary text-base font-semibold text-primary-foreground shadow-glow transition active:scale-[0.98] disabled:opacity-60"
        >
          {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <>Verify & Continue <ArrowRight className="h-4 w-4" /></>}
        </button>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.75h3.57c2.08-1.92 3.28-4.74 3.28-8.07z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.75c-.99.66-2.25 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.12c-.22-.66-.35-1.36-.35-2.12s.13-1.46.35-2.12V7.04H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.96l3.66-2.84z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.04l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z" />
    </svg>
  );
}