import React from "react";
import UpgradeRow from "./UpgradeRow";

export default function Store({
  money,
  disabled,

  // Max Roll++
  ownedMaxRoll,
  nextMaxRollIncrement,
  costMaxRoll,
  onBuyMaxRoll,

  // Speed
  ownedSpeed,
  rollDurationMs,
  costSpeed,
  onBuySpeed,

  // Crit
  ownedCrit,
  critChance,
  costCrit,
  onBuyCrit,
}) {
  const canAfford = (cost) => money >= cost;

  return (
    <div className="upgrade-panel">
      <div className="upgrade-title">Store</div>

      <UpgradeRow
        title="Max Roll++"
        subtitle={`Increase max roll by +${nextMaxRollIncrement}`}
        ownedText={`Owned: ${ownedMaxRoll}`}
        cost={costMaxRoll}
        canAfford={canAfford(costMaxRoll)}
        disabled={disabled}
        onBuy={onBuyMaxRoll}
      />

      <UpgradeRow
        title="Faster Rolling"
        subtitle="Reduce roll time by 10%"
        ownedText={`Owned: ${ownedSpeed} (current: ${(
          rollDurationMs / 1000
        ).toFixed(2)}s)`}
        cost={costSpeed}
        canAfford={canAfford(costSpeed)}
        disabled={disabled}
        onBuy={onBuySpeed}
      />

      <UpgradeRow
        title="Critical Chance"
        subtitle="+1% chance for 2× payout (caps at 100%)"
        ownedText={`Owned: ${ownedCrit} (chance: ${(critChance * 100).toFixed(
          0
        )}%)`}
        cost={costCrit}
        canAfford={canAfford(costCrit)}
        disabled={disabled}
        onBuy={onBuyCrit}
        maxed={ownedCrit >= 100}
      />
    </div>
  );
}
