import React from "react";

export default function StatsPanel({
  money,
  maxRoll,
  rebirths,
  targetNumber,
  format2,
}) {
  return (
    <div className="stats">
      <div>
        <span className="label">Money:</span> ${format2(money)}
      </div>
      <div>
        <span className="label">Max Roll:</span> {maxRoll}
      </div>
      <div>
        <span className="label">Rebirths:</span> {rebirths}
      </div>
      <div>
        <span className="label">Target:</span> {targetNumber.toLocaleString()}
      </div>
    </div>
  );
}
