"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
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

export async function addCustomJuiceMenuAction(_prevState, formData) {
  await requireCustomerAction();

  const name = String(formData.get("name") || "").trim();
  const category = String(formData.get("category") || "Custom").trim();
  const ingredients = String(formData.get("ingredients") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const price = Number(formData.get("price") || 0);
  const image = String(formData.get("image") || "/images/orange-sunrise.jpg").trim();

  if (name.length < 2 || ingredients.length < 3 || description.length < 5) {
    return {
      success: false,
      error: "Please provide a valid juice name, ingredients, and description.",
    };
  }
  if (!Number.isFinite(price) || price < 20 || price > 2000) {
    return {
      success: false,
      error: "Price must be between ₹20 and ₹2,000.",
    };
  }

  try {
    const existing = await prisma.juice.findUnique({ where: { name } });
    if (existing) {
      return {
        success: false,
        error: `"${name}" is already on the juice menu.`,
      };
    }

    const created = await prisma.juice.create({
      data: {
        name,
        category,
        ingredients,
        description,
        price: Math.round(price),
        image: image.startsWith("/") ? image : "/images/orange-sunrise.jpg",
        popular: false,
      },
    });

    revalidatePath("/");
    revalidatePath("/juices");
    revalidatePath("/dashboard/planner");

    return {
      success: true,
      newJuiceId: created.id,
      message: `Added "${created.name}" (₹${created.price}) to the juice menu! You can select it above now.`,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || "Could not add menu item.",
    };
  }
}
