import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { collection, onSnapshot } from "firebase/firestore";

import { auth, db } from "./services/firebase";
import Login from "./Login";
import Dashboard from "./Dashboard";

export default function App() {
  const [utente, setUtente] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribeUserData = null;

    const unsubscribeAuth = onAuthStateChanged(
      auth,
      (user) => {
        if (!user) {
          setUtente(null);
          setUserData(null);
          setLoading(false);

          if (unsubscribeUserData) {
            unsubscribeUserData();
          }

          return;
        }

        setUtente(user);

        unsubscribeUserData = onSnapshot(
          collection(db, "users"),
          (snapshot) => {
            let trovato = null;

            snapshot.forEach((docSnap) => {
              const data = docSnap.data();

              if (data.email === user.email) {
                trovato = data;
              }
            });

            setUserData(trovato);
            setLoading(false);
          }
        );
      }
    );

    return () => {
      unsubscribeAuth();

      if (unsubscribeUserData) {
        unsubscribeUserData();
      }
    };
  }, []);

  if (loading) {
    return <h2>Caricamento...</h2>;
  }

  if (!utente) {
    return <Login />;
  }

  if (!userData) {
    return (
      <h2>Utente non trovato in Firestore</h2>
    );
  }

  return (
    <div>
      <div
        style={{
          padding: 10,
          borderBottom: "1px solid #ddd",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span>
          Connesso come:{" "}
          <strong>{utente.email}</strong>
        </span>

        <button
          onClick={() => signOut(auth)}
          style={{
            padding: "8px 12px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>

      <Dashboard userData={userData} />
    </div>
  );
}