import styles from "./SkeletonLoader.module.css";

export default function SkeletonLoader({ variant = "text", count = 1 }) {
  return (
    <div className={styles.container}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={`${styles.skeleton} ${styles[variant]}`} />
      ))}
    </div>
  );
}
