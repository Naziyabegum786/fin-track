import { memo } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { CATEGORIES } from "../../data/mockData";
import { formatCurrency, formatDate } from "../../utils/formatters";
import Badge from "../shared/Badge";
import styles from "./TransactionRow.module.css";

function TransactionRow({ transaction, isAdmin, onEdit, onDelete }) {
  const cat = CATEGORIES.find((c) => c.id === transaction.category);

  return (
    <tr className={styles.row}>
      <td className={styles.cell}>{formatDate(transaction.date)}</td>
      <td className={styles.cell}>
        <span className={styles.desc}>{transaction.description}</span>
      </td>
      <td className={styles.cell}>
        <Badge variant={transaction.type}>{transaction.type}</Badge>
      </td>
      <td className={styles.cell}>
        <span className={styles.catLabel}>
          <span className={styles.catDot} style={{ background: cat?.color }} />
          {cat?.label || transaction.category}
        </span>
      </td>
      <td className={`${styles.cell} ${styles.amountCell}`}>
        <span className={transaction.type === "income" ? styles.income : styles.expense}>
          {transaction.type === "income" ? "+" : "-"} {formatCurrency(transaction.amount)}
        </span>
      </td>
      <td className={`${styles.cell} ${styles.noteCell}`}>
        <span className={styles.note}>{transaction.note || "—"}</span>
      </td>
      {isAdmin && (
        <td className={`${styles.cell} ${styles.actionsCell}`}>
          <button className={styles.actionBtn} onClick={() => onEdit(transaction)} aria-label="Edit">
            <Pencil size={14} />
          </button>
          <button className={`${styles.actionBtn} ${styles.deleteBtn}`} onClick={() => onDelete(transaction)} aria-label="Delete">
            <Trash2 size={14} />
          </button>
        </td>
      )}
    </tr>
  );
}

export default memo(TransactionRow);
