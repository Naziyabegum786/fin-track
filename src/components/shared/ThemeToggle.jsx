import { Sun, Moon } from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import styles from "./ThemeToggle.module.css";

export default function ThemeToggle() {
  const { state, dispatch } = useAppContext();
  const isDark = state.theme === "dark";

  return (
    <button
      className={styles.toggle}
      onClick={() => dispatch({ type: "SET_THEME", payload: isDark ? "light" : "dark" })}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
