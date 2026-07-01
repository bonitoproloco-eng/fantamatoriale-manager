const menu = [
  { id: "home", label: "🏠 Dashboard" },
  { id: "auction", label: "🔨 Asta" },
  { id: "captains", label: "🎲 Capitani" },
  { id: "players", label: "⚽ Giocatori" },
  { id: "excel", label: "📥 Import Excel" },
  { id: "stats", label: "📊 Statistiche" },
  { id: "settings", label: "⚙️ Impostazioni" },
];

export default function Sidebar({
  page,
  setPage,
}) {
  return (
    <div className="sidebar">
      <h2
        style={{
          padding: 20,
          borderBottom: "1px solid rgba(255,255,255,.15)",
        }}
      >
        ⚽ FantAmatoriale
      </h2>

      {menu.map((item) => (
        <div
          key={item.id}
          onClick={() => setPage(item.id)}
          style={{
            padding: 18,
            cursor: "pointer",
            background:
              page === item.id
                ? "rgba(255,255,255,.15)"
                : "transparent",
            fontWeight:
              page === item.id ? "bold" : "normal",
          }}
        >
          {item.label}
        </div>
      ))}
    </div>
  );
}