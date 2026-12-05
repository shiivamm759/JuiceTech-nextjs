import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Leaf, ShieldCheck, Truck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JuiceCarousel from "@/components/JuiceCarousel";
import TestimonialsSection from "@/components/TestimonialsSection";
import { getCurrentUser } from "@/lib/auth";
import { getAllJuices } from "@/lib/services";
import { SUBSCRIPTION_PLANS } from "@/lib/fallbackData";
import styles from "./page.module.css";

// ISR: Revalidate landing page data every 60 seconds
export const revalidate = 60;

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Choose Your Plan",
    desc: "Pick a 7-day Starter, flexible Weekly, or 30-day Monthly subscription tailored to your routine.",
  },
  {
    step: "02",
    title: "Plan Your Juices",
    desc: "Use the interactive Juice Planner to schedule your favorite blends for morning or afternoon delivery.",
  },
  {
    step: "03",
    title: "Pressed Fresh at Dawn",
    desc: "We cold-press 100% natural fruits and greens every morning with zero sugar or preservatives.",
  },
  {
    step: "04",
    title: "Pause Anytime",
    desc: "Traveling or taking a break? Pause and resume your subscription in seconds from your dashboard.",
  },
];

const TESTIMONIALS = [
  {
    name: "Ananya Verma",
    city: "Bengaluru",
    plan: "Monthly Plan",
    favorite: "Orange Sunrise & Green Detox",
    quote:
      "The Morning Orange Sunrise and Green Detox have completely replaced my sugary coffee habit. Super reliable 7 AM delivery!",
    fullStory:
      "I started with the 7-day Starter pack and switched to the Monthly plan in week two. Having Orange Sunrise and Green Detox waiting at my door at 7 AM has completely replaced my sugary coffee habit and boosted my morning energy.",
  },
  {
    name: "Rohan Mehta",
    city: "Mumbai",
    plan: "Weekly Plan",
    favorite: "Pineapple Punch",
    quote:
      "Being able to pause my subscription whenever I travel for work makes JuiceTech effortless to stick with.",
    fullStory:
      "My work requires frequent 3-day trips, and most subscriptions waste deliveries. With JuiceTech, I just pick my pause and resume dates in the dashboard—zero wasted bottles and always fresh when I'm home.",
  },
  {
    name: "Priya Nair",
    city: "Gurugram",
    plan: "Monthly Plan",
    favorite: "ABC Juice",
    quote:
      "The Digital Wallet and weekly planner are so clean and easy to use. ABC Juice tastes genuinely homemade and fresh.",
    fullStory:
      "The Juice Planner lets me alternate ABC Juice and Mango Bliss through the week, and recharging my Digital Wallet takes seconds. It genuinely tastes cold-pressed and homemade with zero added sugar.",
  },
  {
    name: "Kabir Kapoor",
    city: "Pune",
    plan: "Starter Plan",
    favorite: "Watermelon Splash",
    quote:
      "Chilled Watermelon Splash after my morning run feels incredible—light, hydrating, and zero added sugar.",
    fullStory:
      "I tried the 7-day Starter pack for post-run hydration and got hooked immediately. Watermelon Splash and Green Detox arrive chilled right on schedule every morning.",
  },
];

