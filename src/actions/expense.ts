"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";

export async function addExpense(data: {
  title: string;
  amount: number;
  category: string;
  type: "income" | "expense";
  currency?: string;
}) {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData.user) {
    throw new Error("Unauthorized");
  }

  const title = data.title?.trim();
  const category = data.category?.trim().toLowerCase();

  if (!title) {
    throw new Error("Title is required");
  }

  if (!category) {
    throw new Error("Category is required");
  }

  if (!Number.isFinite(data.amount) || data.amount <= 0) {
    throw new Error("Amount must be a positive number");
  }

  const created = await prisma.expense.create({
    data: {
      ...data,
      title,
      category,
      userId: userData.user.id,
    },
  });

  revalidatePath("/dashboard");
  return created;
}

export async function deleteExpense(id: string) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();

  if (!data.user) {
    throw new Error("Unauthorized");
  }

  const result = await prisma.expense.deleteMany({
    where: { id, userId: data.user.id },
  });

  if (result.count === 0) {
    throw new Error("Expense not found");
  }

  revalidatePath("/dashboard");
  return result;
}

export async function updateExpense(
  id: string,
  data: {
    title?: string;
    amount?: number;
    category?: string;
    type?: "income" | "expense";
    currency?: string;
  },
) {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData.user) {
    throw new Error("Unauthorized");
  }

  if (
    data.amount !== undefined &&
    (!Number.isFinite(data.amount) || data.amount <= 0)
  ) {
    throw new Error("Amount must be a positive number");
  }

  const title = data.title !== undefined ? data.title.trim() : undefined;
  if (title !== undefined && !title) {
    throw new Error("Title is required");
  }

  const category =
    data.category !== undefined ? data.category.trim().toLowerCase() : undefined;
  if (category !== undefined && !category) {
    throw new Error("Category is required");
  }

  const result = await prisma.expense.updateMany({
    where: { id, userId: userData.user.id },
    data: {
      ...data,
      ...(title !== undefined ? { title } : {}),
      ...(category !== undefined ? { category } : {}),
    },
  });

  if (result.count === 0) {
    throw new Error("Expense not found");
  }

  revalidatePath("/dashboard");
  return result;
}
