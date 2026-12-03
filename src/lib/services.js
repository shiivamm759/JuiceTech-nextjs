import { prisma, withDbRetry } from "./prisma";
import { FALLBACK_JUICES, SUBSCRIPTION_PLANS } from "./fallbackData";

/**
 * Shared business logic & database operations (used by both Server Actions and REST APIs).
 */

export async function getAllJuices() {
  try {
    const juices = await prisma.juice.findMany({
      orderBy: [{ popular: "desc" }, { id: "asc" }],
    });
    if (juices.length > 0) return juices;
    return FALLBACK_JUICES;
  } catch (error) {
    console.warn("getAllJuices fallback used:", error.message);
    return FALLBACK_JUICES;
  }
}

export async function getJuiceById(id) {
  const numericId = Number(id);
  if (Number.isNaN(numericId)) return null;

  try {
    const juice = await prisma.juice.findUnique({
      where: { id: numericId },
    });
    if (juice) return juice;
    return FALLBACK_JUICES.find((j) => j.id === numericId) || null;
  } catch (error) {
    console.warn("getJuiceById fallback used:", error.message);
    return FALLBACK_JUICES.find((j) => j.id === numericId) || null;
  }
}

export async function getUserSubscriptions(userId) {
  return withDbRetry(() =>
    prisma.subscription.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    })
  );
}

export async function getActiveSubscription(userId) {
  const subs = await withDbRetry(() =>
    prisma.subscription.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 1,
    })
  );
  return subs[0] || null;
}

export async function createUserSubscription(userId, { planName, frequency }) {
  const plan = SUBSCRIPTION_PLANS.find((p) => p.name === planName);
  if (!plan) {
    throw new Error("Invalid subscription plan selected.");
  }

  const startDate = new Date();
  const endDate = new Date();
  endDate.setDate(startDate.getDate() + plan.durationDays);

  return prisma.$transaction(async (tx) => {
    const wallet = await tx.wallet.findUnique({ where: { userId } });
    if (!wallet || wallet.balance < plan.price) {
      throw new Error(
        `Insufficient wallet balance. ${plan.name} plan costs ₹${plan.price}, your balance is ₹${wallet?.balance ?? 0}. Please recharge your wallet first.`
      );
    }

    // Mark any previous Active/Paused subscription as Expired
    await tx.subscription.updateMany({
      where: { userId, status: { in: ["Active", "Paused"] } },
      data: { status: "Expired" },
    });

    await tx.wallet.update({
      where: { id: wallet.id },
      data: { balance: { decrement: plan.price } },
    });

    await tx.transaction.create({
      data: {
        walletId: wallet.id,
        amount: plan.price,
        type: "DEBIT",
        description: `${plan.name} Subscription (${frequency || plan.frequency})`,
        status: "Completed",
      },
    });

    return tx.subscription.create({
      data: {
        userId,
        planName: plan.name,
        price: plan.price,
        startDate,
        endDate,
        status: "Active",
        frequency: frequency || plan.frequency,
      },
    });
  });
}

export async function pauseUserSubscription(userId, subscriptionId, { pauseStartDate, resumeDate }) {
  const sub = await prisma.subscription.findFirst({
    where: { id: Number(subscriptionId), userId },
  });
  if (!sub) {
    throw new Error("Subscription not found.");
  }
  if (sub.status === "Expired") {
    throw new Error("Expired subscriptions cannot be paused.");
  }

  return prisma.subscription.update({
    where: { id: sub.id },
    data: {
      status: "Paused",
      pauseStartDate: new Date(pauseStartDate),
      resumeDate: new Date(resumeDate),
    },
  });
}

export async function resumeUserSubscription(userId, subscriptionId) {
  const sub = await prisma.subscription.findFirst({
    where: { id: Number(subscriptionId), userId },
  });
  if (!sub) {
    throw new Error("Subscription not found.");
  }
  if (sub.status === "Expired") {
    throw new Error("Expired subscriptions cannot be resumed.");
  }

  return prisma.subscription.update({
    where: { id: sub.id },
    data: {
      status: "Active",
      pauseStartDate: null,
      resumeDate: null,
    },
  });
}

export async function getUserWallet(userId) {
  return withDbRetry(async () => {
    let wallet = await prisma.wallet.findUnique({
      where: { userId },
      include: {
        transactions: {
          orderBy: { createdAt: "desc" },
          take: 25,
        },
      },
    });

    if (!wallet) {
      wallet = await prisma.wallet.create({
        data: { userId, balance: 0 },
        include: { transactions: true },
      });
    }

    return wallet;
  });
}

