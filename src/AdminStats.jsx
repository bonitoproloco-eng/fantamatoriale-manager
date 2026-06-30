import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
} from "firebase/firestore";

import { db } from "./services/firebase";

export default function AdminStats() {
  const [players, setPlayers] = useState([]);
  const [users, setUsers] = useState([]);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const unsubscribeUsers = onSnapshot(
      collection(db, "users"),
      (snapshot) => {
        const list = [];

        snapshot.forEach((doc) => {
          const data = doc.data();

          if (data.role === "coach") {
            list.push(data);
          }
        });

        setUsers(list);
      }
    );

    const unsubscribePlayers = onSnapshot(
      collection(db, "players"),
      (snapshot) => {
        const list = [];

        snapshot.forEach((doc) => {
          list.push(doc.data());
        });

        setPlayers(list);
      }
    );

    const unsubscribeHistory = onSnapshot(
      collection(db, "auctionHistory"),
      (snapshot) => {
        const list = [];

        snapshot.forEach((doc) => {
          list.push(doc.data());
        });

        list.sort(
          (a, b) =>
            (b.createdAt || 0) -
            (a.createdAt || 0)
        );

        setHistory(list);
      }
    );

    return () => {
      unsubscribeUsers();
      unsubscribePlayers();
      unsubscribeHistory();
    };
  }, []);

  const soldPlayers = players.filter(
    (p) => p.sold
  ).length;

  const availablePlayers =
    players.length - soldPlayers;

  return (
    <div
      style={{
        marginBottom: 30,
        padding: 20,
        border: "1px solid #444",
        borderRadius: 12,
      }}
    >
      <h2>📊 Stato Asta</h2>

      <p>
        Giocatori disponibili: {availablePlayers}
      </p>

      <p>
        Giocatori venduti: {soldPlayers}
      </p>

      <hr />

      <h3>🏆 Squadre</h3>

      {users.map((user) => (
        <div key={user.email}>
          {user.teamName || user.name}
          {" - "}
          {user.credits} crediti
          {" - "}
          {user.playersBought || 0} giocatori
        </div>
      ))}

      <hr />

      <h3>📝 Ultimi acquisti</h3>

      {history.slice(0, 10).map((item, index) => (
        <div key={index}>
          {item.playerName}
          {" → "}
          {item.coachName}
          {" ("}
          {item.price}
          {")"}
        </div>
      ))}
    </div>
  );
}