"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireCustomerAction } from "@/lib/auth";

export async function updateProfileAction(_prevState, formData) {
  const user = await requireCustomerAction();
  const name = String(formData.get("name") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const address = String(formData.get("address") || "").trim();

  if (name.length < 2) {
    return {
      success: false,
      error: "Full name must be at least 2 characters.",
    };
  }

  try {
    await prisma.user.update({
      where: { id: user.id },
      data: {
        name,
        phone: phone || null,
        address: address || null,
      },
    });
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/profile");
    return {
      success: true,
      message: "Profile updated successfully.",
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || "Could not update profile.",
    };
  }
}
