/**
 * Fallback sample juice catalog used only when the database is not yet connected
 * (e.g., during initial build before DATABASE_URL is configured).
 */
export const FALLBACK_JUICES = [
  {
    id: 1,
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
    id: 2,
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
    id: 3,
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
    id: 4,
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
    id: 5,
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
    id: 6,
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

export const SUBSCRIPTION_PLANS = [
  {
    name: "Starter",
    durationLabel: "7 days",
    durationDays: 7,
    deliveries: 7,
    price: 799,
    frequency: "Daily",
    badge: "Try It Out",
    description: "Perfect for building a fresh morning juice habit for one full week.",
    features: [
      "7 daily cold-pressed bottles",
      "Free morning doorstep delivery",
      "Flexible juice swap anytime",
    ],
  },
  {
    name: "Weekly",
    durationLabel: "7 deliveries",
    durationDays: 10,
    deliveries: 7,
    price: 849,
    frequency: "Weekdays",
    badge: "Most Flexible",
    description: "7 curated deliveries scheduled on weekdays or alternate days.",
    features: [
      "7 scheduled deliveries",
      "Pause & resume with 1 click",
      "Morning or afternoon slot",
    ],
  },
  {
    name: "Monthly",
    durationLabel: "30 days",
    durationDays: 30,
    deliveries: 30,
    price: 3299,
    frequency: "Daily",
    badge: "Best Value",
    description: "Our signature 30-day wellness plan with maximum per-bottle savings.",
    features: [
      "30 daily fresh juices",
      "Priority morning delivery",
      "Unlimited pause/resume days",
    ],
  },
];
