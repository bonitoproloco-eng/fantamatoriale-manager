import {
  collection,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

import { db } from "../../services/firebase";

export default function ResetTournament() {
  const handleReset = async () => {
    const confirmReset = window.confirm(
      "ATTENZIONE!\n\nVerranno cancellate tutte le aggiudicazioni.\n\nContinuare?"
    );

    if (!confirmReset) return;

    const secondConfirm = window.prompt(
      'Scrivi RESET per confermare'
    );

    if (secondConfirm !== "RESET") return;

    try {
      // Reset players

      const playersSnapshot =
        await getDocs(
          collection(db, "players")
        );

      for (const player of playersSnapshot.docs) {
        await updateDoc(player.ref, {
          sold: false,
          teamId: null,
          price: 0,
        });
      }

      // Reset users

      const usersSnapshot =
        await getDocs(
          collection(db, "users")
        );

      for (const user of usersSnapshot.docs) {
        const data = user.data();

        if (data.role === "coach") {
          await updateDoc(user.ref, {
            credits: 500,
            playersBought: 0,
          });
        }
      }

      // Delete history

      const historySnapshot =
        await getDocs(
          collection(db, "auctionHistory")
        );

      for (const item of historySnapshot.docs) {
        await deleteDoc(item.ref);
      }

      // Reset auction

      await updateDoc(
  doc(db, "auction", "current"),
  {
    status: "closed",
    auctionStarted: false,
    currentBid: 0,
    currentPlayerId: "",
    currentPlayerName: "",
    leadingCoachId: "",
    leadingCoachName: "",
    winnerCoachId: "",
    lastWinnerName: "",
    lastWinnerCoach: "",
    lastWinnerPrice: 0,
    timeRemaining: 10,
    lastBidTime: Date.now(),
  }
);

      alert("Torneo resettato");
    } catch (error) {
      console.error(error);

      alert("Errore durante il reset");
    }
  };

  return (
    <button
      onClick={handleReset}
      style={{
        background: "#990000",
        color: "white",
        padding: "10px 15px",
        border: "none",
        borderRadius: 8,
        cursor: "pointer",
        marginLeft: 10,
      }}
    >
      🗑️ Reset Torneo
    </button>
  );
}
