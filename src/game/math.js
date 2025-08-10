import { BASE_MAX_ROLL } from "./constants";

// numeric helpers
export const round2 = (n) => Math.round(n * 100) / 100;
export const format2 = (n) => (Number.isFinite(n) ? n.toFixed(2) : "0.00");

// derived/presentation helpers
export const calcMaxRoll = (ownedMaxRoll) => {
  let total = BASE_MAX_ROLL;
  for (let i = 0; i < ownedMaxRoll; i++) total += 10 + i; // 10,11,12...
  return total;
};

export const calcDigits = (maxRoll) =>
  Math.max(2, String(Math.max(1, maxRoll)).length);

export const padRoll = (n, digits) =>
  n == null ? "—".padStart(digits, "—") : String(n).padStart(digits, "0");

// store math
export const nextMaxRollIncrement = (ownedMaxRoll) => 10 + ownedMaxRoll;
export const critChanceFromOwned = (ownedCrit) =>
  Math.min(ownedCrit, 100) / 100;

export const costMaxRoll = (ownedMaxRoll) => 100 * (ownedMaxRoll + 1);
export const costSpeed = (ownedSpeed) => 250 * (ownedSpeed + 1);
export const costCrit = (ownedCrit) => 300 * (ownedCrit + 1);

// stats helpers
export const averageRollValue = (totalRollValue, totalRolls) =>
  totalRolls > 0 ? totalRollValue / totalRolls : 0;

export function pushMilestoneOnce(list, value) {
  if (!list.includes(value)) list.push(value);
}
