import { memo } from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import { CATEGORIES } from "../../data/mockData";
import { formatCurrency, formatDateShort } from "../../utils/formatters";
import styles from "./RecentTransactions.module.css";

function RecentTransactions({ onViewAll }) {
  const { state } = useAppContext();
  const recent = [...state.transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  if (recent.length === 0) {
    return (
      <div className={styles.card}>
        <h3 className={styles.title}>Recent Transactions</h3>
        <p className={styles.empty}>No transactions yet</p>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>Recent Transactions</h3>
        <button className={styles.viewAll} onClick={onViewAll}>
          View All →
        </button>
      </div>
      <div className={styles.list}>
        {recent.map((t) => {
          const cat = CATEGORIES.find((c) => c.id === t.category);
          return (
            <div key={t.id} className={styles.item}>
              <div className={styles.iconWrap} style={{ background: `${cat?.color || "#6B7280"}15`, color: cat?.color || "#6B7280" }}>
                {t.type === "income" ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
              </div>
              <div className={styles.info}>
                <span className={styles.desc}>{t.description}</span>
                <span className={styles.date}>{formatDateShort(t.date)}</span>
              </div>
              <span className={`${styles.amount} ${t.type === "income" ? styles.income : styles.expense}`}>
                {t.type === "income" ? "+" : "-"} {formatCurrency(t.amount)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default memo(RecentTransactions);
