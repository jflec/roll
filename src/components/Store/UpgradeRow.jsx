import React from "react";

export default function UpgradeRow({
  title,
  subtitle,
  ownedText,
  cost,
  canAfford,
  disabled,
  onBuy,
  buyLabel = "Buy",
  maxed = false,
}) {
  const enabled = !disabled && canAfford && !maxed;
  return (
    <div className="upgrade-row">
      <div>
        <div>
          <strong>{title}</strong> — {subtitle}
        </div>
        <div className="upgrade-note">{ownedText}</div>
      </div>
      <div className="upgrade-actions">
        <span className="upgrade-cost">Cost: ${cost}</span>
        <button
          className={`upgrade-button ${enabled ? "enabled" : "disabled"}`}
          disabled={!enabled}
          onClick={onBuy}
          title={maxed ? "Maxed out" : buyLabel}
        >
          {maxed ? "Maxed" : buyLabel}
        </button>
      </div>
    </div>
  );
}
