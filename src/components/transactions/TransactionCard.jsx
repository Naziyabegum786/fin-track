import { memo } from "react";
import { Pencil, Trash2, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { CATEGORIES } from "../../data/mockData";
import { formatCurrency, formatDate } from "../../utils/formatters";
import styles from "./TransactionCard.module.css";

function TransactionCard({ transaction, isAdmin, onEdit, onDelete }) {
  const cat = CATEGORIES.find((c) => c.id === transaction.category);

  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <div className={styles.iconWrap} style={{ background: `${cat?.color || "#6B7280"}15`, color: cat?.color || "#6B7280" }}>
          {transaction.type === "income" ? <ArrowUpRight size={18} /> : <ArrowDownRight size={18} />}
        </div>
        <div className={styles.info}>
          <span className={styles.desc}>{transaction.description}</span>
          <span className={styles.meta}>
            {cat?.label} &middot; {formatDate(transaction.date)}
          </span>
        </div>
        <span className={`${styles.amount} ${transaction.type === "income" ? styles.income : styles.expense}`}>
          {transaction.type === "income" ? "+" : "-"} {formatCurrency(transaction.amount)}
        </span>
      </div>
      {transaction.note && <p className={styles.note}>{transaction.note}</p>}
      {isAdmin && (
        <div className={styles.actions}>
          <button className={styles.actionBtn} onClick={() => onEdit(transaction)}>
            <Pencil size={14} />
            <span>Edit</span>
          </button>
          <button className={`${styles.actionBtn} ${styles.deleteBtn}`} onClick={() => onDelete(transaction)}>
            <Trash2 size={14} />
            <span>Delete</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default memo(TransactionCard);
