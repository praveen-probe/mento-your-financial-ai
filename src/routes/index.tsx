import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BottomNav, type Screen } from "@/components/mento/BottomNav";
import { HomeScreen } from "@/components/mento/HomeScreen";
import { AnalyticsScreen } from "@/components/mento/AnalyticsScreen";
import { AddScreen } from "@/components/mento/AddScreen";
import { ProfileScreen } from "@/components/mento/ProfileScreen";
import { SmsScreen } from "@/components/mento/SmsScreen";
import { RemindersScreen } from "@/components/mento/RemindersScreen";
import { LoginScreen } from "@/components/mento/LoginScreen";
import { OnboardingScreen } from "@/components/mento/OnboardingScreen";
import { DetailRouter } from "@/components/mento/DetailScreens";
import { ThemeProvider } from "@/lib/mento/theme";
import { AuthProvider, useAuth } from "@/lib/mento/auth";
import { NavProvider } from "@/lib/mento/nav";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MENTO — AI Finance, Investments & Reminders" },
      {
        name: "description",
        content:
          "MENTO is a premium AI-powered finance tracker, investment dashboard, and intelligent reminder assistant.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppGate />
        <Toaster />
      </AuthProvider>
    </ThemeProvider>
  );
}

function AppGate() {
  const { user, ready } = useAuth();
  if (!ready) return <div className="min-h-screen bg-background" />;
  if (!user) return <LoginScreen />;
  if (!user.onboarded) return <OnboardingScreen />;
  return (
    <NavProvider>
      <MainApp />
      <DetailRouter />
    </NavProvider>
  );
}

function MainApp() {
  const [screen, setScreen] = useState<Screen>("home");
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto min-h-screen max-w-md bg-background px-5">
        <div key={screen} className="animate-fade-up">
          {screen === "home" && <HomeScreen />}
          {screen === "analytics" && <AnalyticsScreen />}
          {screen === "add" && <AddScreen />}
          {screen === "sms" && <SmsScreen />}
          {screen === "reminders" && <RemindersScreen />}
          {screen === "profile" && <ProfileScreen />}
        </div>
      </div>
      <BottomNav active={screen} onChange={setScreen} />
    </div>
  );
}
