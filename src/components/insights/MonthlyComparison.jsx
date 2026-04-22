import { memo } from "react";
import { useInsights } from "../../hooks/useInsights";
import { formatCurrency } from "../../utils/formatters";
import styles from "./MonthlyComparison.module.css";

function MonthlyComparison() {
  const { monthlyArray } = useInsights();

  if (monthlyArray.length === 0) {
    return (
      <div className={styles.card}>
        <h3 className={styles.title}>Monthly Comparison</h3>
        <p className={styles.empty}>No data to display</p>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>Monthly Comparison</h3>
      <div className={styles.grid}>
        {monthlyArray.map((m) => (
          <div key={m.month} className={styles.month}>
            <span className={styles.monthLabel}>{m.label}</span>
            <div className={styles.values}>
              <div className={styles.valueRow}>
                <span className={styles.valueDot} style={{ background: "var(--color-income)" }} />
                <span className={styles.valueLabel}>Income</span>
                <span className={styles.valueAmount}>{formatCurrency(m.income)}</span>
              </div>
              <div className={styles.valueRow}>
                <span className={styles.valueDot} style={{ background: "var(--color-expense)" }} />
                <span className={styles.valueLabel}>Expense</span>
                <span className={styles.valueAmount}>{formatCurrency(m.expense)}</span>
              </div>
              <div className={styles.valueRow}>
                <span className={styles.netLabel}>Net</span>
                <span className={`${styles.netAmount} ${m.income - m.expense >= 0 ? styles.positive : styles.negative}`}>
                  {formatCurrency(m.income - m.expense)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default memo(MonthlyComparison);
