import PageWrapper from "../components/layout/PageWrapper";
import SummaryCards from "../components/dashboard/SummaryCards";
import BalanceTrendChart from "../components/dashboard/BalanceTrendChart";
import SpendingDonut from "../components/dashboard/SpendingDonut";
import IncomeVsExpenseBar from "../components/dashboard/IncomeVsExpenseBar";
import RecentTransactions from "../components/dashboard/RecentTransactions";
import styles from "./DashboardPage.module.css";

export default function DashboardPage({ setActivePage }) {
  return (
    <PageWrapper title="Dashboard">
      <SummaryCards />
      <div className={styles.chartGrid}>
        <div className={styles.chartTrend}>
          <BalanceTrendChart />
        </div>
        <div className={styles.chartDonut}>
          <SpendingDonut />
        </div>
      </div>
      <div className={styles.bottomRow}>
        <div className={styles.barChart}>
          <IncomeVsExpenseBar />
        </div>
        <div className={styles.recent}>
          <RecentTransactions onViewAll={() => setActivePage("transactions")} />
        </div>
      </div>
    </PageWrapper>
  );
}
