"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase/browser";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import AnimatedPrimaryButton from "@/components/ui/animated-primary-button";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const handleSignup = async () => {
    if (!email.trim()) {
      toast.error("Please enter your email");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
    });

    if (error) {
      toast.error("Signup failed", { description: error.message });
      setLoading(false);
      return;
    }
    // Show a confirmation indicator instructing the user to check their email
    setEmailSent(true);
    setLoading(false);
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-12rem)] max-w-6xl items-center justify-center py-10">
      <div className="grid w-full gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <Card className="overflow-hidden border-border/70 bg-background/85 shadow-[0_28px_80px_-36px_rgba(15,23,42,0.42)] backdrop-blur-xl">
          <CardHeader className="space-y-4 pb-2 pt-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              <Sparkles className="size-3.5 text-sky-500" />
              Create your account
            </div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Sign up
            </h1>
            <CardDescription className="max-w-md text-base leading-7">
              Start tracking your income, expenses, and monthly budgets in one
              place.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4 pb-6 pt-2">
            {emailSent ? (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Check your email</h3>
                <p className="text-sm text-muted-foreground">
                  We sent a confirmation link to <strong>{email}</strong>. Click
                  the link in the email to verify your account, then return to
                  the login page.
                </p>

                <div className="flex items-center gap-2">
                  <Button onClick={() => router.push("/login")} variant="ghost">
                    Go to login
                  </Button>
                </div>
              </div>
            ) : (
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSignup();
                }}
              >
                <div className="space-y-2">
                  <label
                    htmlFor="signup-email"
                    className="text-sm font-semibold text-foreground"
                  >
                    Email
                  </label>
                  <input
                    id="signup-email"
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
                    htmlFor="signup-password"
                    className="text-sm font-semibold text-foreground"
                  >
                    Password
                  </label>
                  <input
                    id="signup-password"
                    type="password"
                    autoComplete="new-password"
                    value={password}
                    className="h-12 w-full rounded-full border border-border/70 bg-background px-4 text-sm shadow-sm outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/20"
                    placeholder="At least 6 characters"
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loading}
                  />
                </div>

                <AnimatedPrimaryButton
                  type="submit"
                  className="w-full gap-2 rounded-full"
                  disabled={loading}
                >
                  {loading ? "Creating account..." : "Create account"}
                  <ArrowRight className="size-4" />
                </AnimatedPrimaryButton>

                <p className="text-sm text-muted-foreground">
                  Already have an account?{" "}
                  <Link
                    className="font-medium text-foreground underline underline-offset-4"
                    href="/login"
                  >
                    Login
                  </Link>
                </p>
              </form>
            )}
          </CardContent>
        </Card>

        <Card className="hidden overflow-hidden border-border/70 bg-background/75 shadow-[0_28px_80px_-36px_rgba(15,23,42,0.36)] backdrop-blur-xl lg:block">
          <CardContent className="flex h-full flex-col justify-center gap-8 p-8">
            <div className="space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Simple onboarding
              </p>
              <h2 className="max-w-md text-3xl font-semibold tracking-tight xl:text-4xl">
                Start tracking your money in under a minute.
              </h2>
              <p className="max-w-lg text-sm leading-7 text-muted-foreground">
                Create a free account to log income and expenses, stay on top of
                your monthly budget, and understand where your money goes.
              </p>
            </div>

            <div className="space-y-3 rounded-3xl border border-border/70 bg-muted/25 p-5 text-sm text-muted-foreground shadow-inner">
              <p>• Multi-currency tracking across BDT, USD, EUR, GBP, and INR</p>
              <p>• Monthly budgets with instant progress tracking</p>
              <p>• Clean CSV exports filtered by date range and category</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
