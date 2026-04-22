import { memo } from "react";
import { useInsights } from "../../hooks/useInsights";
import { formatCurrency } from "../../utils/formatters";
import styles from "./TopCategories.module.css";

function TopCategories() {
  const { sortedCategories, totalExpense } = useInsights();

  if (sortedCategories.length === 0) {
    return (
      <div className={styles.card}>
        <h3 className={styles.title}>Top Categories</h3>
        <p className={styles.empty}>No expense data</p>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>Top Categories</h3>
      <div className={styles.list}>
        {sortedCategories.map((cat, i) => {
          const pct = totalExpense > 0 ? (cat.total / totalExpense) * 100 : 0;
          return (
            <div key={cat.id} className={styles.item}>
              <div className={styles.row}>
                <span className={styles.rank}>{i + 1}</span>
                <span className={styles.dot} style={{ background: cat.color }} />
                <span className={styles.name}>{cat.label}</span>
                <span className={styles.amount}>{formatCurrency(cat.total)}</span>
              </div>
              <div className={styles.barBg}>
                <div
                  className={styles.barFill}
                  style={{ width: `${pct}%`, background: cat.color }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default memo(TopCategories);