export async function rechargeUserWallet(userId, amount, method = "Simulated UPI") {
  const numericAmount = Number(amount);
  if (!Number.isInteger(numericAmount) || numericAmount < 50 || numericAmount > 50000) {
    throw new Error("Recharge amount must be between ₹50 and ₹50,000.");
  }

  return prisma.$transaction(async (tx) => {
    let wallet = await tx.wallet.findUnique({ where: { userId } });
    if (!wallet) {
      wallet = await tx.wallet.create({ data: { userId, balance: 0 } });
    }

    const updatedWallet = await tx.wallet.update({
      where: { id: wallet.id },
      data: { balance: { increment: numericAmount } },
    });

    const transaction = await tx.transaction.create({
      data: {
        walletId: wallet.id,
        amount: numericAmount,
        type: "CREDIT",
        description: `Simulated Wallet Recharge (${method})`,
        status: "Completed",
      },
    });

    return { wallet: updatedWallet, transaction };
  });
}

export async function getUserTransactions(userId) {
  return withDbRetry(async () => {
    const wallet = await prisma.wallet.findUnique({
      where: { userId },
    });
    if (!wallet) return [];

    return prisma.transaction.findMany({
      where: { walletId: wallet.id },
      orderBy: { createdAt: "desc" },
    });
  });
}

export async function getUserDeliveries(userId) {
  return withDbRetry(() =>
    prisma.delivery.findMany({
      where: { userId },
      include: { juice: true },
      orderBy: { deliveryDate: "desc" },
    })
  );
}

export async function getUserJuicePlans(userId) {
  return withDbRetry(() =>
    prisma.juicePlan.findMany({
      where: { userId },
      include: { juice: true },
      orderBy: { deliveryDate: "asc" },
    })
  );
}

export async function createUserJuicePlan(userId, { juiceId, deliveryDate, deliveryTime, frequency }) {
  const juice = await prisma.juice.findUnique({
    where: { id: Number(juiceId) },
  });
  if (!juice) {
    throw new Error("Selected juice was not found.");
  }

  const parsedDate = new Date(deliveryDate);

  return prisma.$transaction(async (tx) => {
    const plan = await tx.juicePlan.create({
      data: {
        userId,
        juiceId: juice.id,
        deliveryDate: parsedDate,
        deliveryTime,
        frequency,
      },
      include: { juice: true },
    });

    await tx.delivery.create({
      data: {
        userId,
        juiceId: juice.id,
        deliveryDate: parsedDate,
        deliveryTime,
        status: "Scheduled",
      },
    });

    return plan;
  });
}

export async function deleteUserJuicePlan(userId, planId) {
  const existing = await prisma.juicePlan.findFirst({
    where: { id: Number(planId), userId },
  });
  if (!existing) {
    throw new Error("Juice plan entry not found.");
  }
  await prisma.juicePlan.delete({ where: { id: existing.id } });
  return true;
}

export async function getDashboardData(userId) {
  const [subscription, wallet, plans, deliveries] = await Promise.all([
    getActiveSubscription(userId),
    getUserWallet(userId),
    getUserJuicePlans(userId),
    getUserDeliveries(userId),
  ]);

  const completedDeliveries = deliveries.filter((d) => d.status === "Delivered").length;
  const scheduledDeliveries = deliveries.filter((d) => d.status === "Scheduled").length;

  const totalSpent = wallet.transactions
    .filter((t) => t.type === "DEBIT" && t.status === "Completed")
    .reduce((sum, t) => sum + t.amount, 0);

  const upcomingPlan = plans.find((p) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return new Date(p.deliveryDate) >= today;
  }) || plans[0] || null;

  return {
    subscription,
    wallet,
    plans,
    deliveries,
    stats: {
      completedDeliveries,
      remainingDeliveries: scheduledDeliveries,
      totalSpent,
      subscriptionStatus: subscription?.status || "No Plan",
    },
    upcomingPlan,
  };
}

/**
 * Admin-only platform-wide data & management operations (RBAC).
 */
