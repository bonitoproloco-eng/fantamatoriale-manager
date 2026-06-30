import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  onSnapshot,
} from "firebase/firestore";

import { db } from "./services/firebase";

export default function Teams() {
  const [teams, setTeams] = useState([]);
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    const loadTeams = async () => {
      const snapshot = await getDocs(
        collection(db, "users")
      );

      const list = [];

      snapshot.forEach((doc) => {
        const data = doc.data();

        if (data.role === "coach") {
          list.push(data);
        }
      });

      setTeams(list);
    };

    loadTeams();

    const unsubscribe = onSnapshot(
      collection(db, "players"),
      (snapshot) => {
        const list = [];

        snapshot.forEach((doc) => {
          list.push({
            id: doc.id,
            ...doc.data(),
          });
        });

        setPlayers(list);
      }
    );

    return unsubscribe;
  }, []);

  return (
    <div
      style={{
        padding: 20,
        background: "#111",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <h1>🏆 Rose FantAmatoriale</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(350px,1fr))",
          gap: 20,
        }}
      >
        {teams.map((team) => {
          const roster = players.filter(
            (p) => p.teamId === team.email
          );

          const spent = roster.reduce(
            (sum, p) => sum + (p.price || 0),
            0
          );

          return (
            <div
              key={team.email}
              style={{
                border: "1px solid #444",
                borderRadius: 12,
                padding: 20,
              }}
            >
              <h2>
                {team.teamName || team.name}
              </h2>

              <p>
                Crediti residui: {team.credits}
              </p>

              <p>
                Giocatori: {roster.length}
              </p>

              <p>
                Totale speso: {spent}
              </p>

              <hr />

              {roster.map((player) => (
                <div
                  key={player.id}
                  style={{
                    marginBottom: 8,
                  }}
                >
                  {player.nome} {player.cognome}
                  {" - "}
                  {player.price}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
