import { useState, useMemo } from "react";
import {
  nextMaxRollIncrement as nextInc,
  critChanceFromOwned,
  costMaxRoll as costMaxFn,
  costSpeed as costSpeedFn,
  costCrit as costCritFn,
  calcMaxRoll,
} from "../math";

export function useUpgradeState() {
  const [ownedMaxRoll, setOwnedMaxRoll] = useState(0);
  const [ownedSpeed, setOwnedSpeed] = useState(0);
  const [ownedCrit, setOwnedCrit] = useState(0);
  const [ownedAutoRoll, setOwnedAutoRoll] = useState(0); // 0 or 1

  const maxRoll = useMemo(() => calcMaxRoll(ownedMaxRoll), [ownedMaxRoll]);
  const nextMaxRollIncrement = useMemo(
    () => nextInc(ownedMaxRoll),
    [ownedMaxRoll]
  );
  const critChance = useMemo(() => critChanceFromOwned(ownedCrit), [ownedCrit]);
  const costMaxRoll = useMemo(() => costMaxFn(ownedMaxRoll), [ownedMaxRoll]);
  const costSpeed = useMemo(() => costSpeedFn(ownedSpeed), [ownedSpeed]);
  const costCrit = useMemo(() => costCritFn(ownedCrit), [ownedCrit]);
  const costAutoRoll = ownedAutoRoll ? null : 1000;

  return {
    // state
    ownedMaxRoll,
    setOwnedMaxRoll,
    ownedSpeed,
    setOwnedSpeed,
    ownedCrit,
    setOwnedCrit,
    ownedAutoRoll,
    setOwnedAutoRoll,

    // derived
    maxRoll,
    nextMaxRollIncrement,
    critChance,
    costMaxRoll,
    costSpeed,
    costCrit,
    costAutoRoll,
  };
}