export async function getAdminDashboardData() {
  return withDbRetry(async () => {
    const [users, subscriptions, deliveries, juices] = await Promise.all([
      prisma.user.findMany({
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          phone: true,
          address: true,
          createdAt: true,
          wallet: { select: { balance: true } },
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.subscription.findMany({
        include: {
          user: { select: { id: true, name: true, email: true } },
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.delivery.findMany({
        include: {
          user: { select: { id: true, name: true, email: true } },
          juice: { select: { id: true, name: true, price: true } },
        },
        orderBy: { deliveryDate: "desc" },
      }),
      prisma.juice.findMany({
        orderBy: { id: "asc" },
      }),
    ]);

    return { users, subscriptions, deliveries, juices };
  });
}

export async function adminUpdateDeliveryStatus(deliveryId, status) {
  const allowed = ["Scheduled", "Delivered", "Skipped"];
  if (!allowed.includes(status)) {
    throw new Error("Invalid delivery status.");
  }
  return withDbRetry(() =>
    prisma.delivery.update({
      where: { id: Number(deliveryId) },
      data: { status },
    })
  );
}

export async function adminUpdateSubscriptionStatus(subscriptionId, status) {
  const allowed = ["Active", "Paused", "Expired"];
  if (!allowed.includes(status)) {
    throw new Error("Invalid subscription status.");
  }
  return withDbRetry(() =>
    prisma.subscription.update({
      where: { id: Number(subscriptionId) },
      data: {
        status,
        ...(status === "Active" ? { pauseStartDate: null, resumeDate: null } : {}),
      },
    })
  );
}

export async function adminCreateJuice({
  name,
  description,
  ingredients,
  price,
  category,
  image,
}) {
  const cleanName = name.trim();
  return withDbRetry(async () => {
    const existing = await prisma.juice.findUnique({ where: { name: cleanName } });
    if (existing) {
      throw new Error(`"${cleanName}" already exists on the juice menu.`);
    }

    return prisma.juice.create({
      data: {
        name: cleanName,
        description: description.trim(),
        ingredients: ingredients.trim(),
        price: Number(price),
        category: category.trim() || "Fresh",
        image: image?.trim() || "/images/orange-sunrise.jpg",
        popular: false,
      },
    });
  });
}

export async function adminUpdateJuicePrice(juiceId, price) {
  const numPrice = Number(price);
  if (!Number.isFinite(numPrice) || numPrice < 20) {
    throw new Error("Price must be at least ₹20.");
  }
  return withDbRetry(() =>
    prisma.juice.update({
      where: { id: Number(juiceId) },
      data: { price: Math.round(numPrice) },
    })
  );
}

export async function adminDeleteJuice(juiceId) {
  const id = Number(juiceId);
  if (Number.isNaN(id)) {
    throw new Error("Invalid juice ID.");
  }
  return withDbRetry(() =>
    prisma.juice.delete({
      where: { id },
    })
  );
}

/**
 * ============================================================================
 * HELPDESK / CUSTOMER SUPPORT SERVICES
 * ============================================================================
 */

function generateUniqueTicketCode() {
  const year = new Date().getFullYear();
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `JT-${year}-${rand}`;
}

export async function createSupportTicket(
  userId,
  { category, subject, description, orderId }
) {
  const ticketId = generateUniqueTicketCode();
  const cleanSubject = subject.trim();
  const cleanDescription = description.trim();
  const cleanOrderId = orderId ? orderId.trim() : null;

  return withDbRetry(() =>
    prisma.supportTicket.create({
      data: {
        ticketId,
        userId,
        category,
        subject: cleanSubject,
        description: cleanDescription,
        orderId: cleanOrderId || null,
        status: "Open",
        priority: "Medium",
        messages: {
          create: {
            senderId: userId,
            senderRole: "CUSTOMER",
            message: cleanDescription,
          },
        },
      },
    })
  );
}

export async function getCustomerSupportTickets(userId) {
  return withDbRetry(() =>
    prisma.supportTicket.findMany({
      where: { userId },
      orderBy: { updatedAt: "desc" },
    })
  );
}

export async function getSupportTicketByCode(ticketCode, user) {
  return withDbRetry(async () => {
    const ticket = await prisma.supportTicket.findUnique({
      where: { ticketId: ticketCode },
      include: {
        user: {
          select: { id: true, name: true, email: true, phone: true },
        },
        messages: {
          include: {
            sender: { select: { id: true, name: true, role: true } },
          },
          orderBy: { createdAt: "asc" },
        },
      },
    });

    if (!ticket) return null;

    // Strict ownership enforcement: Customers can only view their own tickets
    if (user.role !== "ADMIN" && ticket.userId !== user.id) {
      return null;
    }

    return ticket;
  });
}

export async function addSupportMessage({ ticketCode, user, message }) {
  const cleanMsg = message.trim();
  return withDbRetry(async () => {
    const ticket = await prisma.supportTicket.findUnique({
      where: { ticketId: ticketCode },
    });

    if (!ticket) {
      throw new Error("Support ticket not found.");
    }

    if (user.role !== "ADMIN" && ticket.userId !== user.id) {
      throw new Error("Forbidden: You do not have access to this ticket.");
    }

    const [created] = await prisma.$transaction([
      prisma.supportMessage.create({
        data: {
          ticketId: ticket.id,
          senderId: user.id,
          senderRole: user.role === "ADMIN" ? "ADMIN" : "CUSTOMER",
          message: cleanMsg,
        },
      }),
      prisma.supportTicket.update({
        where: { id: ticket.id },
        data: { updatedAt: new Date() },
      }),
    ]);

    return created;
  });
}

export async function getAllSupportTicketsForAdmin({
  search = "",
  status = "ALL",
  category = "ALL",
  priority = "ALL",
} = {}) {
  return withDbRetry(async () => {
    const tickets = await prisma.supportTicket.findMany({
      include: {
        user: { select: { id: true, name: true, email: true } },
        _count: { select: { messages: true } },
      },
      orderBy: { updatedAt: "desc" },
    });

    const q = search.trim().toLowerCase();
    return tickets.filter((t) => {
      const matchStatus = status === "ALL" || t.status === status;
      const matchCategory = category === "ALL" || t.category === category;
      const matchPriority = priority === "ALL" || t.priority === priority;
      const matchSearch =
        !q ||
        t.ticketId.toLowerCase().includes(q) ||
        t.subject.toLowerCase().includes(q) ||
        t.user?.name?.toLowerCase().includes(q) ||
        t.user?.email?.toLowerCase().includes(q);
      return matchStatus && matchCategory && matchPriority && matchSearch;
    });
  });
}

export async function adminUpdateSupportTicket(ticketCode, { status, priority }) {
  return withDbRetry(() =>
    prisma.supportTicket.update({
      where: { ticketId: ticketCode },
      data: {
        ...(status ? { status } : {}),
        ...(priority ? { priority } : {}),
      },
    })
  );
}

/**
 * ============================================================================
 * CUSTOMER FEEDBACK SERVICES (Separate from Helpdesk)
 * ============================================================================
 */

export async function createFeedback(
  userId,
  { category, rating, message, orderId }
) {
  return withDbRetry(() =>
    prisma.feedback.create({
      data: {
        userId,
        category,
        rating: Number(rating),
        message: message.trim(),
        orderId: orderId ? orderId.trim() : null,
      },
    })
  );
}

export async function getCustomerFeedbacks(userId) {
  return withDbRetry(() =>
    prisma.feedback.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    })
  );
}

export async function getAdminFeedbacksAndAnalytics({
  search = "",
  category = "ALL",
  rating = "ALL",
} = {}) {
  return withDbRetry(async () => {
    const allFeedbacks = await prisma.feedback.findMany({
      include: {
        user: { select: { id: true, name: true, email: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    const totalCount = allFeedbacks.length;
    const averageRating =
      totalCount > 0
        ? Number(
            (
              allFeedbacks.reduce((sum, f) => sum + f.rating, 0) / totalCount
            ).toFixed(1)
          )
        : 0;
    const fiveStarCount = allFeedbacks.filter((f) => f.rating === 5).length;
    const lowRatingCount = allFeedbacks.filter((f) => f.rating <= 2).length;

    const q = search.trim().toLowerCase();
    const filtered = allFeedbacks.filter((f) => {
      const matchCategory = category === "ALL" || f.category === category;
      const matchRating = rating === "ALL" || f.rating === Number(rating);
      const matchSearch =
        !q ||
        f.message.toLowerCase().includes(q) ||
        f.user?.name?.toLowerCase().includes(q) ||
        f.user?.email?.toLowerCase().includes(q) ||
        (f.orderId && f.orderId.toLowerCase().includes(q));
      return matchCategory && matchRating && matchSearch;
    });

    return {
      feedbacks: filtered,
      analytics: {
        totalCount,
        averageRating,
        fiveStarCount,
        lowRatingCount,
      },
    };
  });
}
