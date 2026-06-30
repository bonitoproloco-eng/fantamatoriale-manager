import {
  collection,
  getDocs,
  query,
  orderBy,
  limit,
  updateDoc,
  doc,
  deleteDoc,
} from "firebase/firestore";

import { db } from "../../services/firebase";
export default function UndoLastAuction() {
  const undoLastAuction = async () => {
    const confirmUndo = window.confirm(
      "Annullare l'ultima aggiudicazione?"
    );

    if (!confirmUndo) return;

    try {
      const historyQuery = query(
        collection(db, "auctionHistory"),
        orderBy("createdAt", "desc"),
        limit(1)
      );

      const historySnapshot =
        await getDocs(historyQuery);

      if (historySnapshot.empty) {
        alert("Nessuna aggiudicazione trovata");
        return;
      }

      const lastDoc =
        historySnapshot.docs[0];

      const data = lastDoc.data();

      const coachRef = doc(
        db,
        "users",
        data.coachDocId
      );

      const coachSnapshot =
        await getDocs(
          query(
            collection(db, "users")
          )
        );

      let coachData = null;

      coachSnapshot.forEach((d) => {
        if (d.id === data.coachDocId) {
          coachData = d.data();
        }
      });

      if (!coachData) {
        alert("Allenatore non trovato");
        return;
      }

      await updateDoc(coachRef, {
        credits:
          coachData.credits + data.price,

        playersBought:
          Math.max(
            0,
            (coachData.playersBought || 0) - 1
          ),
      });

      await updateDoc(
        doc(
          db,
          "players",
          data.playerId
        ),
        {
          sold: false,
          teamId: null,
          price: 0,
        }
      );

      await deleteDoc(lastDoc.ref);

      alert(
        "Ultima aggiudicazione annullata"
      );
    } catch (error) {
      console.error(error);

      alert(
        "Errore durante l'annullamento"
      );
    }
  };

  return (
    <button
      onClick={undoLastAuction}
      style={{
        background: "#cc0000",
        color: "white",
        padding: "10px 15px",
        border: "none",
        borderRadius: 8,
        cursor: "pointer",
      }}
    >
      🔙 Annulla Ultima Aggiudicazione
    </button>
  );
}
