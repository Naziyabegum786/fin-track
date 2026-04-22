import ConfirmDialog from "../shared/ConfirmDialog";

export default function DeleteConfirm({ transaction, onConfirm, onCancel }) {
  return (
    <ConfirmDialog
      title="Delete Transaction"
      message={`Are you sure you want to delete "${transaction.description}"? This action cannot be undone.`}
      onConfirm={onConfirm}
      onCancel={onCancel}
      confirmLabel="Delete"
      variant="danger"
    />
  );
}
