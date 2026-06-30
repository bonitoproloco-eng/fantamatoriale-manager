import { doc, updateDoc } from "firebase/firestore";
import { db } from "./services/firebase";

export default function ShowCaptainsButton() {
  const showCaptains = async () => {
    await updateDoc(
      doc(db, "auction", "current"),
      {
        showCaptains: true,
        captainsShownAt: Date.now(),
      }
    );
  };

  return (
    <button
      onClick={showCaptains}
      style={{
        background: "#2563eb",
        color: "white",
        padding: "12px 20px",
        border: "none",
        borderRadius: "10px",
        fontWeight: "bold",
        cursor: "pointer",
        marginBottom: "20px",
      }}
    >
      🏆 Mostra Capitani
    </button>
  );
}