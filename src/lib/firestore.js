import { db } from "./firebase";

import {
  collection,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  limit,
  getDocs,
  doc,
  updateDoc,
} from "firebase/firestore";
export async function saveGoal(goalData) {
  console.log("===== SAVE START =====");

  try {
    const docRef = await addDoc(collection(db, "goals"), {
      ...goalData,
      createdAt: serverTimestamp(),
    });

    console.log("===== DOCUMENT CREATED =====");
    console.log(docRef.id);

    return docRef.id;

  } catch (error) {
    console.error("===== FIRESTORE ERROR =====");
    console.error(error);
    console.error(error.code);
    console.error(error.message);
    throw error;
  }
}
export async function getLatestGoal() {
  const q = query(
    collection(db, "goals"),
    orderBy("createdAt", "desc"),
    limit(1)
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) return null;

  return {
    id: snapshot.docs[0].id,
    ...snapshot.docs[0].data(),
  };
}

export async function updateGoal(id, data) {
  try {
    const goalRef = doc(db, "goals", id);

    await updateDoc(goalRef, data);

  } catch (error) {
    console.error(error);
  }
}
