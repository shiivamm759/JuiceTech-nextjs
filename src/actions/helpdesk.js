"use server";

import { revalidatePath } from "next/cache";
import { hasRole, requireCustomerAction, requireUser } from "@/lib/auth";
import {
  addSupportMessage,
  adminUpdateSupportTicket,
  createSupportTicket,
} from "@/lib/services";
import {
  TICKET_PRIORITIES,
  TICKET_STATUSES,
  validateSupportMessage,
  validateSupportTicket,
} from "@/lib/validators";

async function requireAdminAction() {
  const user = await requireUser();
  if (!hasRole(user, ["ADMIN"])) {
    throw new Error("Forbidden: Admin access required.");
  }
  return user;
}

export async function createTicketAction(_prevState, formData) {
  const user = await requireCustomerAction();

  const category = String(formData.get("category") || "");
  const subject = String(formData.get("subject") || "");
  const description = String(formData.get("description") || "");
  const orderId = String(formData.get("orderId") || "");

  const validation = validateSupportTicket({ category, subject, description });
  if (!validation.valid) {
    return { success: false, error: validation.error };
  }

  try {
    const ticket = await createSupportTicket(user.id, {
      category,
      subject,
      description,
      orderId,
    });

    revalidatePath("/dashboard/helpdesk");
    revalidatePath("/admin/helpdesk");
    return {
      success: true,
      message: `Support ticket ${ticket.ticketId} created! Our team will respond shortly.`,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message || "Failed to create support ticket.",
    };
  }
}

export async function sendCustomerMessageAction(_prevState, formData) {
  const user = await requireCustomerAction();
  const ticketCode = String(formData.get("ticketCode") || "");
  const message = String(formData.get("message") || "");

  const validation = validateSupportMessage(message);
  if (!validation.valid) {
    return { success: false, error: validation.error };
  }

  try {
    await addSupportMessage({ ticketCode, user, message });
    revalidatePath(`/dashboard/helpdesk/${ticketCode}`);
    revalidatePath("/dashboard/helpdesk");
    revalidatePath(`/admin/helpdesk/${ticketCode}`);
    revalidatePath("/admin/helpdesk");
    return { success: true, message: "Reply sent." };
  } catch (error) {
    return { success: false, error: error.message || "Failed to send message." };
  }
}

export async function adminReplyTicketAction(_prevState, formData) {
  const admin = await requireAdminAction();
  const ticketCode = String(formData.get("ticketCode") || "");
  const message = String(formData.get("message") || "");

  const validation = validateSupportMessage(message);
  if (!validation.valid) {
    return { success: false, error: validation.error };
  }

  try {
    await addSupportMessage({ ticketCode, user: admin, message });
    revalidatePath(`/admin/helpdesk/${ticketCode}`);
    revalidatePath("/admin/helpdesk");
    revalidatePath(`/dashboard/helpdesk/${ticketCode}`);
    revalidatePath("/dashboard/helpdesk");
    return { success: true, message: "Admin reply sent to customer." };
  } catch (error) {
    return { success: false, error: error.message || "Failed to send reply." };
  }
}

export async function adminUpdateTicketAction(_prevState, formData) {
  await requireAdminAction();
  const ticketCode = String(formData.get("ticketCode") || "");
  const status = String(formData.get("status") || "");
  const priority = String(formData.get("priority") || "");

  if (status && !TICKET_STATUSES.includes(status)) {
    return { success: false, error: "Invalid ticket status." };
  }
  if (priority && !TICKET_PRIORITIES.includes(priority)) {
    return { success: false, error: "Invalid ticket priority." };
  }

  try {
    await adminUpdateSupportTicket(ticketCode, { status, priority });
    revalidatePath(`/admin/helpdesk/${ticketCode}`);
    revalidatePath("/admin/helpdesk");
    revalidatePath(`/dashboard/helpdesk/${ticketCode}`);
    revalidatePath("/dashboard/helpdesk");
    return {
      success: true,
      message: `Ticket ${ticketCode} updated (${status}, ${priority} priority).`,
    };
  } catch (error) {
    return { success: false, error: error.message || "Failed to update ticket." };
  }
}
