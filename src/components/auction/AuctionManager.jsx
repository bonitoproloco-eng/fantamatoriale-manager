import { useEffect, useRef, useState } from "react";
import {
  doc,
  onSnapshot,
  updateDoc,
  collection,
  getDocs,
  query,
  where, 
  addDoc,
} from "firebase/firestore";

import { db } from "../../services/firebase";

export default function AuctionManager() {
  const [auction, setAuction] = useState(null);
  const processingRef = useRef(false);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      doc(db, "auction", "current"),
      (snapshot) => {
        setAuction(snapshot.data());
      }
    );

    return unsubscribe;
  }, []);

  useEffect(() => {
    const interval = setInterval(async () => {
      if (!auction) return;

      if (auction.status !== "open") return;

      if (!auction.leadingCoachId) return;

      if (processingRef.current) return;

      const lastBid =
        typeof auction.lastBidTime === "number"
          ? auction.lastBidTime
          : auction.lastBidTime?.toMillis?.();

      if (!lastBid) return;

      const elapsed = Math.floor(
        (Date.now() - lastBid) / 1000
      );

      if (elapsed < 15) return;

      processingRef.current = true;

      try {
        const usersRef = collection(db, "users");

        const q = query(
          usersRef,
          where("email", "==", auction.leadingCoachId)
        );

        const usersSnapshot = await getDocs(q);

        if (usersSnapshot.empty) {
          processingRef.current = false;
          return;
        }

        const coachDoc = usersSnapshot.docs[0];
        const coachData = coachDoc.data();

        await updateDoc(coachDoc.ref, {
          credits:
            coachData.credits - auction.currentBid,
          playersBought:
            (coachData.playersBought || 0) + 1,
        });

        await updateDoc(
  doc(
    db,
    "players",
    auction.currentPlayerId
  ),
  {
    sold: true,
    teamId: auction.leadingCoachId,
    price: auction.currentBid,
  }
);

// Salva storico

await addDoc(

  collection(db, "auctionHistory"),

  {

    playerId:

      auction.currentPlayerId,

    playerName:

      auction.currentPlayerName,

    coachDocId:

      coachDoc.id,

    coachId:

      auction.leadingCoachId,

    coachName:

      auction.leadingCoachName,

    price:

      auction.currentBid,

    createdAt:

      Date.now(),

  }

);

// Chiude asta

await updateDoc(
  doc(db, "auction", "current"),
  {
    status: "closed",

    winnerCoachId:
      auction.leadingCoachId,

    lastWinnerName:
      auction.currentPlayerName,

    lastWinnerCoach:
      auction.leadingCoachName,

    lastWinnerPrice:
      auction.currentBid,
  }
);

        alert(
          `${auction.currentPlayerName} aggiudicato a ${auction.leadingCoachName} per ${auction.currentBid} crediti`
        );
      } catch (error) {
        console.error(error);
      } finally {
        processingRef.current = false;
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [auction]);
  const showCaptains = async () => {
  console.log("Pulsante premuto");

  await updateDoc(
    doc(db, "auction", "current"),
    {
      showCaptains: true,
      captainsShownAt: Date.now(),
    }
  );

  console.log("Firestore aggiornato");
};
  return null;
  <button onClick={showCaptains}>

    🏆 Mostra Capitani

</button>
}