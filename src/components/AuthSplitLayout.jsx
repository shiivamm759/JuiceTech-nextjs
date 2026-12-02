import Image from "next/image";
import Link from "next/link";
import { Citrus } from "lucide-react";
import styles from "./AuthSplitLayout.module.css";

export default function AuthSplitLayout({ title, subtitle, children }) {
  return (
    <div className={styles.page}>
      <div className={styles.splitCard}>
        <div className={styles.leftPane}>
          <Link href="/" className={styles.brandLink}>
            <span className={styles.brandIcon}>
              <Citrus size={20} color="#FF9F43" />
            </span>
            <span>JuiceTech</span>
          </Link>

          <div className={styles.visualWrap}>
            <Image
              src="/images/hero-juices.jpg"
              alt="Fresh cold-pressed JuiceTech bottles"
              fill
              priority
              sizes="(max-width: 820px) 100vw, 480px"
              style={{ objectFit: "cover" }}
            />
          </div>

          <div className={styles.quoteBox}>
            <p className={styles.quoteText}>
              &ldquo;Fresh cold-pressed juice every morning is not a luxury; it is
              daily fuel for a healthier life.&rdquo;
            </p>
            <span className={styles.quoteAuthor}>— JuiceTech Wellness</span>
          </div>

          <div className={styles.copyright}>
            © {new Date().getFullYear()} JuiceTech. All rights reserved.
          </div>
        </div>

        <div className={styles.rightPane}>
          <h1 className={styles.heading}>{title}</h1>
          <p className={styles.subheading}>{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
