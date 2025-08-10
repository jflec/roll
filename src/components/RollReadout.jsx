import React from "react";

export default function RollReadout({
  isRolling,
  shownRollStr,
  lastRoll,
  lastEarnings,
  lastCrit,
  rollDurationMs,
  format2,
}) {
  return (
    <div className={`roll-readout ${isRolling ? "rolling" : ""}`}>
      <div className="roll-line">
        <span className="label">Roll:</span>
        <span className="roll-value">
          {shownRollStr} {!isRolling && lastCrit ? "⚡" : ""}
        </span>
      </div>
      <div className="earnings-line">
        <span className="label">Earnings:</span>{" "}
        {!isRolling && lastRoll == null
          ? "—"
          : isRolling
          ? "…"
          : `+$${format2(lastEarnings)}${lastCrit ? " (CRIT!)" : ""}`}
      </div>
      {isRolling && (
        <div className="roll-progress">
          <div
            className="roll-progress-bar"
            style={{ animationDuration: `${rollDurationMs}ms` }}
            aria-hidden
          />
        </div>
      )}
    </div>
  );
}
