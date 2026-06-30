import * as XLSX from "xlsx";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "./services/firebase";

export default function ExcelImport() {
  const handleFile = async (event) => {
    const file = event.target.files[0];

    if (!file) return;

    const data = await file.arrayBuffer();

    const workbook = XLSX.read(data);

    const sheet = workbook.Sheets[workbook.SheetNames[0]];

    const rows = XLSX.utils.sheet_to_json(sheet);

    const existingPlayers = await getDocs(collection(db, "players"));

    const existing = [];

    existingPlayers.forEach((doc) => {
      const p = doc.data();

      existing.push(
        `${p.nome?.trim()?.toLowerCase()}-${p.cognome?.trim()?.toLowerCase()}`
      );
    });

    let added = 0;

    for (const row of rows) {
      const nome = String(row.Nome || "").trim();
      const cognome = String(row.Cognome || "").trim();

      if (!nome || !cognome) continue;

      const key = `${nome.toLowerCase()}-${cognome.toLowerCase()}`;

      if (existing.includes(key)) continue;

      await addDoc(collection(db, "players"), {
        nome,
        cognome,
        sold: false,
        teamId: null,
        price: 0,
      });

      added++;
    }

    alert(`${added} giocatori aggiunti`);
  };

  return (
    <input
      type="file"
      accept=".xlsx,.xls"
      onChange={handleFile}
    />
  );
}
