import { useState, useRef, useEffect } from "react";
import { Download, ChevronDown } from "lucide-react";
import { exportToCSV, exportToJSON } from "../../utils/exportData";
import styles from "./ExportButton.module.css";

export default function ExportButton({ transactions }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className={styles.wrapper} ref={ref}>
      <button className={styles.btn} onClick={() => setOpen(!open)}>
        <Download size={16} />
        <span>Export</span>
        <ChevronDown size={14} />
      </button>
      {open && (
        <div className={styles.dropdown}>
          <button className={styles.option} onClick={() => { exportToCSV(transactions); setOpen(false); }}>
            Export as CSV
          </button>
          <button className={styles.option} onClick={() => { exportToJSON(transactions); setOpen(false); }}>
            Export as JSON
          </button>
        </div>
      )}
    </div>
  );
}
