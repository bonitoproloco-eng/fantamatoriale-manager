export default function Header({ userData }) {
  return (
    <div
      style={{
        height: 70,
        borderBottom: "1px solid #ddd",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 25px",
        background: "white",
      }}
    >
      <h2>FantAmatoriale Manager</h2>

      <strong>{userData.name}</strong>
    </div>
  );
}