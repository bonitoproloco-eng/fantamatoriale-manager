export default function StatCard({
  title,
  value,
  color = "#1e3a8a",
}) {
  return (
    <div
      className="card"
      style={{
        borderTop: `6px solid ${color}`,
      }}
    >
      <div
        style={{
          color: "#64748b",
          fontSize: 18,
        }}
      >
        {title}
      </div>

      <div
        style={{
          fontSize: 42,
          fontWeight: "bold",
          marginTop: 15,
        }}
      >
        {value}
      </div>
    </div>
  );
}