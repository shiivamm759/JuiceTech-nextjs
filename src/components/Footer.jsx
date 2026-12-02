import Link from "next/link";
import { Citrus } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <div className={styles.brandTitle}>
              <Citrus size={22} color="#FF9F43" />
              <span>JuiceTech</span>
            </div>
            <p className={styles.brandDesc}>
              Fresh, cold-pressed fruit juices crafted every morning and delivered
              to your doorstep with zero added sugar or preservatives.
            </p>
          </div>

          <div>
            <h4 className={styles.colTitle}>Explore</h4>
            <ul className={styles.linkList}>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/juices">Juice Menu</Link>
              </li>
              <li>
                <Link href="/#how-it-works">How It Works</Link>
              </li>
              <li>
                <Link href="/#plans">Subscription Plans</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className={styles.colTitle}>Account</h4>
            <ul className={styles.linkList}>
              <li>
                <Link href="/login">Customer Login</Link>
              </li>
              <li>
                <Link href="/register">Create Account</Link>
              </li>
              <li>
                <Link href="/dashboard">Dashboard</Link>
              </li>
              <li>
                <Link href="/dashboard/planner">Juice Planner</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className={styles.colTitle}>Delivery Hours</h4>
            <ul className={styles.linkList}>
              <li>Morning Slot: 6:30 AM – 9:00 AM</li>
              <li>Afternoon Slot: 12:30 PM – 3:00 PM</li>
              <li>Support: hello@juicetech.in</li>
              <li>Bengaluru • Mumbai • Delhi NCR</li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} JuiceTech. Fresh Juice. Every Day.</span>
          <span>Built with Next.js App Router, Prisma & Supabase PostgreSQL</span>
        </div>
      </div>
    </footer>
  );
}
