import { useState, useEffect } from "react";
import { Search, X } from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import styles from "./TransactionSearch.module.css";

export default function TransactionSearch({ resultCount }) {
  const { state, dispatch } = useAppContext();
  const [value, setValue] = useState(state.filters.search);

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch({ type: "SET_FILTER", payload: { key: "search", value } });
    }, 300);
    return () => clearTimeout(timer);
  }, [value, dispatch]);

  // sync if filters get reset externally
  useEffect(() => {
    setValue(state.filters.search);
  }, [state.filters.search]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.inputWrap}>
        <Search size={16} className={styles.icon} />
        <input
          className={styles.input}
          type="text"
          placeholder="Search transactions..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-label="Search transactions"
        />
        {value && (
          <button className={styles.clear} onClick={() => setValue("")} aria-label="Clear search">
            <X size={14} />
          </button>
        )}
      </div>
      {state.filters.search && (
        <span className={styles.count}>{resultCount} result{resultCount !== 1 ? "s" : ""}</span>
      )}
    </div>
  );
}
