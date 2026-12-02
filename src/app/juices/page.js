import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JuiceCard from "@/components/JuiceCard";
import { getCurrentUser } from "@/lib/auth";
import { getAllJuices } from "@/lib/services";

export const revalidate = 60;

export const metadata = {
  title: "Juice Menu",
  description:
    "Explore JuiceTech's cold-pressed fruit and detox juices with full ingredients, INR pricing, and nutrition facts.",
};

export default async function JuicesPage() {
  const [user, juices] = await Promise.all([getCurrentUser(), getAllJuices()]);

  return (
    <>
      <Navbar user={user} />

      <main className="page-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Freshly Pressed Daily</span>
            <h1 className="section-title">JuiceTech Menu</h1>
            <p className="section-subtitle">
              Choose from 6 signature cold-pressed blends. Click any juice to view
              nutrition details or add it directly to your weekly planner.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "24px",
            }}
          >
            {juices.map((juice) => (
              <JuiceCard key={juice.id} juice={juice} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
