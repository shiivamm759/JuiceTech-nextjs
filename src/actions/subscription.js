"use server";

import { revalidatePath } from "next/cache";
import { requireCustomerAction } from "@/lib/auth";
import {
  createUserSubscription,
  pauseUserSubscription,
  resumeUserSubscription,
} from "@/lib/services";
import { validatePauseDates } from "@/lib/validators";

export async function subscribeAction(_prevState, formData) {
  const user = await requireCustomerAction();
  const planName = String(formData.get("planName") || "");
  const frequency = String(formData.get("frequency") || "Daily");

  try {
    const sub = await createUserSubscription(user.id, { planName, frequency });
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/subscription");
    revalidatePath("/dashboard/wallet");
    return {
      success: true,
      message: `${sub.planName} subscription activated!`,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || "Unable to activate subscription.",
    };
  }
}

export async function pauseSubscriptionAction(_prevState, formData) {
  const user = await requireCustomerAction();
  const subscriptionId = formData.get("subscriptionId");
  const pauseStartDate = String(formData.get("pauseStartDate") || "");
  const resumeDate = String(formData.get("resumeDate") || "");

  const validation = validatePauseDates({ pauseStartDate, resumeDate });
  if (!validation.valid) {
    return {
      success: false,
      error: Object.values(validation.errors)[0],
      fieldErrors: validation.errors,
    };
  }

  try {
    await pauseUserSubscription(user.id, subscriptionId, {
      pauseStartDate,
      resumeDate,
    });
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/subscription");
    return {
      success: true,
      message: "Subscription paused. Deliveries will automatically resume on your selected date.",
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || "Could not pause subscription.",
    };
  }
}

export async function resumeSubscriptionAction(_prevState, formData) {
  const user = await requireCustomerAction();
  const subscriptionId = formData.get("subscriptionId");

  try {
    await resumeUserSubscription(user.id, subscriptionId);
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/subscription");
    return {
      success: true,
      message: "Welcome back! Your subscription is Active again.",
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || "Could not resume subscription.",
    };
  }
}
