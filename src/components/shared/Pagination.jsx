import { ChevronLeft, ChevronRight } from "lucide-react";
import { useAppContext } from "../../context/AppContext";
import styles from "./Pagination.module.css";

export default function Pagination({ currentPage, totalPages }) {
  const { dispatch } = useAppContext();

  if (totalPages <= 1) return null;

  const setPage = (p) => dispatch({ type: "SET_PAGE", payload: p });

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== "...") {
      pages.push("...");
    }
  }

  return (
    <div className={styles.pagination}>
      <button
        className={styles.btn}
        onClick={() => setPage(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
      >
        <ChevronLeft size={16} />
      </button>
      <div className={styles.pages}>
        {pages.map((p, i) =>
          p === "..." ? (
            <span key={`dots-${i}`} className={styles.dots}>...</span>
          ) : (
            <button
              key={p}
              className={`${styles.page} ${p === currentPage ? styles.active : ""}`}
              onClick={() => setPage(p)}
            >
              {p}
            </button>
          )
        )}
      </div>
      <button
        className={styles.btn}
        onClick={() => setPage(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  );
}
