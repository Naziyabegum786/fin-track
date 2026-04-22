import { Shield, Eye } from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import styles from "./RoleSwitcher.module.css";

export default function RoleSwitcher() {
  const { state, dispatch } = useAppContext();
  const isAdmin = state.role === "admin";

  return (
    <button
      className={`${styles.switcher} ${isAdmin ? styles.admin : styles.viewer}`}
      onClick={() => dispatch({ type: "SET_ROLE", payload: isAdmin ? "viewer" : "admin" })}
      aria-label={`Switch to ${isAdmin ? "viewer" : "admin"} mode`}
    >
      {isAdmin ? <Shield size={14} /> : <Eye size={14} />}
      <span>{isAdmin ? "Admin" : "Viewer"}</span>
    </button>
  );
}
