"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { setBudget } from "@/actions/budget";
import { useRouter } from "next/navigation";
import { ArrowLeft, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase/browser";
import { CURRENCIES } from "@/lib/currency";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function BudgetPage() {
  const router = useRouter();
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState("BDT");
  const [saving, setSaving] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const { data } = await supabase.auth.getSession();
      if (!data.session) {
        router.push("/login");
      }
      setIsChecking(false);
    };
    checkAuth();
  }, [router]);

  const save = async () => {
    const parsedAmount = Number(amount);
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      toast.error("Please enter a valid positive budget amount");
      return;
    }

    setSaving(true);
    try {
      await setBudget(parsedAmount, currency);
      toast.success("Budget updated");
      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      toast.error("Failed to save budget", {
        description:
          error instanceof Error ? error.message : "Please try again.",
      });
    } finally {
      setSaving(false);
    }
  };

  if (isChecking) {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="animate-pulse space-y-4">
          <div className="h-9 w-24 rounded-lg bg-muted/50" />
          <div className="space-y-3 rounded-lg border border-border/70 bg-background/90 p-8">
            <div className="h-8 w-48 rounded bg-muted/50" />
            <div className="h-5 w-72 rounded bg-muted/50" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Button variant="ghost" size="sm" asChild className="mb-4">
        <Link href="/dashboard">
          <ArrowLeft className="size-4" />
          Back to dashboard
        </Link>
      </Button>

      <Card className="border-border/70 bg-background/90 shadow-sm backdrop-blur">
        <CardHeader className="space-y-3">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border/70 bg-muted/40 px-3 py-1 text-xs font-medium text-muted-foreground">
            <Sparkles className="size-3.5 text-emerald-500" />
            Budget planner
          </div>
          <CardTitle className="text-3xl tracking-tight">
            Set Monthly Budget
          </CardTitle>
          <CardDescription>
            Give yourself a clear spending target and track what remains.
          </CardDescription>
        </CardHeader>

        <CardContent className="pb-6">
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              save();
            }}
          >
            <div className="space-y-2">
              <label
                htmlFor="budget-amount"
                className="text-sm font-medium text-foreground"
              >
                Budget Amount
              </label>
              <input
                id="budget-amount"
                type="number"
                step="any"
                min="0"
                value={amount}
                placeholder="Enter budget"
                className="h-11 w-full rounded-xl border border-border/70 bg-background px-3 text-sm shadow-sm outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/20"
                onChange={(e) => setAmount(e.target.value)}
                disabled={saving}
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="budget-currency"
                className="text-sm font-medium text-foreground"
              >
                Budget Currency
              </label>
              <select
                id="budget-currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                disabled={saving}
                className="h-11 w-full rounded-xl border border-border/70 bg-background px-3 text-sm shadow-sm outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/20"
              >
                {CURRENCIES.map((item) => (
                  <option key={item.code} value={item.code}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <Button type="submit" className="w-full" disabled={saving}>
              {saving ? "Saving..." : "Save Budget"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
