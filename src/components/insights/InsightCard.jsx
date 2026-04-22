import { memo } from "react";
import { motion } from "framer-motion";
import styles from "./InsightCard.module.css";

function InsightCard({ icon: Icon, label, value, subtext, color = "var(--color-accent)" }) {
  return (
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className={styles.iconWrap} style={{ background: `${color}15`, color }}>
        <Icon size={20} />
      </div>
      <span className={styles.label}>{label}</span>
      <span className={styles.value}>{value}</span>
      {subtext && <span className={styles.subtext}>{subtext}</span>}
    </motion.div>
  );
}

export default memo(InsightCard);
