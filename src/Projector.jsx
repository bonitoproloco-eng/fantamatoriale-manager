import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "./services/firebase";

export default function Projector() {
  const [auction, setAuction] = useState(null);
  const [countdown, setCountdown] = useState(null);
  const [captains, setCaptains] = useState([]);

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
  const unsubscribe = onSnapshot(
    doc(db, "captains", "current"),
    (snapshot) => {
      if (!snapshot.exists()) return;

      setCaptains(snapshot.data().list || []);
    }
  );

  return unsubscribe;
}, []);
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

  if (!auction) {
    return (
      <div
        style={{
          background: "#0f172a",
          color: "white",
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "40px",
        }}
      >
        Caricamento...
      </div>
    );
  }

  const showWinner =
    auction.status === "closed" &&
    auction.lastWinnerName;
const showCaptainScreen =
  auction?.showCaptains === true;
  const timerColor =
  countdown === null
    ? "#ffffff"
    : countdown <= 3
    ? "#ef4444"
    : countdown <= 5
    ? "#f59e0b"
    : "#22c55e";

const winnerStyles = `
@keyframes winnerZoom {
  0%{
    opacity:0;
    transform:scale(.75) rotate(-2deg);
  }

  60%{
    transform:scale(1.05);
  }

  100%{
    opacity:1;
    transform:scale(1);
  }
}

@keyframes winnerPulse{

  0%{
    transform:scale(1);
  }

  50%{
    transform:scale(1.08);
  }

  100%{
    transform:scale(1);
  }
}
`;
if (showCaptainScreen && captains.length === 0) {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#07142b",
        color: "white",
        fontSize: "50px",
      }}
    >
      Caricamento capitani...
    </div>
  );
}
if (showCaptainScreen) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#07142b,#0b1f42,#07142b)",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px",
        boxSizing: "border-box",
      }}
    >
      <h1
        style={{
          fontSize: "80px",
          color: "#d4af37",
          marginBottom: "50px",
        }}
      >
        🏆 CAPITANI UFFICIALI 🏆
      </h1>

      {captains.map((c, index) => (
        <div
          key={index}
          style={{
            width: "70%",
            background: "rgba(255,255,255,0.08)",
            borderRadius: "20px",
            padding: "25px",
            marginBottom: "20px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: "42px",
              color: "#facc15",
              fontWeight: "bold",
            }}
          >
            🏆 {c.team}
          </div>

          <div
            style={{
              fontSize: "52px",
              marginTop: "10px",
              fontWeight: "900",
            }}
          >
            👑 {c.player}
          </div>
        </div>
      ))}
    </div>
  );
}
return (
  <div
    style={{
      minHeight: "100vh",
      background:
        "linear-gradient(135deg,#07142b,#0b1f42,#07142b)",
      color: "white",
      padding: "20px",
      boxSizing: "border-box",
      fontFamily: "Arial, sans-serif",
    }}
  >
    <style>{winnerStyles}</style>
    {/* HEADER */}

    <div
      style={{
        textAlign: "center",
        marginBottom: "20px",
      }}
    >
      <h1
        style={{
          fontSize: "70px",
          margin: 0,
          fontWeight: "900",
        }}
      >
        ⚽ FANTAMATORIALE ⚽
      </h1>

      
    </div>

    {showWinner ? (
  <div
    style={{
      height: "72vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      animation: "winnerZoom .6s ease-out",
    }}
  >
    <div
      style={{
        width: "900px",
        textAlign: "center",
        color: "white",
        paddingTop: "80px",
      }}
    >
      <div
  style={{
    fontSize: "70px",
    marginBottom: "35px",
    animation: "winnerPulse 1.3s infinite",
  }}
>
  🏆
</div>

      <h1
  style={{
    fontSize: "64px",
    margin: 0,
    letterSpacing: "6px",
    fontWeight: "900",
  }}
>
  AGGIUDICATO
</h1>

      <div
        style={{
          width: "140px",
          height: "4px",
          background: "#d4af37",
          margin: "35px auto",
          borderRadius: "30px",
        }}
      />

          <h1
  style={{
      fontSize: "72px",
      marginTop: "15px",
      marginBottom: "45px",
      lineHeight: "1.05",
          textShadow: "0 5px 20px rgba(0,0,0,.45)",
        }}
      >
        {auction.lastWinnerName}
      </h1>

      <div
        style={{
          marginTop: "0px",
          color: "#cbd5e1",
          letterSpacing: "3px",
          fontSize: "24px",
        }}
      >
        AGGIUDICATO ALLA SQUADRA
      </div>

      <div
        style={{
          display: "inline-block",
          marginTop: "25px",
          padding: "12px 45px",
          borderRadius: "50px",
          background: "#111827",
          border: "3px solid #d4af37",
          fontSize: "46px",
          fontWeight: "700",
        }}
      >
        {auction.lastWinnerCoach}
      </div>

      <div
        style={{
          margin: "40px auto 0",
          width: "380px",
          background: "rgba(255,255,255,.08)",
          border: "2px solid rgba(255,255,255,.15)",
          borderRadius: "25px",
          padding: "25px",
          backdropFilter: "blur(8px)",
        }}
      >
        <div
          style={{
            color: "#cbd5e1",
            fontSize: "24px",
            letterSpacing: "3px",
          }}
        >
          PREZZO FINALE
        </div>

        <div
          style={{
            fontSize: "170px",
            color: "#facc15",
            fontWeight: "900",
            lineHeight: "1",
          }}
        >
          {auction.lastWinnerPrice}
        </div>

        <div
          style={{
            fontSize: "32px",
            fontWeight: "700",
            letterSpacing: "4px",
          }}
        >
          CREDITI
        </div>
      </div>
    </div>
  </div>
) : (
      <>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "20px",
          }}
        >
          {/* GIOCATORE */}

          <div
            style={{
              background:
                "rgba(255,255,255,0.08)",
              borderRadius: "20px",
              padding: "30px",
              minHeight: "500px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: "25px",
            }}
          >
            <h2
              style={{
                fontSize: "40px",
                opacity: 0.8,
              }}
            >
              GIOCATORE IN ASTA
            </h2>

            <h1
  style={{
    fontSize: "72px",
    textAlign: "center",
    lineHeight: "1.1",
    margin: 0,
    wordBreak: "break-word",
    maxWidth: "90%",
  }}
>
  {auction.currentPlayerName}
</h1>
          </div>

          {/* COLONNA DESTRA */}

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            {/* OFFERTA */}

            <div
              style={{
                background:
                  "rgba(255,255,255,0.08)",
                borderRadius: "20px",
                padding: "20px",
                textAlign: "center",
              }}
            >
              <h3>OFFERTA ATTUALE</h3>
<div
  style={{
    fontSize:
      auction.currentBid < 10
        ? "70px"
        : auction.currentBid < 100
        ? "90px"
        : "110px",
    fontWeight: "900",
    lineHeight: "1",
  }}
>
                {auction.currentBid}
              </div>

              <div
                style={{
                  color: "#d4af37",
                }}
              >
                CREDITI
              </div>
            </div>

            {/* IN TESTA */}

            <div
              style={{
                background:
                  "rgba(255,255,255,0.08)",
                borderRadius: "20px",
                padding: "20px",
                textAlign: "center",
              }}
            >
              <h3>IN VANTAGGIO</h3>

              <h1
                style={{
                  fontSize: "50px",
                }}
              >
                {auction.leadingCoachName ||
                  "NESSUNO"}
              </h1>
            </div>

            {/* TIMER */}

            <div
              style={{
                background:
                  "rgba(255,255,255,0.08)",
                borderRadius: "20px",
                padding: "20px",
                textAlign: "center",
              }}
            >
              {auction.leadingCoachName ? (
  <>
    <h3>TEMPO RIMANENTE</h3>

   <div
  style={{
    marginTop: "15px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "12px",
  }}
>
  <div
    style={{
      width: "100%",
      height: "24px",
      background: "#1e293b",
      borderRadius: "20px",
      overflow: "hidden",
      border: "2px solid rgba(255,255,255,0.15)",
    }}
  >
    <div
      style={{
        height: "100%",
        width:
          countdown === null
            ? "0%"
            : `${(countdown / 15) * 100}%`,
        background:
          countdown <= 3
            ? "#ef4444"
            : countdown <= 5
            ? "#f59e0b"
            : "#22c55e",
        transition: "width 0.4s linear",
      }}
    />
  </div>

  <div
    style={{
      fontSize: "72px",
      fontWeight: "900",
      color: timerColor,
      lineHeight: "1",
    }}
  >
    {countdown === null ? "--" : countdown}
  </div>
</div>
  </>
) : (
  <>
    <h3>STATO ASTA</h3>

    <div
      style={{
        fontSize: "26px",
        color: "#d4af37",
        fontWeight: "700",
      }}
    >
      IN ATTESA DELLA
      <br />
      PRIMA OFFERTA
    </div>
  </>
)}
            </div>
          </div>
        </div>

        {/* ULTIMO ACQUISTO */}

        <div
          style={{
            marginTop: "20px",
            background:
              "rgba(255,255,255,0.08)",
            borderRadius: "20px",
            padding: "20px",
          }}
        >
          <h2>🔨 Ultimo Acquisto</h2>

          <h1>
            {auction.lastWinnerName ||
              "Nessuno"}
          </h1>

          <h2>
            {auction.lastWinnerCoach ||
              ""}
          </h2>

          <h2>
            {auction.lastWinnerPrice || 0}
            {" "}crediti
          </h2>
        </div>
      </>
    )}
  </div>
);
}