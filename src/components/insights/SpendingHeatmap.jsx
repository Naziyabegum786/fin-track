import { memo, useMemo } from "react";
import { useAppContext } from "../../context/AppContext";
import { formatCurrency } from "../../utils/formatters";
import styles from "./SpendingHeatmap.module.css";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function SpendingHeatmap() {
  const { state } = useAppContext();
  const expenses = state.transactions.filter((t) => t.type === "expense");

  const heatmapData = useMemo(() => {
    const data = DAYS.map((day) => ({ day, total: 0, count: 0 }));
    expenses.forEach((t) => {
      const dayIndex = new Date(t.date).getDay();
      data[dayIndex].total += t.amount;
      data[dayIndex].count++;
    });
    return data;
  }, [expenses]);

  const maxTotal = Math.max(...heatmapData.map((d) => d.total), 1);

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>Spending by Day of Week</h3>
      <div className={styles.grid}>
        {heatmapData.map((d) => {
          const intensity = d.total / maxTotal;
          return (
            <div key={d.day} className={styles.cell}>
              <span className={styles.dayLabel}>{d.day}</span>
              <div
                className={styles.bar}
                style={{
                  height: `${Math.max(intensity * 100, 4)}%`,
                  background: `rgba(99, 102, 241, ${0.2 + intensity * 0.8})`,
                }}
              />
              <span className={styles.amount}>{formatCurrency(d.total)}</span>
              <span className={styles.count}>{d.count} txn{d.count !== 1 ? "s" : ""}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default memo(SpendingHeatmap);
