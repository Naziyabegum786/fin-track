import { motion } from "framer-motion";
import styles from "./PageWrapper.module.css";

export default function PageWrapper({ title, children }) {
  return (
    <motion.div
      className={styles.wrapper}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {title && <h1 className={styles.title}>{title}</h1>}
      {children}
    </motion.div>
  );
}
