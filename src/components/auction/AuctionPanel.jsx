import {
  useEffect,
  useState,
  useRef,
} from "react";
import { doc, onSnapshot, updateDoc } from "firebase/firestore";
import { db } from "../../services/firebase";
export default function AuctionPanel({ userData }) {
  const [auction, setAuction] = useState(null);
  const [countdown, setCountdown] = useState(null);
  const [customBid, setCustomBid] = useState("");
  const [loadingBid, setLoadingBid] = useState(false);
  const inputRef = useRef(null);
  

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
  inputRef.current?.focus();
}, [auction?.currentPlayerId]);

 useEffect(() => {
  const interval = setInterval(() => {
    if (!auction?.lastBidTime) {
      setCountdown(null);
      return;
    }

    const lastBid =
      typeof auction.lastBidTime === "number"
        ? auction.lastBidTime
        : auction.lastBidTime.toMillis();

    const elapsed = Math.floor(
      (Date.now() - lastBid) / 1000
    );

    const remaining = Math.max(
      0,
      15 - elapsed
    );

    setCountdown(remaining);
  }, 500);

  return () => clearInterval(interval);
}, [auction]);

  const raiseBid = async (amount) => {
  if (loadingBid) return;

  setLoadingBid(true);

  try {
    if (!auction) return;

    const newBid = auction.currentBid + amount;

    if (newBid > userData.credits) {
      alert("Crediti insufficienti");
      return;
    }

    await updateDoc(
      doc(db, "auction", "current"),
      {
        currentBid: newBid,
        leadingCoachId: userData.email,
        leadingCoachName:
          userData.teamName || userData.name,
        timeRemaining: 10,
        lastBidTime: Date.now(),
      }
    );
  } finally {
    setLoadingBid(false);
  }
};

  const raiseCustomBid = async () => {
  if (loadingBid) return;

  setLoadingBid(true);

  try {
    if (!auction) return;

    const amount = parseInt(customBid);

    if (isNaN(amount)) {
      alert("Inserisci un numero valido");
      return;
    }

    if (amount <= auction.currentBid) {
      alert(
        "L'offerta deve essere superiore a quella attuale"
      );
      return;
    }

    if (amount > userData.credits) {
      alert("Crediti insufficienti");
      return;
    }

    await updateDoc(
      doc(db, "auction", "current"),
      {
        currentBid: amount,
        leadingCoachId: userData.email,
        leadingCoachName:
          userData.teamName || userData.name,
        timeRemaining: 10,
        lastBidTime: Date.now(),
      }
    );

    setCustomBid("");
  } finally {
    setLoadingBid(false);
  }
};

  if (!auction || auction.status !== "open") {
    
    return (
      <div>
        <h2>Nessuna asta in corso</h2>
      </div>
    );
  }
  const isLeadingCoach =
  auction?.leadingCoachId === userData.email;

  return (
    <div
      style={{
        marginTop: 20,
        padding: 20,
        border: "1px solid #ccc",
        borderRadius: 10,
      }}
    >
      <h2>{auction.currentPlayerName}</h2>

<div
  style={{
    background: "#e8f5e9",
    color: "#111",
    padding: 10,
    borderRadius: 10,
    marginBottom: 20,
    fontWeight: "bold",
    textAlign: "center",
  }}
>
  💰 Crediti disponibili: {userData.credits}
</div>

<h3>
  Offerta attuale: {auction.currentBid}
</h3>

      <h2
        style={{
          fontSize: "72px",
          fontWeight: "bold",
          textAlign: "center",
          color:
            countdown <= 3
              ? "#ff3333"
              : countdown <= 5
              ? "#ffcc00"
              : "#00ff66",
        }}
      >
        {countdown === null ? "--" : countdown}
      </h2>

      <p>
        In vantaggio:{" "}
        {isLeadingCoach && (
  <div
    style={{
      color: "#22c55e",
      fontWeight: "bold",
      marginTop: 10,
    }}
  >
    ✓ Sei già in vantaggio
  </div>
)}
        {auction.leadingCoachName || "Nessuno"}
      </p>

      <div
  style={{
    display: "flex",
    gap: 15,
    marginBottom: 25,
    justifyContent: "center",
  }}
>
      
        <button

  disabled={

    loadingBid ||

    isLeadingCoach ||

    auction.currentBid + 1 >

      userData.credits

  }

  onClick={() => raiseBid(1)}

  style={{

    background: "#2563eb",

    color: "white",

    border: "none",

    borderRadius: "12px",

    padding: "15px 25px",

    fontSize: "24px",

    fontWeight: "bold",

    cursor: "pointer",

    minWidth: "90px",

  }}

>

  +1

</button>

<button
  disabled={
    loadingBid ||
    isLeadingCoach ||
    auction.currentBid + 5 >
      userData.credits
  }
  onClick={() => raiseBid(5)}
  style={{
    background: "#16a34a",
    color: "white",
    border: "none",
    borderRadius: "12px",
    padding: "15px 25px",
    fontSize: "24px",
    fontWeight: "bold",
    cursor: "pointer",
    minWidth: "90px",
  }}
>
  +5
</button>

<button
  disabled={
    loadingBid ||
    isLeadingCoach ||
    auction.currentBid + 10 >
      userData.credits
  }
  onClick={() => raiseBid(10)}
  style={{
    background: "#dc2626",
    color: "white",
    border: "none",
    borderRadius: "12px",
    padding: "15px 25px",
    fontSize: "24px",
    fontWeight: "bold",
    cursor: "pointer",
    minWidth: "90px",
  }}
>
  +10
</button>
      </div>

      <div
        style={{
          display: "flex",
          gap: 10,
          alignItems: "center",
        }}
      >
        <input
          ref={inputRef}
          type="number"
          value={customBid}
          onChange={(e) =>
            setCustomBid(e.target.value)
          }
          onKeyDown={(e) => {
  if (e.key === "Enter") {
    raiseCustomBid();
  }
}}
          placeholder={`Min ${
            auction.currentBid + 1
          }`}
          style={{
            padding: 10,
            width: 120,
            fontSize: 18,
          }}
        />

        <button
  disabled={
  loadingBid ||
  isLeadingCoach
}
  onClick={raiseCustomBid}
  style={{
    background: "#f59e0b",
    color: "white",
    border: "none",
    borderRadius: "12px",
    padding: "12px 25px",
    fontSize: "20px",
    fontWeight: "bold",
    cursor: "pointer",
  }}
>

{loadingBid

  ? "..."

  : isLeadingCoach

  ? "SEI IN TESTA"

  : "OFFRI"}
</button>
      </div>
    </div>
  );
}