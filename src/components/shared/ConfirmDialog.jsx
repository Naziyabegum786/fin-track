import Modal from "./Modal";
import styles from "./ConfirmDialog.module.css";

export default function ConfirmDialog({ title, message, onConfirm, onCancel, confirmLabel = "Delete", variant = "danger" }) {
  return (
    <Modal title={title} onClose={onCancel}>
      <p className={styles.message}>{message}</p>
      <div className={styles.actions}>
        <button className={styles.cancelBtn} onClick={onCancel}>Cancel</button>
        <button className={`${styles.confirmBtn} ${styles[variant]}`} onClick={onConfirm}>
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
