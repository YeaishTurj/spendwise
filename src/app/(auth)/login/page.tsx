"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase/browser";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

import AnimatedPrimaryButton from "@/components/ui/animated-primary-button";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      toast.error("Please enter your email and password");
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      toast.error("Login failed", { description: error.message });
      setLoading(false);
      return;
    }

    router.push("/dashboard");
    router.refresh(); // Refresh server components to get updated auth state
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-12rem)] max-w-6xl items-center justify-center py-10">
      <div className="grid w-full gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <Card className="overflow-hidden border-border/70 bg-background/85 shadow-[0_28px_80px_-36px_rgba(15,23,42,0.42)] backdrop-blur-xl">
          <CardHeader className="space-y-4 pb-2 pt-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              <Sparkles className="size-3.5 text-emerald-500" />
              Welcome back
            </div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Login
            </h1>
            <CardDescription className="max-w-md text-base leading-7">
              Sign in to review spending, edit transactions, and keep your
              finances organized.
            </CardDescription>
          </CardHeader>

          <CardContent className="pb-6 pt-2">
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                handleLogin();
              }}
            >
              <div className="space-y-2">
                <label
                  htmlFor="login-email"
                  className="text-sm font-semibold text-foreground"
                >
                  Email
                </label>
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  className="h-12 w-full rounded-full border border-border/70 bg-background px-4 text-sm shadow-sm outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/20"
                  placeholder="you@example.com"
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="login-password"
                  className="text-sm font-semibold text-foreground"
                >
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  className="h-12 w-full rounded-full border border-border/70 bg-background px-4 text-sm shadow-sm outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/20"
                  placeholder="Password"
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                />
              </div>

              <AnimatedPrimaryButton
                type="submit"
                className="w-full gap-2 rounded-full"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Login"}
                <ArrowRight className="size-4" />
              </AnimatedPrimaryButton>

              <div className="flex items-center justify-between text-sm">
                <Link
                  className="font-medium text-foreground/80 underline underline-offset-4 transition hover:text-foreground"
                  href="/forgot-password"
                >
                  Forgot password?
                </Link>
                <Link
                  className="font-medium text-foreground underline underline-offset-4"
                  href="/signup"
                >
                  Create account
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card className="hidden overflow-hidden border-border/70 bg-background/75 shadow-[0_28px_80px_-36px_rgba(15,23,42,0.36)] backdrop-blur-xl lg:block">
          <CardContent className="flex h-full flex-col justify-center gap-8 p-8">
            <div className="space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Secure access
              </p>
              <h2 className="max-w-md text-3xl font-semibold tracking-tight xl:text-4xl">
                One clean place for your money overview.
              </h2>
              <p className="max-w-lg text-sm leading-7 text-muted-foreground">
                Track daily expenses, monitor monthly budgets, and visualize
                spending trends across currencies.
              </p>
            </div>

            <div className="space-y-3 rounded-3xl border border-border/70 bg-muted/25 p-5 shadow-inner">
              <div className="flex items-center gap-3 text-sm">
                <ShieldCheck className="size-4 shrink-0 text-emerald-600" />
                Your transactions are synced securely with your account.
              </div>
              <div className="flex items-center gap-3 text-sm">
                <ShieldCheck className="size-4 shrink-0 text-emerald-600" />
                Filter, edit, and export your spending history anytime.
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
