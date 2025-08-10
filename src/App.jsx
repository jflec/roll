import React from "react";
import { useGame } from "./game/useGame";
import { useAuth } from "./state/authContext";
import AuthBar from "./components/AuthBar";
import SaveStatus from "./components/SaveStatus";
import StatsPanel from "./components/StatsPanel";
import RollReadout from "./components/RollReadout";
import Store from "./components/Store/Store";
import "./styles/App.css";

export default function App() {
  const { user, authLoading, login, logout, isAnonymous } = useAuth();

  const {
    // core
    money,
    maxRoll,
    lastRoll,
    lastEarnings,
    lastCrit,
    rebirths,
    targetNumber,
    canRebirth,

    // rolling
    isRolling,
    previewRoll,
    rollDurationMs,

    // store state & costs
    ownedMaxRoll,
    ownedSpeed,
    ownedCrit,
    nextMaxRollIncrement,
    critChance,
    costMaxRoll,
    costSpeed,
    costCrit,

    // cloud
    saveLoaded,
    saveLoading,

    // actions
    rollOnce,
    rebirth,
    tryBuyMaxRollTiered,
    tryBuySpeedTiered,
    tryBuyCritTiered,

    // utils
    format2,
    formatRollStr,
  } = useGame(user);

  const baseDisabled = authLoading || saveLoading || !saveLoaded;
  const disabled = baseDisabled || isRolling;

  const shownRollStr = isRolling
    ? formatRollStr(previewRoll ?? 0)
    : formatRollStr(lastRoll);

  return (
    <div className="app-container">
      <AuthBar
        authLoading={authLoading}
        user={user}
        isAnonymous={isAnonymous}
        onLogin={login}
        onLogout={logout}
      />

      {!authLoading && user && (
        <SaveStatus saveLoading={saveLoading} saveLoaded={saveLoaded} />
      )}

      <StatsPanel
        money={money}
        maxRoll={maxRoll}
        rebirths={rebirths}
        targetNumber={targetNumber}
        format2={format2}
      />

      <RollReadout
        isRolling={isRolling}
        shownRollStr={shownRollStr}
        lastRoll={lastRoll}
        lastEarnings={lastEarnings}
        lastCrit={lastCrit}
        rollDurationMs={rollDurationMs}
        format2={format2}
      />

      <button className="roll-button" onClick={rollOnce} disabled={disabled}>
        {isRolling ? "Rolling…" : "Roll (Click or Press Space)"}
      </button>

      <button
        className={`rebirth-button ${canRebirth ? "enabled" : "disabled"}`}
        onClick={rebirth}
        disabled={!canRebirth || disabled}
        title={
          canRebirth
            ? "Rebirth now!"
            : "Roll the exact target number to rebirth"
        }
      >
        Rebirth
      </button>

      <Store
        money={money}
        disabled={disabled}
        // Max Roll++
        ownedMaxRoll={ownedMaxRoll}
        nextMaxRollIncrement={nextMaxRollIncrement}
        costMaxRoll={costMaxRoll}
        onBuyMaxRoll={tryBuyMaxRollTiered}
        // Speed
        ownedSpeed={ownedSpeed}
        rollDurationMs={rollDurationMs}
        costSpeed={costSpeed}
        onBuySpeed={tryBuySpeedTiered}
        // Crit
        ownedCrit={ownedCrit}
        critChance={critChance}
        costCrit={costCrit}
        onBuyCrit={tryBuyCritTiered}
      />
    </div>
  );
}
