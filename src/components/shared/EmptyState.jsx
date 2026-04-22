import { Inbox } from "lucide-react";
import styles from "./EmptyState.module.css";

export default function EmptyState({ icon: Icon = Inbox, title, description, action }) {
  return (
    <div className={styles.container}>
      <div className={styles.iconWrap}>
        <Icon size={48} />
      </div>
      <h3 className={styles.title}>{title}</h3>
      {description && <p className={styles.description}>{description}</p>}
      {action && action}
    </div>
  );
}
