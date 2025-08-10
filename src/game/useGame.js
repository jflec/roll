import { useMemo, useState } from "react";
import { db } from "../lib/firebase";
import { TARGET_NUMBER, DEFAULT_ROLL_DURATION_MS } from "./constants";
import { format2 as fmt2, calcDigits, padRoll } from "./math";
import { useUpgradeState } from "./hooks/useUpgradeState";
import { useStatsState } from "./hooks/useStatsState";
import { useCloudSave } from "./hooks/useCloudSave";
import { useRollController } from "./hooks/useRollController";
import { round2 } from "./math";

export function useGame(user) {
  // Core slices
  const [money, setMoney] = useState(0);
  const [lastRoll, setLastRoll] = useState(null);
  const [lastEarnings, setLastEarnings] = useState(0);
  const [lastCrit, setLastCrit] = useState(false);
  const [rebirths, setRebirths] = useState(0);
  const [rollDurationMs, setRollDurationMs] = useState(
    DEFAULT_ROLL_DURATION_MS
  );

  const upgrades = useUpgradeState();
  const { stats, setStats, spend, onRebirth, onRollFinalize } = useStatsState();

  const digits = useMemo(
    () => calcDigits(upgrades.maxRoll),
    [upgrades.maxRoll]
  );
  const formatRollStr = (n) => padRoll(n, digits);
  const format2 = fmt2;

  // Roll controller
  const { isRolling, previewRoll, rollOnce } = useRollController({
    maxRoll: upgrades.maxRoll,
    critChance: upgrades.critChance,
    rollDurationMs,
    setRollDurationMs,
    ownedAutoRoll: upgrades.ownedAutoRoll,
    onFinalize: ({ finalRoll, earnings, didCrit, multiplier }) => {
      setLastRoll(finalRoll);
      setLastEarnings(earnings);
      setLastCrit(didCrit);
      setMoney((m) => round2(m + earnings));

      onRollFinalize({
        finalRoll,
        earnings,
        didCrit,
        multiplier,
        maxRoll: upgrades.maxRoll,
        rollDurationMs,
      });
    },
  });

  // Rebirth
  const canRebirth = lastRoll === TARGET_NUMBER;
  const canHitTarget = upgrades.maxRoll >= TARGET_NUMBER;
  const rebirth = () => {
    if (!canRebirth || isRolling) return;
    setRebirths((r) => r + 1);
    setMoney(0);
    setLastRoll(null);
    setLastEarnings(0);
    setLastCrit(false);
    onRebirth(rebirths + 1);
  };

  // Store spending helper
  const spendForUpgrade = (cost, apply) => {
    setMoney((prev) => {
      if (cost != null && prev >= cost) {
        apply();
        spend(cost);
        return round2(prev - cost);
      }
      return prev;
    });
  };

  // Purchases
  const tryBuyMaxRollTiered = () =>
    !isRolling &&
    spendForUpgrade(upgrades.costMaxRoll, () =>
      upgrades.setOwnedMaxRoll((n) => n + 1)
    );

  const tryBuySpeedTiered = () =>
    !isRolling &&
    spendForUpgrade(upgrades.costSpeed, () => {
      setRollDurationMs((ms) => Math.max(150, Math.floor(ms * 0.9)));
      upgrades.setOwnedSpeed((n) => n + 1);
    });

  const tryBuyCritTiered = () =>
    !isRolling &&
    spendForUpgrade(upgrades.costCrit, () =>
      upgrades.setOwnedCrit((n) => Math.min(100, n + 1))
    );

  const tryBuyAutoRoll = () =>
    !isRolling &&
    !upgrades.ownedAutoRoll &&
    spendForUpgrade(1000, () => upgrades.setOwnedAutoRoll(1));

  // Cloud save/load
  const selectors = () => ({
    money,
    lastRoll,
    lastEarnings,
    lastCrit,
    rebirths,
    ownedMaxRoll: upgrades.ownedMaxRoll,
    ownedSpeed: upgrades.ownedSpeed,
    ownedCrit: upgrades.ownedCrit,
    ownedAutoRoll: upgrades.ownedAutoRoll,
    rollDurationMs,
    stats,
  });

  const setters = {
    setMoney,
    setLastRoll,
    setLastEarnings,
    setLastCrit,
    setRebirths,
    setOwnedMaxRoll: upgrades.setOwnedMaxRoll,
    setOwnedSpeed: upgrades.setOwnedSpeed,
    setOwnedCrit: upgrades.setOwnedCrit,
    setOwnedAutoRoll: upgrades.setOwnedAutoRoll,
    setRollDurationMs,
    setStats,
  };

  const { saveLoaded, saveLoading } = useCloudSave(
    db,
    user,
    selectors,
    setters
  );

  return {
    // core
    money,
    maxRoll: upgrades.maxRoll,
    lastRoll,
    lastEarnings,
    lastCrit,
    rebirths,
    targetNumber: TARGET_NUMBER,
    canRebirth,
    canHitTarget,

    // rolling
    isRolling,
    previewRoll,
    rollDurationMs,

    // store state & costs
    ownedMaxRoll: upgrades.ownedMaxRoll,
    ownedSpeed: upgrades.ownedSpeed,
    ownedCrit: upgrades.ownedCrit,
    ownedAutoRoll: upgrades.ownedAutoRoll,
    nextMaxRollIncrement: upgrades.nextMaxRollIncrement,
    critChance: upgrades.critChance,
    costMaxRoll: upgrades.costMaxRoll,
    costSpeed: upgrades.costSpeed,
    costCrit: upgrades.costCrit,
    costAutoRoll: upgrades.costAutoRoll,

    // cloud
    saveLoaded,
    saveLoading,

    // actions
    rollOnce,
    rebirth,
    tryBuyMaxRollTiered,
    tryBuySpeedTiered,
    tryBuyCritTiered,
    tryBuyAutoRoll,

    // utils
    format2,
    formatRollStr,

    // expose stats (optional UI)
    stats,
  };
}
