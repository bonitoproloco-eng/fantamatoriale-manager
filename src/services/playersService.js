import {
  collection,
  onSnapshot,
} from "firebase/firestore";

import { db } from "./firebase";

export function subscribePlayers(callback) {
  return onSnapshot(
    collection(db, "players"),
    (snapshot) => {
      const players = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      callback(players);
    }
  );
}