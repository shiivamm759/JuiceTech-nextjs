"use server";

import { revalidatePath } from "next/cache";
import { requireCustomerAction } from "@/lib/auth";
import { createFeedback } from "@/lib/services";
import { validateFeedback } from "@/lib/validators";

export async function submitFeedbackAction(_prevState, formData) {
  const user = await requireCustomerAction();

  const category = String(formData.get("category") || "");
  const rating = formData.get("rating");
  const message = String(formData.get("message") || "");
  const orderId = String(formData.get("orderId") || "");

  const validation = validateFeedback({ category, rating, message });
  if (!validation.valid) {
    return { success: false, error: validation.error };
  }

  try {
    await createFeedback(user.id, {
      category,
      rating: validation.rating,
      message,
      orderId,
    });

    revalidatePath("/dashboard/feedback");
    revalidatePath("/admin/feedback");
    return {
      success: true,
      message: "Thank you for your feedback! Your review has been saved.",
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || "Unable to submit feedback right now.",
    };
  }
}
