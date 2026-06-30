import { useEffect, useState } from "react";
import {

  collection,
  getDocs,
  getDoc,
  onSnapshot,
  query,
  doc,
  where,
  setDoc,
  writeBatch,
  increment,
  updateDoc,

} from "firebase/firestore";
import { db } from "./services/firebase";

export default function CaptainManager() {
  const [players, setPlayers] = useState([]);
  const [selected, setSelected] = useState([]);
  const [search, setSearch] = useState("");
  const [drawResult, setDrawResult] = useState([]);
  const [showConfirm, setShowConfirm] = useState(false);
  
  useEffect(() => {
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

        list.sort((a, b) =>
          `${a.cognome} ${a.nome}`.localeCompare(
            `${b.cognome} ${b.nome}`
          )
        );

        setPlayers(list);
      }
    );

    return unsubscribe;
  }, []);

  const togglePlayer = (id) => {
    if (selected.includes(id)) {
      setSelected(selected.filter((p) => p !== id));
      return;
    }

    if (selected.length >= 5) {
      alert("Puoi selezionare solo 5 capitani.");
      return;
    }

    setSelected([...selected, id]);
  };
const saveCaptains = async () => {

  if (selected.length !== 5) {

    alert("Devi selezionare esattamente 5 capitani.");

    return;

  }

  await setDoc(

    doc(db, "captains", "current"),

    {

      players: selected,

    }

  );

  alert("✅ Capitani salvati.");

};
const drawCaptains = async () => {
  console.log("Sorteggio avviato");
  
  const captainDoc = await getDoc(
    doc(db, "captains", "current")
  );

  const captainIds = captainDoc.data().players;

  const captainPlayers = players.filter((p) =>
    captainIds.includes(p.id)
  );

  const coachSnapshot = await getDocs(
    query(
      collection(db, "users"),
      where("role", "==", "coach")
    )
  );

  const coaches = [];

  coachSnapshot.forEach((doc) => {
    coaches.push({
      id: doc.id,
      ...doc.data(),
    });
  });
  // Mischia capitani
  captainPlayers.sort(() => Math.random() - 0.5);

  // Mischia squadre
  coaches.sort(() => Math.random() - 0.5);

  const result = [];

  for (let i = 0; i < 5; i++) {
    result.push({
      coach: coaches[i],
      captain: captainPlayers[i],
    });
  }
  console.log(result);
  setDrawResult(result);
  setShowConfirm(true);};
