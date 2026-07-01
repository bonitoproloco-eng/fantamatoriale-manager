import StatCard from "@/components/common/StatCard";

export default function DashboardCards() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit,minmax(220px,1fr))",
        gap: 20,
      }}
    >
      <StatCard
        title="⚽ Giocatori"
        value="44"
      />

      <StatCard
        title="🔨 Venduti"
        value="0"
        color="#ef4444"
      />

      <StatCard
        title="👥 Allenatori"
        value="5"
        color="#16a34a"
      />

      <StatCard
        title="💰 Crediti"
        value="2500"
        color="#f59e0b"
      />
    </div>
  );
}