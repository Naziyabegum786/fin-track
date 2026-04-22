import { useState } from "react";
import { Filter, RotateCcw, ChevronDown, ChevronUp } from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import { CATEGORIES } from "../../data/mockData";
import { SORT_OPTIONS, DEFAULT_FILTERS } from "../../utils/constants";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import styles from "./TransactionFilters.module.css";

export default function TransactionFilters() {
  const { state, dispatch } = useAppContext();
  const { filters } = state;
  const device = useMediaQuery();
  const [expanded, setExpanded] = useState(false);

  const isFiltered = filters.category !== "all" || filters.type !== "all" ||
    filters.dateRange.start || filters.dateRange.end || filters.sortBy !== "date" || filters.sortOrder !== "desc";

  const setFilter = (key, value) => dispatch({ type: "SET_FILTER", payload: { key, value } });
  const resetFilters = () => dispatch({ type: "RESET_FILTERS" });

  const filterContent = (
    <div className={styles.filters}>
      <div className={styles.group}>
        <label className={styles.label}>Category</label>
        <select
          className={styles.select}
          value={filters.category}
          onChange={(e) => setFilter("category", e.target.value)}
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>{c.label}</option>
          ))}
        </select>
      </div>

      <div className={styles.group}>
        <label className={styles.label}>Type</label>
        <select
          className={styles.select}
          value={filters.type}
          onChange={(e) => setFilter("type", e.target.value)}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      <div className={styles.group}>
        <label className={styles.label}>From</label>
        <input
          className={styles.dateInput}
          type="date"
          value={filters.dateRange.start || ""}
          onChange={(e) => setFilter("dateRange", { ...filters.dateRange, start: e.target.value || null })}
        />
      </div>

      <div className={styles.group}>
        <label className={styles.label}>To</label>
        <input
          className={styles.dateInput}
          type="date"
          value={filters.dateRange.end || ""}
          onChange={(e) => setFilter("dateRange", { ...filters.dateRange, end: e.target.value || null })}
        />
      </div>

      <div className={styles.group}>
        <label className={styles.label}>Sort by</label>
        <select
          className={styles.select}
          value={filters.sortBy}
          onChange={(e) => setFilter("sortBy", e.target.value)}
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      <div className={styles.group}>
        <label className={styles.label}>Order</label>
        <button
          className={styles.orderBtn}
          onClick={() => setFilter("sortOrder", filters.sortOrder === "desc" ? "asc" : "desc")}
        >
          {filters.sortOrder === "desc" ? "\u2193 Newest" : "\u2191 Oldest"}
        </button>
      </div>

      {isFiltered && (
        <button className={styles.resetBtn} onClick={resetFilters}>
          <RotateCcw size={14} />
          Reset
        </button>
      )}
    </div>
  );

  if (device === "mobile") {
    return (
      <div className={styles.wrapper}>
        <button className={styles.toggleBtn} onClick={() => setExpanded(!expanded)}>
          <Filter size={16} />
          <span>Filters</span>
          {isFiltered && <span className={styles.filterBadge} />}
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {expanded && filterContent}
      </div>
    );
  }

  return <div className={styles.wrapper}>{filterContent}</div>;
}
