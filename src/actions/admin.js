"use server";

import { revalidatePath } from "next/cache";
import { hasRole, requireUser } from "@/lib/auth";
import {
  adminCreateJuice,
  adminDeleteJuice,
  adminUpdateDeliveryStatus,
  adminUpdateJuicePrice,
  adminUpdateSubscriptionStatus,
} from "@/lib/services";

async function requireAdmin() {
  const user = await requireUser();
  if (!hasRole(user, ["ADMIN"])) {
    throw new Error("Forbidden: Admin access required.");
  }
  return user;
}

export async function updateDeliveryStatusAction(_prevState, formData) {
  try {
    await requireAdmin();
    const deliveryId = formData.get("deliveryId");
    const status = String(formData.get("status") || "");
    await adminUpdateDeliveryStatus(deliveryId, status);

    revalidatePath("/dashboard/admin");
    revalidatePath("/dashboard/deliveries");
    revalidatePath("/dashboard");
    return { success: true, message: `Delivery #${deliveryId} updated to ${status}.` };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

export async function updateSubscriptionStatusAction(_prevState, formData) {
  try {
    await requireAdmin();
    const subscriptionId = formData.get("subscriptionId");
    const status = String(formData.get("status") || "");
    await adminUpdateSubscriptionStatus(subscriptionId, status);

    revalidatePath("/dashboard/admin");
    revalidatePath("/dashboard/subscription");
    revalidatePath("/dashboard");
    return {
      success: true,
      message: `Subscription #${subscriptionId} updated to ${status}.`,
    };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

export async function updateJuicePriceAction(_prevState, formData) {
  try {
    await requireAdmin();
    const juiceId = formData.get("juiceId");
    const price = formData.get("price");
    const updated = await adminUpdateJuicePrice(juiceId, price);

    revalidatePath("/dashboard/admin");
    revalidatePath("/dashboard/planner");
    revalidatePath("/juices");
    revalidatePath("/");
    return {
      success: true,
      message: `${updated.name} price updated to ₹${updated.price}.`,
    };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

export async function createJuiceAction(_prevState, formData) {
  try {
    await requireAdmin();
    const name = String(formData.get("name") || "");
    const description = String(formData.get("description") || "");
    const ingredients = String(formData.get("ingredients") || "");
    const price = Number(formData.get("price") || 0);
    const category = String(formData.get("category") || "Fresh");
    const image = String(formData.get("image") || "/images/orange-sunrise.jpg");

    if (!name || !description || !ingredients || price < 20) {
      return {
        success: false,
        error: "Please fill all juice fields and set a valid price (min ₹20).",
      };
    }

    const juice = await adminCreateJuice({
      name,
      description,
      ingredients,
      price,
      category,
      image,
    });

    revalidatePath("/dashboard/admin");
    revalidatePath("/dashboard/planner");
    revalidatePath("/juices");
    revalidatePath("/");
    return { success: true, message: `Added "${juice.name}" to the JuiceTech menu.` };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

export async function deleteJuiceAction(_prevState, formData) {
  try {
    await requireAdmin();
    const juiceId = formData.get("juiceId");
    const deleted = await adminDeleteJuice(juiceId);

    revalidatePath("/dashboard/admin");
    revalidatePath("/dashboard/planner");
    revalidatePath("/juices");
    revalidatePath("/");
    return {
      success: true,
      message: `Deleted "${deleted.name}" from the JuiceTech menu.`,
    };
  } catch (error) {
    return { success: false, error: error.message };
  }
}
