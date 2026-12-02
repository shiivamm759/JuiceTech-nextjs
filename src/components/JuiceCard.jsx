import Image from "next/image";
import Link from "next/link";
import { CalendarPlus } from "lucide-react";
import styles from "./JuiceCard.module.css";

export default function JuiceCard({ juice }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <Image
          src={juice.image}
          alt={juice.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className={styles.image}
        />
        <span className={styles.category}>{juice.category}</span>
      </div>

      <div className={styles.body}>
        <div className={styles.topRow}>
          <Link href={`/juices/${juice.id}`} className={styles.title}>
            {juice.name}
          </Link>
          <span className={styles.price}>₹{juice.price}</span>
        </div>

        <p className={styles.ingredients}>{juice.ingredients}</p>
        <p className={styles.desc}>{juice.description}</p>

        <div className={styles.nutrition}>
          <span className={styles.nutriChip}>{juice.calories} kcal</span>
          <span className={styles.nutriChip}>Vit C: {juice.vitaminC}</span>
          <span className={styles.nutriChip}>{juice.sugar}</span>
        </div>

        <div className={styles.footer}>
          <Link
            href={`/dashboard/planner?juiceId=${juice.id}`}
            className="btn btn-primary btn-sm"
            style={{ flex: 1 }}
          >
            <CalendarPlus size={15} />
            Add to Planner
          </Link>
          <Link href={`/juices/${juice.id}`} className="btn btn-ghost btn-sm">
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
