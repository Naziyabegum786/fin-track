import { useMediaQuery } from "../../hooks/useMediaQuery";
import Header from "./Header";
import Sidebar from "./Sidebar";
import MobileBottomNav from "./MobileBottomNav";
import Footer from "./Footer";
import styles from "./AppLayout.module.css";

export default function AppLayout({ activePage, setActivePage, children }) {
  const device = useMediaQuery();
  const isMobile = device === "mobile";

  return (
    <div className={styles.layout}>
      <Header />
      {!isMobile && <Sidebar activePage={activePage} setActivePage={setActivePage} />}
      <main className={styles.main}>
        {children}
        <Footer />
      </main>
      {isMobile && <MobileBottomNav activePage={activePage} setActivePage={setActivePage} />}
    </div>
  );
}
