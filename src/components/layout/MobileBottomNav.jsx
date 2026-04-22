import { LayoutDashboard, ArrowLeftRight, Lightbulb } from "lucide-react";
import styles from "./MobileBottomNav.module.css";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "transactions", label: "Transactions", icon: ArrowLeftRight },
  { id: "insights", label: "Insights", icon: Lightbulb },
];

export default function MobileBottomNav({ activePage, setActivePage }) {
  return (
    <nav className={styles.nav}>
      {NAV_ITEMS.map((item) => (
        <button
          key={item.id}
          className={`${styles.tab} ${activePage === item.id ? styles.active : ""}`}
          onClick={() => setActivePage(item.id)}
          aria-label={item.label}
        >
          <item.icon size={20} />
          <span className={styles.label}>{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
