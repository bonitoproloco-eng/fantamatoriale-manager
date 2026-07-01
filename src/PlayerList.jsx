import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  doc,
  updateDoc
} from "firebase/firestore";

import { db } from "./services/firebase";

export default function PlayerList() {
  const [players, setPlayers] = useState([]);
  const [search, setSearch] = useState("");

  const loadPlayers = async () => {
    const snapshot = await getDocs(collection(db, "players"));

    const list = [];

    snapshot.forEach((docSnap) => {
      const data = docSnap.data();

      if (!data.sold) {
        list.push({
          id: docSnap.id,
          ...data,
        });
      }
    });

    list.sort((a, b) =>
      `${a.cognome} ${a.nome}`.localeCompare(
        `${b.cognome} ${b.nome}`
      )
    );

    setPlayers(list);
  };

  const callPlayer = async (player) => {
    await updateDoc(
  doc(db, "auction", "current"),
  {
    status: "open",
    showCaptains: false,   // 👈 AGGIUNGI QUESTA RIGA

    currentPlayerId: player.id,
    currentPlayerName: `${player.nome} ${player.cognome}`,

    currentBid: 0,

    leadingCoachId: "",
    leadingCoachName: "",

    winnerCoachId: "",
    lastWinnerCoach: "",
    lastWinnerName: "",
    lastWinnerPrice: 0,

    timeRemaining: 15,
    lastBidTime: null,
  }
);

    alert(`${player.nome} ${player.cognome} chiamato`);
  };

  useEffect(() => {
    loadPlayers();
  }, []);

  const filtered = players.filter((p) =>
    `${p.nome} ${p.cognome}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Giocatori disponibili</h2>

      <input
        placeholder="Cerca giocatore..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div style={{ marginTop: 20 }}>
        {filtered.map((player) => (
          <div
            key={player.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 10,
              borderBottom: "1px solid #ddd",
              paddingBottom: 5,
            }}
          >
            <span>
              {player.nome} {player.cognome}
            </span>

            <button
              onClick={() => callPlayer(player)}
            >
              CHIAMA
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
