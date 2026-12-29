"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { addExpense } from "@/actions/expense";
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

export default function AddExpensePage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [type, setType] = useState<"income" | "expense">("expense");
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

  const handleSubmit = async () => {
    const trimmedTitle = title.trim();
    const normalizedCategory = category.trim().toLowerCase();
    const parsedAmount = Number(amount);

    if (!trimmedTitle) {
      toast.error("Please enter a title");
      return;
    }

    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      toast.error("Please enter a valid positive amount");
      return;
    }

    if (!normalizedCategory) {
      toast.error("Please enter a category");
      return;
    }

    setSaving(true);
    try {
      await addExpense({
        title: trimmedTitle,
        amount: parsedAmount,
        category: normalizedCategory,
        type,
        currency,
      });

      toast.success("Transaction saved");
      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      toast.error("Failed to save transaction", {
        description:
          error instanceof Error ? error.message : "Please try again.",
      });
    } finally {
      setSaving(false);
    }
  };

  if (isChecking) {
    return (
      <div className="mx-auto max-w-3xl">
        <div className="animate-pulse space-y-4">
          <div className="h-9 w-24 rounded-lg bg-muted/50" />
          <div className="space-y-3 rounded-lg border border-border/70 bg-background/90 p-8">
            <div className="h-8 w-48 rounded bg-muted/50" />
            <div className="h-5 w-96 rounded bg-muted/50" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <Button variant="ghost" size="sm" asChild className="mb-4">
        <Link href="/dashboard">
          <ArrowLeft className="size-4" />
          Back to dashboard
        </Link>
      </Button>

      <Card className="border-border/70 bg-background/90 shadow-sm backdrop-blur">
        <CardHeader className="space-y-3">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border/70 bg-muted/40 px-3 py-1 text-xs font-medium text-muted-foreground">
            <Sparkles className="size-3.5 text-sky-500" />
            Fast transaction entry
          </div>
          <CardTitle className="text-3xl tracking-tight">Add expense</CardTitle>
          <CardDescription>
            Record a new income or expense entry to update your dashboard.
          </CardDescription>
        </CardHeader>

        <CardContent className="pb-6">
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
          >
            <div className="space-y-2">
              <label
                htmlFor="add-title"
                className="text-sm font-medium text-foreground"
              >
                Title
              </label>
              <input
                id="add-title"
                value={title}
                className="h-11 w-full rounded-xl border border-border/70 bg-background px-3 text-sm shadow-sm outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/20"
                placeholder="Coffee, rent, freelance income..."
                onChange={(e) => setTitle(e.target.value)}
                disabled={saving}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label
                  htmlFor="add-amount"
                  className="text-sm font-medium text-foreground"
                >
                  Amount
                </label>
                <input
                  id="add-amount"
                  value={amount}
                  className="h-11 w-full rounded-xl border border-border/70 bg-background px-3 text-sm shadow-sm outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/20"
                  placeholder="0"
                  type="number"
                  step="any"
                  min="0"
                  onChange={(e) => setAmount(e.target.value)}
                  disabled={saving}
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="add-category"
                  className="text-sm font-medium text-foreground"
                >
                  Category
                </label>
                <input
                  id="add-category"
                  value={category}
                  className="h-11 w-full rounded-xl border border-border/70 bg-background px-3 text-sm shadow-sm outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/20"
                  placeholder="Food, salary, transport..."
                  onChange={(e) => setCategory(e.target.value)}
                  disabled={saving}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="add-type"
                className="text-sm font-medium text-foreground"
              >
                Type
              </label>
              <select
                id="add-type"
                value={type}
                className="h-11 w-full rounded-xl border border-border/70 bg-background px-3 text-sm shadow-sm outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/20"
                onChange={(e) =>
                  setType(e.target.value as "income" | "expense")
                }
                disabled={saving}
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="add-currency"
                className="text-sm font-medium text-foreground"
              >
                Currency
              </label>
              <select
                id="add-currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                disabled={saving}
                className="h-11 w-full rounded-xl border border-border/70 bg-background px-3 text-sm shadow-sm outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/20"
              >
                {CURRENCIES.map((curr) => (
                  <option key={curr.code} value={curr.code}>
                    {curr.label}
                  </option>
                ))}
              </select>
            </div>

            <Button
              type="submit"
              className="w-full sm:w-auto"
              disabled={saving}
            >
              {saving ? "Saving..." : "Save transaction"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
