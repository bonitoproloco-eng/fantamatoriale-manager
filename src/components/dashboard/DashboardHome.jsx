import DashboardCards from "./DashboardCards";
import TeamsOverview from "./TeamsOverview";
import RecentTransfers from "./RecentTransfers";

export default function DashboardHome() {
  return (
    <>
      <h1
        style={{
          marginBottom: 30,
        }}
      >
        🏠 Dashboard
      </h1>

      <DashboardCards />

      <div
        style={{
          marginTop: 30,
        }}
      >
        <TeamsOverview />
      </div>

      <div
        style={{
          marginTop: 30,
        }}
      >
        <RecentTransfers />
      </div>
    </>
  );
}