"use client";

import { db } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";

export default function Test() {
  async function test() {
    try {
      await setDoc(doc(db, "test", "abc"), {
        name: "Ravi",
        time: new Date(),
      });

      alert("Saved!");
    } catch (e) {
      console.error(e);
      alert("Error");
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-black">
      <button
        onClick={test}
        className="bg-white text-black px-6 py-3 rounded-lg"
      >
        Test Firestore
      </button>
    </main>
  );
}
