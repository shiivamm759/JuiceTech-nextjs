"use server";

import { revalidatePath } from "next/cache";
import { requireCustomerAction } from "@/lib/auth";
import { rechargeUserWallet } from "@/lib/services";
import { validateRechargeAmount } from "@/lib/validators";

export async function rechargeWalletAction(_prevState, formData) {
  const user = await requireCustomerAction();
  const amount = formData.get("amount");
  const method = String(formData.get("method") || "Simulated UPI Demo");

  const validation = validateRechargeAmount(amount);
  if (!validation.valid) {
    return {
      success: false,
      error: validation.error,
    };
  }

  try {
    const result = await rechargeUserWallet(user.id, validation.amount, method);
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/wallet");
    return {
      success: true,
      message: `Simulated payment successful! ₹${validation.amount} added. New balance: ₹${result.wallet.balance}.`,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || "Wallet recharge failed.",
    };
  }
}