export default async function HomePage() {
  const [user, juices] = await Promise.all([getCurrentUser(), getAllJuices()]);

  return (
    <>
      <Navbar user={user} />

      <main>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={`container ${styles.heroGrid}`}>
            <div>
              <span className={styles.heroBadge}>
                <Leaf size={15} />
                100% Cold-Pressed • Zero Added Sugar
              </span>
              <h1 className={styles.heroTitle}>
                Fresh Juice. Every Day.{" "}
                <span className={styles.heroAccent}>Delivered to Your Door.</span>
              </h1>
              <p className={styles.heroDesc}>
                Subscribe to daily farm-fresh fruit and detox juices pressed each
                morning. Plan your weekly menu, manage deliveries, and pause
                anytime with your JuiceTech Digital Wallet.
              </p>

              <div className={styles.heroCtas}>
                <Link
                  href={
                    user
                      ? user.role === "ADMIN"
                        ? "/dashboard/admin"
                        : "/dashboard/subscription"
                      : "/register"
                  }
                  className="btn btn-primary"
                >
                  {user?.role === "ADMIN" ? "Open Admin Panel" : "Start Your Subscription"}
                  <ArrowRight size={17} />
                </Link>
                <Link href="/juices" className="btn btn-outline">
                  Explore Juices
                </Link>
              </div>

              <div className={styles.heroStats}>
                <div className={styles.statItem}>
                  <strong>6:30 AM</strong>
                  <span>Daily Morning Delivery</span>
                </div>
                <div className={styles.statItem}>
                  <strong>100% Natural</strong>
                  <span>No Preservatives</span>
                </div>
                <div className={styles.statItem}>
                  <strong>1-Click Pause</strong>
                  <span>Flexible Subscriptions</span>
                </div>
              </div>
            </div>

            <div className={styles.heroImageWrap}>
              <Image
                src="/images/hero-juices.jpg"
                alt="Fresh cold-pressed fruit juice bottles and whole fruits"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        </section>

        {/* Popular Juices */}
        <section className="page-section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">Customer Favorites</span>
              <h2 className="section-title">Popular Cold-Pressed Blends</h2>
              <p className="section-subtitle">
                Crafted in small batches every morning using fresh Indian produce.
              </p>
            </div>

            <JuiceCarousel juices={juices} />

            <div style={{ textAlign: "center", marginTop: "32px" }}>
              <Link href="/juices" className="btn btn-accent">
                View All {juices.length} Juices
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="page-section" style={{ paddingTop: "16px" }}>
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">Simple Routine</span>
              <h2 className="section-title">How JuiceTech Works</h2>
              <p className="section-subtitle">
                From choosing your plan to enjoying fresh bottles at your doorstep.
              </p>
            </div>

            <div className={styles.stepsGrid}>
              {HOW_IT_WORKS.map((item) => (
                <div key={item.step} className={styles.stepCard}>
                  <span className={styles.stepNumber}>{item.step}</span>
                  <h3 style={{ marginBottom: "8px", fontSize: "1.1rem" }}>
                    {item.title}
                  </h3>
                  <p style={{ color: "var(--color-text-muted)", fontSize: "0.92rem" }}>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Subscription Plans */}
        <section id="plans" className={`page-section ${styles.plansSection}`}>
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">Flexible Pricing</span>
              <h2 className="section-title">Daily Juice Subscription Plans</h2>
              <p className="section-subtitle">
                Transparent INR pricing with instant wallet activation and pause protection.
              </p>
            </div>

            <div className={styles.cardGrid}>
              {SUBSCRIPTION_PLANS.map((plan) => {
                const isFeatured = plan.name === "Monthly";
                return (
                  <div
                    key={plan.name}
                    className={`${styles.planCard} ${
                      isFeatured ? styles.planCardFeatured : ""
                    }`}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <h3 style={{ fontSize: "1.25rem" }}>{plan.name}</h3>
                      <span
                        className={`badge ${
                          isFeatured ? "badge-active" : "badge-accent"
                        }`}
                      >
                        {plan.badge}
                      </span>
                    </div>

                    <div>
                      <span className={styles.planPrice}>
                        ₹{plan.price.toLocaleString("en-IN")}
                      </span>{" "}
                      <span style={{ color: "var(--color-text-muted)" }}>
                        / {plan.durationLabel}
                      </span>
                    </div>

                    <p style={{ color: "var(--color-text-muted)", fontSize: "0.92rem" }}>
                      {plan.description}
                    </p>

                    <ul className={styles.planFeatures}>
                      {plan.features.map((feat) => (
                        <li key={feat}>
                          <Check size={16} color="#2E7D32" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={user ? "/dashboard/subscription" : "/register"}
                      className={`btn ${isFeatured ? "btn-primary" : "btn-outline"}`}
                    >
                      Choose {plan.name}
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="page-section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">Happy Subscribers</span>
              <h2 className="section-title">Loved by Daily Juice Drinkers</h2>
            </div>

            <TestimonialsSection testimonials={TESTIMONIALS} />

            <div
              className="card"
              style={{
                marginTop: "48px",
                padding: "32px",
                background: "linear-gradient(135deg, #2e7d32 0%, #1f5c23 100%)",
                color: "#ffffff",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "20px",
              }}
            >
              <div>
                <h3 style={{ fontSize: "1.45rem", marginBottom: "6px" }}>
                  Ready for fresher mornings?
                </h3>
                <p style={{ opacity: 0.9, fontSize: "0.95rem" }}>
                  Create your JuiceTech account and get ₹500 welcome demo wallet credit.
                </p>
              </div>
              <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                <Truck size={20} color="#FF9F43" />
                <ShieldCheck size={20} color="#FF9F43" />
                <Link
                  href={
                    user
                      ? user.role === "ADMIN"
                        ? "/dashboard/admin"
                        : "/dashboard"
                      : "/register"
                  }
                  className="btn btn-accent"
                >
                  {user
                    ? user.role === "ADMIN"
                      ? "Go to Admin Panel"
                      : "Go to Dashboard"
                    : "Get Started Free"}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
