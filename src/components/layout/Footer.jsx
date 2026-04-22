import { Heart, Code } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.line}>
          <Code size={14} />
          <span>Designed & Developed by <strong className={styles.name}>Shafa Mahin</strong></span>
        </p>
        <p className={styles.sub}>
          Built with React, Recharts & <Heart size={12} className={styles.heart} />
        </p>
      </div>
    </footer>
  );
}
