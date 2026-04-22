import { useAppContext } from "../../context/AppContext";
import ThemeToggle from "../shared/ThemeToggle";
import RoleSwitcher from "../shared/RoleSwitcher";
import styles from "./Header.module.css";

export default function Header() {
  const { state } = useAppContext();

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <span className={styles.title}>FinTrack</span>
      </div>
      <div className={styles.right}>
        {state.role === "viewer" && <span className={styles.viewBadge}>View Only</span>}
        <RoleSwitcher />
        <ThemeToggle />
      </div>
    </header>
  );
}