const confirmDraw = async () => {
  if (drawResult.length !== 5) {
    alert("Il sorteggio non è completo.");
    return;
  }

  const ok = window.confirm(
    "Confermare il sorteggio dei capitani?\n\nL'operazione sarà definitiva."
  );

  if (!ok) return;

  const batch = writeBatch(db);

  drawResult.forEach((row) => {

    // Aggiorna il giocatore
    batch.update(
      doc(db, "players", row.captain.id),
      {
        sold: true,
        captain: true,
        teamId: row.coach.email,
        price: 0,
      }
    );

    // Aggiorna l'allenatore
    batch.update(
      doc(db, "users", row.coach.docId),
      {
        playersBought: increment(1),
      }
    );

  });
  
const captainsList = drawResult.map((row) => ({
  team: row.coach.teamName,
  player: `${row.captain.cognome} ${row.captain.nome}`,
}));
  await batch.commit();
  console.log("Sto salvando:", captainsList);

try {
  console.log("Sto salvando i capitani...");
  console.log(captainsList);

  await setDoc(
  doc(db, "captains", "current"),
  {
    list: captainsList,
    createdAt: Date.now(),
  }
);

  console.log("✅ Capitani salvati");
} catch (error) {
  console.error("ERRORE FIRESTORE:", error);
}

console.log("Salvato!");
  alert("🏆 Capitani assegnati con successo!");

  setSelected([]);
  setDrawResult([]);
  setShowConfirm(false);
};
  const filteredPlayers = players.filter((p) =>
    `${p.cognome} ${p.nome}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );
  const captainsData = drawResult.map(row => ({
  team: row.coach.teamName,
  player: `${row.captain.cognome} ${row.captain.nome}`
}));
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: 12,
        padding: 20,
        marginBottom: 30,
        background: "#fff",
      }}
    >
      <h2>⚽ Gestione Capitani</h2>

      <input
        type="text"
        placeholder="🔍 Cerca giocatore..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        style={{
          width: "100%",
          padding: 10,
          fontSize: 16,
          marginBottom: 20,
        }}
      />

      <p>
        <strong>
          Selezionati: {selected.length}/5
        </strong>
      </p>

      <div
        style={{
          maxHeight: 400,
          overflowY: "auto",
        }}
      >
        {filteredPlayers.map((player) => {
          const active = selected.includes(player.id);

          return (
            <div
              key={player.id}
              onClick={() =>
                togglePlayer(player.id)
              }
              style={{
                padding: 12,
                marginBottom: 8,
                cursor: "pointer",
                borderRadius: 8,
                border: active
                  ? "2px solid #16a34a"
                  : "1px solid #ddd",
                background: active
                  ? "#dcfce7"
                  : "#fff",
                display: "flex",
                justifyContent:
                  "space-between",
              }}
            >
              <span>
                {player.cognome} {player.nome}
              </span>

              {active && "✅"}
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 20,
          display: "flex",
          gap: 10,
        }}
      >
        <button

  disabled={selected.length !== 5}

  onClick={saveCaptains}

>

  💾 Salva Capitani

</button>

        <button

  disabled={selected.length !== 5}

  onClick={drawCaptains}

>

  🎲 Sorteggia

</button>
</div>
{showConfirm && (
  <div
    style={{
      marginTop: 30,
      background: "#f8fafc",
      border: "2px solid #d4af37",
      borderRadius: 15,
      padding: 20,
    }}
  >
    <h2
      style={{
        textAlign: "center",
        color: "#d4af37",
      }}
    >
      🎲 Risultato del Sorteggio
    </h2>

    {drawResult.map((row) => (
  <div
    key={row.coach.id}
    style={{
      background: "linear-gradient(135deg,#0f172a,#1e3a8a)",
      color: "white",
      borderRadius: 16,
      padding: 20,
      marginBottom: 18,
      boxShadow: "0 10px 20px rgba(0,0,0,.15)",
      border: "2px solid #d4af37",
    }}
  >
    <div
      style={{
        fontSize: 26,
        fontWeight: "bold",
        color: "#facc15",
      }}
    >
      🏆 {row.coach.teamName}
    </div>

    <div
      style={{
        marginTop: 15,
        fontSize: 28,
        fontWeight: "700",
      }}
    >
      👤 {row.captain.cognome} {row.captain.nome}
    </div>
  </div>
))}

    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: 15,
        marginTop: 25,
      }}
    >
      <button
  onClick={drawCaptains}
  style={{
    background: "#f59e0b",
    color: "white",
    border: "none",
    borderRadius: 12,
    padding: "14px 28px",
    fontSize: 18,
    fontWeight: "bold",
    cursor: "pointer",
  }}
>
  🔄 Rifai Sorteggio
</button>

      <button
  onClick={confirmDraw}
  style={{
    background: "#16a34a",
    color: "white",
    border: "none",
    borderRadius: 12,
    padding: "14px 28px",
    fontSize: 18,
    fontWeight: "bold",
    cursor: "pointer",
  }}
>
  ✅ Conferma
</button>
    </div>
  </div>
)}
{drawResult.length > 0 && (
  <button
    onClick={confirmDraw}
    style={{
      marginTop: 20,
      padding: "12px 24px",
      background: "#16a34a",
      color: "white",
      border: "none",
      borderRadius: 8,
      cursor: "pointer",
      fontSize: 18,
      fontWeight: "bold",
    }}
  >
    ✅ Conferma Sorteggio
  </button>
)}
      </div>
  );
}