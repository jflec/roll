import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { DEFAULT_SAVE } from "./constants";

// Firestore doc ref
export const userSaveRef = (db, uid) =>
  doc(db, "users", uid, "saves", "default");

// Deep merge-ish loader with defaults
export async function loadSave(db, uid) {
  const ref = userSaveRef(db, uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) {
    await setDoc(ref, { ...DEFAULT_SAVE, updatedAt: serverTimestamp() });
    return structuredClone(DEFAULT_SAVE);
  }
  const d = snap.data();

  // Merge with defaults to survive schema changes
  const merged = structuredClone(DEFAULT_SAVE);
  Object.assign(merged, d);
  merged.stats = { ...DEFAULT_SAVE.stats, ...(d.stats || {}) };
  return merged;
}

// Save (merge)
export async function writeSave(db, uid, payload) {
  const ref = userSaveRef(db, uid);
  await setDoc(
    ref,
    { ...payload, updatedAt: serverTimestamp() },
    { merge: true }
  );
}
