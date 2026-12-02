"use server";

import { revalidatePath } from "next/cache";
import { requireCustomerAction } from "@/lib/auth";
import { createUserJuicePlan, deleteUserJuicePlan } from "@/lib/services";
import { validateJuicePlan } from "@/lib/validators";

export async function addJuicePlanAction(_prevState, formData) {
  const user = await requireCustomerAction();

  const juiceId = formData.get("juiceId");
  const deliveryDate = String(formData.get("deliveryDate") || "");
  const frequency = String(formData.get("frequency") || "Daily");
  const deliveryTime = String(formData.get("deliveryTime") || "Morning");

  const validation = validateJuicePlan({
    juiceId,
    deliveryDate,
    frequency,
    deliveryTime,
  });

  if (!validation.valid) {
    return {
      success: false,
      error: Object.values(validation.errors)[0],
      fieldErrors: validation.errors,
    };
  }

  try {
    const plan = await createUserJuicePlan(user.id, {
      juiceId,
      deliveryDate,
      deliveryTime,
      frequency,
    });

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/planner");
    revalidatePath("/dashboard/deliveries");

    return {
      success: true,
      message: `${plan.juice.name} scheduled for ${new Date(
        plan.deliveryDate
      ).toLocaleDateString("en-IN", {
        weekday: "short",
        month: "short",
        day: "numeric",
      })} (${plan.deliveryTime}).`,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || "Could not save juice plan.",
    };
  }
}

export async function removeJuicePlanAction(planId) {
  const user = await requireCustomerAction();

  try {
    await deleteUserJuicePlan(user.id, planId);
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/planner");
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
}
