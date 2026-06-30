import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./services/firebase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errore, setErrore] = useState("");

  const login = async (e) => {
    e.preventDefault();

    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setErrore("Email o password non validi");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0b5d2a",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <form
        onSubmit={login}
        style={{
          background: "white",
          padding: 30,
          borderRadius: 10,
          width: 350,
        }}
      >
        <h2>FantAmatoriale</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", marginBottom: 10 }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", marginBottom: 10 }}
        />

        <button type="submit">
          Accedi
        </button>

        <p style={{ color: "red" }}>{errore}</p>
      </form>
    </div>
  );
}