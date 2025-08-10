import { useCallback, useEffect, useRef, useState } from "react";
import { runRollAnimation } from "../rollAnimation";
import {
  BASE_MONEY,
  MONEY_SCALE_FACTOR,
  MIN_ROLL_DURATION_MS,
} from "../constants";
import { round2 } from "../math";

/**
 * Manages rolling, keyboard, and autoroll.
 */
export function useRollController({
  maxRoll,
  critChance,
  rollDurationMs,
  setRollDurationMs,
  ownedAutoRoll,
  onFinalize, // ({finalRoll, earnings, didCrit, multiplier}) => void
}) {
  const [isRolling, setIsRolling] = useState(false);
  const [previewRoll, setPreviewRoll] = useState(null);
  const spaceHeld = useRef(false);

  const rollOnce = useCallback(() => {
    if (isRolling) return;
    setIsRolling(true);

    const cancel = runRollAnimation({
      durationMs: rollDurationMs,
      maxRoll,
      onTick: (r) => setPreviewRoll(r),
      onFinish: (finalRoll) => {
        let base = BASE_MONEY + finalRoll / MONEY_SCALE_FACTOR;
        const didCrit = Math.random() < critChance;
        const multiplier = didCrit ? 2 : 1;
        const earnings = round2(base * multiplier);
        onFinalize({ finalRoll, earnings, didCrit, multiplier });
        setIsRolling(false);
      },
    });

    return cancel;
  }, [isRolling, rollDurationMs, maxRoll, critChance, onFinalize]);

  // Keyboard
  useEffect(() => {
    const down = (e) => {
      if (e.code === "Space" && !spaceHeld.current && !isRolling) {
        e.preventDefault();
        spaceHeld.current = true;
        rollOnce();
      }
    };
    const up = (e) => {
      if (e.code === "Space") spaceHeld.current = false;
    };

    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [isRolling, rollOnce]);

  // Autoroll
  const rollRef = useRef(rollOnce);
  useEffect(() => {
    rollRef.current = rollOnce;
  }, [rollOnce]);

  useEffect(() => {
    if (!ownedAutoRoll) return;
    const intervalMs = Math.max(300, rollDurationMs + 150);
    const id = setInterval(() => {
      if (!isRolling) rollRef.current();
    }, intervalMs);
    return () => clearInterval(id);
  }, [ownedAutoRoll, rollDurationMs, isRolling]);

  return {
    isRolling,
    previewRoll,
    rollOnce,
    setRollDurationMs: (ms) =>
      setRollDurationMs(Math.max(MIN_ROLL_DURATION_MS, Math.floor(ms))),
  };
}
