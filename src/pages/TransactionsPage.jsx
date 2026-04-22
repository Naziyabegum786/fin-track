import { useState } from "react";
import { Plus } from "lucide-react";
import { useAppContext } from "../context/AppContext";
import { useTransactions } from "../hooks/useTransactions";
import { useMediaQuery } from "../hooks/useMediaQuery";
import PageWrapper from "../components/layout/PageWrapper";
import TransactionSearch from "../components/transactions/TransactionSearch";
import TransactionFilters from "../components/transactions/TransactionFilters";
import TransactionList from "../components/transactions/TransactionList";
import TransactionForm from "../components/transactions/TransactionForm";
import DeleteConfirm from "../components/transactions/DeleteConfirm";
import ExportButton from "../components/shared/ExportButton";
import Modal from "../components/shared/Modal";
import styles from "./TransactionsPage.module.css";

export default function TransactionsPage() {
  const { state } = useAppContext();
  const { filtered, addTransaction, editTransaction, deleteTransaction } = useTransactions();
  const device = useMediaQuery();
  const isAdmin = state.role === "admin";

  const [showForm, setShowForm] = useState(false);
  const [editingTx, setEditingTx] = useState(null);
  const [deletingTx, setDeletingTx] = useState(null);

  function handleAdd(data) {
    addTransaction(data);
    setShowForm(false);
  }

  function handleEdit(data) {
    editTransaction({ ...data, id: editingTx.id });
    setEditingTx(null);
  }

  function handleDelete() {
    deleteTransaction(deletingTx.id);
    setDeletingTx(null);
  }

  return (
    <PageWrapper title="Transactions">
      <div className={styles.toolbar}>
        <TransactionSearch resultCount={filtered.length} />
        <div className={styles.actions}>
          <ExportButton transactions={filtered} />
          {isAdmin && device !== "mobile" && (
            <button className={styles.addBtn} onClick={() => setShowForm(true)}>
              <Plus size={16} />
              Add Transaction
            </button>
          )}
        </div>
      </div>

      <TransactionFilters />

      <TransactionList
        onEdit={(tx) => setEditingTx(tx)}
        onDelete={(tx) => setDeletingTx(tx)}
      />

      {/* FAB for mobile */}
      {isAdmin && device === "mobile" && (
        <button
          className={styles.fab}
          onClick={() => setShowForm(true)}
          aria-label="Add transaction"
        >
          <Plus size={24} />
        </button>
      )}

      {/* Add modal */}
      {showForm && (
        <Modal title="Add Transaction" onClose={() => setShowForm(false)}>
          <TransactionForm onSubmit={handleAdd} onCancel={() => setShowForm(false)} />
        </Modal>
      )}

      {/* Edit modal */}
      {editingTx && (
        <Modal title="Edit Transaction" onClose={() => setEditingTx(null)}>
          <TransactionForm
            initialData={{
              description: editingTx.description,
              amount: editingTx.amount,
              type: editingTx.type,
              category: editingTx.category,
              date: editingTx.date,
              note: editingTx.note || "",
            }}
            onSubmit={handleEdit}
            onCancel={() => setEditingTx(null)}
          />
        </Modal>
      )}

      {/* Delete confirm */}
      {deletingTx && (
        <DeleteConfirm
          transaction={deletingTx}
          onConfirm={handleDelete}
          onCancel={() => setDeletingTx(null)}
        />
      )}
    </PageWrapper>
  );
}
