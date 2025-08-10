import { useEffect, useState } from "react";
import { loadSave, writeSave } from "../persistence";
import { DEFAULT_ROLL_DURATION_MS, SAVE_DEBOUNCE_MS } from "../constants";
import { useDebounce } from "../../state/useDebounce";

/**
 * Handles Firestore load/save. You pass getters/setters for slices of state.
 */
export function useCloudSave(db, user, selectors, setters) {
  const [saveLoaded, setSaveLoaded] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);

  // Load on user change
  useEffect(() => {
    let cancelled = false;
    async function go() {
      if (!user) {
        setSaveLoaded(true);
        return;
      }
      setSaveLoading(true);
      try {
        const d = await loadSave(db, user.uid);
        if (cancelled) return;
        // Setters for each slice
        setters.setMoney(d.money);
        setters.setLastRoll(d.lastRoll);
        setters.setLastEarnings(d.lastEarnings);
        setters.setLastCrit(d.lastCrit);
        setters.setRebirths(d.rebirths);
        setters.setOwnedMaxRoll(d.ownedMaxRoll);
        setters.setOwnedSpeed(d.ownedSpeed);
        setters.setOwnedCrit(d.ownedCrit);
        setters.setOwnedAutoRoll(d.ownedAutoRoll ?? 0);
        setters.setRollDurationMs(d.rollDurationMs ?? DEFAULT_ROLL_DURATION_MS);
        setters.setStats(d.stats); // whole object
        setSaveLoaded(true);
      } finally {
        if (!cancelled) setSaveLoading(false);
      }
    }
    setSaveLoaded(false);
    go();
    return () => {
      cancelled = true;
    };
  }, [user, db, setters]); // ✅ include db and setters

  // Debounced save
  useDebounce(
    async () => {
      if (!user || !saveLoaded) return;
      await writeSave(db, user.uid, selectors());
    },
    SAVE_DEBOUNCE_MS,
    [user?.uid, saveLoaded, selectors]
  );

  return { saveLoaded, saveLoading };
}
