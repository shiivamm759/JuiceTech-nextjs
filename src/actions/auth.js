"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import {
  clearSessionCookie,
  hashPassword,
  setSessionCookie,
  verifyPassword,
} from "@/lib/auth";
import { validateLogin, validateRegistration } from "@/lib/validators";

export async function registerAction(_prevState, formData) {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  const confirmPassword = String(formData.get("confirmPassword") || "");

  const validation = validateRegistration({
    name,
    email,
    password,
    confirmPassword,
  });

  if (!validation.valid) {
    return {
      success: false,
      error: Object.values(validation.errors)[0],
      fieldErrors: validation.errors,
    };
  }

  try {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return {
        success: false,
        error: "An account with this email already exists.",
        fieldErrors: { email: "Email is already registered." },
      };
    }

    const user = await prisma.$transaction(async (tx) => {
      const createdUser = await tx.user.create({
        data: {
          name,
          email,
          password: hashPassword(password),
          role: "CUSTOMER",
        },
      });

      // Initialize a Digital Wallet with ₹500 welcome demo credit
      const wallet = await tx.wallet.create({
        data: {
          userId: createdUser.id,
          balance: 500,
        },
      });

      await tx.transaction.create({
        data: {
          walletId: wallet.id,
          amount: 500,
          type: "CREDIT",
          description: "JuiceTech Welcome Bonus (Demo Credit)",
          status: "Completed",
        },
      });

      return createdUser;
    });

    await setSessionCookie(user);
  } catch (error) {
    console.error("Registration error:", error);
    return {
      success: false,
      error: "Unable to create account right now. Please check database connectivity.",
    };
  }

  redirect("/dashboard");
}

export async function loginAction(_prevState, formData) {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  const redirectTo = String(formData.get("redirectTo") || "/dashboard");
  const expectedRole = String(formData.get("expectedRole") || "");

  const validation = validateLogin({ email, password });
  if (!validation.valid) {
    return {
      success: false,
      error: Object.values(validation.errors)[0],
      fieldErrors: validation.errors,
    };
  }

  let userRole = "CUSTOMER";
  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !verifyPassword(password, user.password)) {
      return {
        success: false,
        error: "Invalid email or password.",
      };
    }

    if (expectedRole && user.role !== expectedRole) {
      return {
        success: false,
        error:
          expectedRole === "ADMIN"
            ? "This account is not an Admin account. Please switch to Customer Login."
            : "This is an Admin account. Please switch to Admin Login.",
      };
    }

    userRole = user.role;
    await setSessionCookie(user);
    revalidatePath("/", "layout");
  } catch (error) {
    console.error("Login error:", error);
    return {
      success: false,
      error: "Unable to sign in right now. Please verify database connection.",
    };
  }

  if (userRole === "ADMIN") {
    redirect("/dashboard/admin");
  }

  const safeCustomerRedirect =
    redirectTo.startsWith("/dashboard") && !redirectTo.startsWith("/dashboard/admin")
      ? redirectTo
      : "/dashboard";
  redirect(safeCustomerRedirect);
}

export async function logoutAction() {
  await clearSessionCookie();
  revalidatePath("/", "layout");
  redirect("/login");
}
