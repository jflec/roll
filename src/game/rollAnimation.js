import { TICK_TARGETS_PER_ROLL } from "./constants";

// Drives the animated preview + finalization
export function runRollAnimation({
  durationMs,
  maxRoll,
  onTick, // (previewNumber) => void
  onFinish, // (finalNumber) => void
}) {
  const start = performance.now();
  const tickIntervalMs = Math.max(
    35,
    Math.floor(durationMs / TICK_TARGETS_PER_ROLL)
  );
  let rafId = null;
  let intervalId = null;
  let cancelled = false;

  const startTicker = () => {
    intervalId = setInterval(() => {
      const r = Math.floor(Math.random() * maxRoll) + 1;
      onTick(r);
    }, tickIntervalMs);
  };

  const loop = (t) => {
    if (cancelled) return;
    const elapsed = t - start;
    if (elapsed >= durationMs) {
      if (intervalId) clearInterval(intervalId);
      const finalRoll = Math.floor(Math.random() * maxRoll) + 1;
      onFinish(finalRoll);
      return;
    }
    rafId = requestAnimationFrame(loop);
  };

  onTick(0); // start at 000…0
  startTicker();
  rafId = requestAnimationFrame(loop);

  // cleanup function
  return () => {
    cancelled = true;
    if (intervalId) clearInterval(intervalId);
    if (rafId) cancelAnimationFrame(rafId);
  };
}
