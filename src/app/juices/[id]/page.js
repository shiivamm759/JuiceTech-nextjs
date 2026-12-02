import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarPlus, CheckCircle2, Flame, HeartPulse } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getCurrentUser } from "@/lib/auth";
import { getJuiceById } from "@/lib/services";

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { id } = await params;
  const juice = await getJuiceById(id);

  if (!juice) {
    return { title: "Juice Not Found" };
  }

  return {
    title: juice.name,
    description: `${juice.name} - ${juice.description}`,
  };
}

export default async function JuiceDetailPage({ params }) {
  const { id } = await params;
  const [user, juice] = await Promise.all([getCurrentUser(), getJuiceById(id)]);

  if (!juice) {
    notFound();
  }

  const ingredientList = juice.ingredients.split(",").map((item) => item.trim());

  return (
    <>
      <Navbar user={user} />

      <main className="page-section">
        <div className="container">
          <Link
            href="/juices"
            className="btn btn-ghost btn-sm"
            style={{ marginBottom: "24px" }}
          >
            <ArrowLeft size={16} />
            Back to Juice Menu
          </Link>

          <div
            className="card"
            style={{
              padding: "28px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              gap: "36px",
              alignItems: "center",
            }}
          >
            <div
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "4 / 3",
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
                backgroundColor: "var(--color-secondary)",
              }}
            >
              <Image
                src={juice.image}
                alt={juice.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 45vw"
                style={{ objectFit: "cover" }}
              />
            </div>

            <div>
              <span className="badge badge-active" style={{ marginBottom: "10px" }}>
                {juice.category}
              </span>
              <h1 style={{ fontSize: "2.1rem", marginBottom: "10px" }}>
                {juice.name}
              </h1>
              <div
                style={{
                  fontSize: "1.6rem",
                  fontWeight: 800,
                  color: "var(--color-primary)",
                  marginBottom: "16px",
                }}
              >
                ₹{juice.price}{" "}
                <span
                  style={{
                    fontSize: "0.9rem",
                    fontWeight: 500,
                    color: "var(--color-text-muted)",
                  }}
                >
                  / 250ml glass bottle
                </span>
              </div>

              <p
                style={{
                  color: "var(--color-text-muted)",
                  marginBottom: "22px",
                  fontSize: "1rem",
                }}
              >
                {juice.description}
              </p>

              <h3 style={{ fontSize: "1rem", marginBottom: "10px" }}>
                Fresh Ingredients
              </h3>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px",
                  marginBottom: "24px",
                }}
              >
                {ingredientList.map((ing) => (
                  <span
                    key={ing}
                    className="badge"
                    style={{
                      backgroundColor: "var(--color-secondary)",
                      border: "1px solid var(--color-border)",
                      color: "var(--color-text)",
                    }}
                  >
                    <CheckCircle2 size={14} color="#2E7D32" />
                    {ing}
                  </span>
                ))}
              </div>

              <h3 style={{ fontSize: "1rem", marginBottom: "10px" }}>
                Nutritional Information (Per Bottle)
              </h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "12px",
                  marginBottom: "26px",
                }}
              >
                <div
                  style={{
                    padding: "12px",
                    borderRadius: "var(--radius-sm)",
                    backgroundColor: "var(--color-secondary)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  <div
                    style={{
                      fontSize: "0.78rem",
                      color: "var(--color-text-muted)",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                    }}
                  >
                    <Flame size={14} color="#FF9F43" /> Calories
                  </div>
                  <strong style={{ fontSize: "1.1rem" }}>{juice.calories} kcal</strong>
                </div>

                <div
                  style={{
                    padding: "12px",
                    borderRadius: "var(--radius-sm)",
                    backgroundColor: "var(--color-secondary)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  <div
                    style={{
                      fontSize: "0.78rem",
                      color: "var(--color-text-muted)",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                    }}
                  >
                    <HeartPulse size={14} color="#2E7D32" /> Vitamin C
                  </div>
                  <strong style={{ fontSize: "1.1rem" }}>{juice.vitaminC}</strong>
                </div>

                <div
                  style={{
                    padding: "12px",
                    borderRadius: "var(--radius-sm)",
                    backgroundColor: "var(--color-secondary)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  <div style={{ fontSize: "0.78rem", color: "var(--color-text-muted)" }}>
                    Natural Sugar
                  </div>
                  <strong style={{ fontSize: "1.1rem" }}>{juice.sugar}</strong>
                </div>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <Link
                  href={`/dashboard/planner?juiceId=${juice.id}`}
                  className="btn btn-primary"
                >
                  <CalendarPlus size={18} />
                  Add to Juice Planner
                </Link>
                <Link href="/dashboard/subscription" className="btn btn-outline">
                  View Subscription Plans
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
