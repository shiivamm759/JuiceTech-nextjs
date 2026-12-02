require("dotenv").config({ path: ".env.local" });
require("dotenv").config();

const crypto = require("crypto");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

async function main() {
  console.log("Seeding JuiceTech database...");

  // 1. Seed Juices
  const juicesData = [
    {
      name: "Orange Sunrise",
      description:
        "Cold-pressed Nagpur oranges blended with a subtle hint of fresh ginger and turmeric for a bright, vitamin-rich morning boost.",
      ingredients: "Nagpur Orange, Fresh Ginger, Raw Turmeric, Mint",
      price: 120,
      image: "/images/orange-sunrise.jpg",
      category: "Citrus",
      calories: 115,
      vitaminC: "140% DV",
      sugar: "16g natural",
      popular: true,
    },
    {
      name: "Green Detox",
      description:
        "Crisp spinach, cucumber, green apple, and lemon cold-pressed together for gentle daily hydration and clean energy.",
      ingredients: "Spinach, Cucumber, Green Apple, Lemon, Celery",
      price: 140,
      image: "/images/green-detox.jpg",
      category: "Detox",
      calories: 85,
      vitaminC: "65% DV",
      sugar: "8g natural",
      popular: true,
    },
    {
      name: "Watermelon Splash",
      description:
        "Naturally sweet sun-ripened watermelon pressed with cooling mint and a squeeze of lime. Zero added sugar.",
      ingredients: "Red Watermelon, Fresh Mint, Lime, Pink Salt",
      price: 100,
      image: "/images/watermelon-splash.jpg",
      category: "Hydration",
      calories: 90,
      vitaminC: "45% DV",
      sugar: "14g natural",
      popular: false,
    },
    {
      name: "Mango Bliss",
      description:
        "Velvety Alphonso mango paired with sweet pineapple and chia seeds for a tropical, antioxidant-packed treat.",
      ingredients: "Alphonso Mango, Pineapple, Chia Seeds, Coconut Water",
      price: 150,
      image: "/images/mango-bliss.jpg",
      category: "Tropical",
      calories: 155,
      vitaminC: "95% DV",
      sugar: "19g natural",
      popular: true,
    },
    {
      name: "Pineapple Punch",
      description:
        "Zesty golden pineapple balanced with sweet pear and soothing basil for post-workout recovery and digestion.",
      ingredients: "Golden Pineapple, Pear, Sweet Basil, Lime",
      price: 130,
      image: "/images/pineapple-punch.jpg",
      category: "Tropical",
      calories: 120,
      vitaminC: "110% DV",
      sugar: "15g natural",
      popular: false,
    },
    {
      name: "ABC Juice",
      description:
        "The classic wellness trio of crisp Kashmiri apple, earthy beetroot, and sweet carrot with a touch of lemon.",
      ingredients: "Kashmiri Apple, Beetroot, Carrot, Lemon",
      price: 135,
      image: "/images/abc-juice.jpg",
      category: "Immunity",
      calories: 110,
      vitaminC: "75% DV",
      sugar: "13g natural",
      popular: true,
    },
  ];

  const juices = [];
  for (const item of juicesData) {
    const juice = await prisma.juice.upsert({
      where: { name: item.name },
      update: item,
      create: item,
    });
    juices.push(juice);
  }

  // 2. Seed Demo Customer & Admin
  const demoCustomer = await prisma.user.upsert({
    where: { email: "aarav@juicetech.in" },
    update: {},
    create: {
      name: "Aarav Sharma",
      email: "aarav@juicetech.in",
      password: hashPassword("Juice@123"),
      role: "CUSTOMER",
      phone: "+91 98765 43210",
      address: "Flat 402, Green Park Residency, Bengaluru 560038",
    },
  });

  await prisma.user.upsert({
    where: { email: "admin@juicetech.in" },
    update: {},
    create: {
      name: "JuiceTech Admin",
      email: "admin@juicetech.in",
      password: hashPassword("Admin@123"),
      role: "ADMIN",
      phone: "+91 98000 00001",
      address: "JuiceTech Central Kitchen, Indiranagar, Bengaluru",
    },
  });

  // 3. Seed Wallet & Transactions for Demo Customer
  const wallet = await prisma.wallet.upsert({
    where: { userId: demoCustomer.id },
    update: {},
    create: {
      userId: demoCustomer.id,
      balance: 1450,
    },
  });

  const existingTxCount = await prisma.transaction.count({
    where: { walletId: wallet.id },
  });

  if (existingTxCount === 0) {
    await prisma.transaction.createMany({
      data: [
        {
          walletId: wallet.id,
          amount: 2000,
          type: "CREDIT",
          description: "Simulated Wallet Recharge (UPI Demo)",
          status: "Completed",
          createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
        },
        {
          walletId: wallet.id,
          amount: 850,
          type: "DEBIT",
          description: "Weekly Plan Subscription Renewal",
          status: "Completed",
          createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        },
        {
          walletId: wallet.id,
          amount: 500,
          type: "CREDIT",
          description: "Simulated Wallet Recharge (Card Demo)",
          status: "Completed",
          createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        },
        {
          walletId: wallet.id,
          amount: 200,
          type: "DEBIT",
          description: "Extra Bottle Add-on: Mango Bliss",
          status: "Completed",
          createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        },
      ],
    });
  }

  // 4. Seed Active Subscription
  const existingSubCount = await prisma.subscription.count({
    where: { userId: demoCustomer.id },
  });

  if (existingSubCount === 0) {
    const startDate = new Date(Date.now() - 6 * 24 * 60 * 60 * 1000);
    const endDate = new Date(Date.now() + 24 * 24 * 60 * 60 * 1000);
    await prisma.subscription.create({
      data: {
        userId: demoCustomer.id,
        planName: "Monthly",
        price: 3299,
        startDate,
        endDate,
        status: "Active",
        frequency: "Daily",
      },
    });
  }

  // 5. Seed JuicePlans for the upcoming week
  const existingPlanCount = await prisma.juicePlan.count({
    where: { userId: demoCustomer.id },
  });

  if (existingPlanCount === 0) {
    const today = new Date();
    const plans = [0, 1, 2, 3].map((offset, idx) => {
      const date = new Date(today);
      date.setDate(today.getDate() + offset);
      return {
        userId: demoCustomer.id,
        juiceId: juices[idx % juices.length].id,
        deliveryDate: date,
        deliveryTime: idx % 2 === 0 ? "Morning" : "Afternoon",
        frequency: "Daily",
      };
    });
    await prisma.juicePlan.createMany({ data: plans });
  }

  // 6. Seed Delivery History
  const existingDeliveryCount = await prisma.delivery.count({
    where: { userId: demoCustomer.id },
  });

  if (existingDeliveryCount === 0) {
    const today = new Date();
    const deliveries = [
      {
        userId: demoCustomer.id,
        juiceId: juices[0].id,
        deliveryDate: new Date(today.getTime() - 4 * 24 * 60 * 60 * 1000),
        deliveryTime: "Morning",
        status: "Delivered",
      },
      {
        userId: demoCustomer.id,
        juiceId: juices[1].id,
        deliveryDate: new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000),
        deliveryTime: "Morning",
        status: "Delivered",
      },
      {
        userId: demoCustomer.id,
        juiceId: juices[5].id,
        deliveryDate: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000),
        deliveryTime: "Afternoon",
        status: "Delivered",
      },
      {
        userId: demoCustomer.id,
        juiceId: juices[3].id,
        deliveryDate: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000),
        deliveryTime: "Morning",
        status: "Delivered",
      },
      {
        userId: demoCustomer.id,
        juiceId: juices[0].id,
        deliveryDate: new Date(today.getTime() + 1 * 24 * 60 * 60 * 1000),
        deliveryTime: "Morning",
        status: "Scheduled",
      },
    ];
    await prisma.delivery.createMany({ data: deliveries });
  }

  console.log("Seed completed successfully!");
}

main()
  .catch((error) => {
    console.error("Seed error:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
