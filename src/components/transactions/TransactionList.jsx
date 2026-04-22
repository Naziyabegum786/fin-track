import { useAppContext } from "../../context/AppContext";
import TransactionRow from "./TransactionRow";
import TransactionCard from "./TransactionCard";
import EmptyState from "../shared/EmptyState";
import Pagination from "../shared/Pagination";
import { useTransactions } from "../../hooks/useTransactions";
import { SearchX } from "lucide-react";
import styles from "./TransactionList.module.css";

export default function TransactionList({ onEdit, onDelete }) {
  const { state } = useAppContext();
  const { filtered, paginated, totalPages, currentPage } = useTransactions();
  const isAdmin = state.role === "admin";

  if (filtered.length === 0) {
    const hasFilters = state.filters.search || state.filters.category !== "all" || state.filters.type !== "all" || state.filters.dateRange.start || state.filters.dateRange.end;

    if (hasFilters) {
      return (
        <EmptyState
          icon={SearchX}
          title={state.filters.search ? `No results for "${state.filters.search}"` : "No transactions match your filters"}
          description="Try adjusting your filters or search terms"
          action={
            <button className={styles.resetBtn} onClick={() => state.dispatch?.({ type: "RESET_FILTERS" })}>
              Reset Filters
            </button>
          }
        />
      );
    }

    return (
      <EmptyState
        title={isAdmin ? "Add your first transaction" : "No data yet"}
        description={isAdmin ? "Click the Add button to create a new transaction" : "Transactions will appear here"}
      />
    );
  }

  return (
    <div>
      {/* Mobile: card list */}
      <div className={styles.cardList}>
        {paginated.map((t) => (
          <TransactionCard
            key={t.id}
            transaction={t}
            isAdmin={isAdmin}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>

      {/* Desktop: table */}
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.th}>Date</th>
              <th className={styles.th}>Description</th>
              <th className={styles.th}>Type</th>
              <th className={styles.th}>Category</th>
              <th className={`${styles.th} ${styles.thRight}`}>Amount</th>
              <th className={`${styles.th} ${styles.thNote}`}>Note</th>
              {isAdmin && <th className={`${styles.th} ${styles.thRight}`}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {paginated.map((t) => (
              <TransactionRow
                key={t.id}
                transaction={t}
                isAdmin={isAdmin}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>
      </div>

      <Pagination currentPage={currentPage} totalPages={totalPages} />
    </div>
  );
}
