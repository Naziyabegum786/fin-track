import { memo } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { useInsights } from "../../hooks/useInsights";
import { formatCurrency } from "../../utils/formatters";
import styles from "./SpendingDonut.module.css";

function SpendingDonut() {
  const { donutData, totalExpense } = useInsights();

  if (donutData.length === 0) {
    return (
      <div className={styles.card}>
        <h3 className={styles.title}>Spending Breakdown</h3>
        <p className={styles.empty}>No expense data</p>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>Spending Breakdown</h3>
      <div className={styles.chartWrap}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={donutData}
              cx="50%"
              cy="50%"
              innerRadius="55%"
              outerRadius="80%"
              dataKey="value"
              stroke="none"
            >
              {donutData.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => formatCurrency(value)}
              contentStyle={{
                background: "var(--color-bg-card)",
                border: "1px solid var(--color-border)",
                borderRadius: "8px",
                fontSize: "13px",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className={styles.centerLabel}>
          <span className={styles.centerValue}>{formatCurrency(totalExpense)}</span>
          <span className={styles.centerText}>Total</span>
        </div>
      </div>
      <div className={styles.legend}>
        {donutData.map((item) => (
          <div key={item.name} className={styles.legendItem}>
            <span className={styles.dot} style={{ background: item.color }} />
            <span className={styles.legendLabel}>{item.name}</span>
            <span className={styles.legendValue}>{formatCurrency(item.value)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default memo(SpendingDonut);
