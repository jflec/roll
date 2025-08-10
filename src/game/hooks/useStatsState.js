import { useState } from "react";
import {
  ROLL_VALUE_THRESHOLDS,
  REBIRTH_THRESHOLDS,
  MONEY_THRESHOLDS,
  CRIT_COUNT_THRESHOLDS,
} from "../constants";
import { pushMilestoneOnce, round2 } from "../math";

export function defaultStats() {
  return {
    totalRolls: 0,
    totalMoneyEarned: 0,
    totalRollValue: 0,
    biggestRollEver: 0,
    biggestCritRoll: 0,
    criticalRollsHit: 0,
    timesHitTargetExactly: 0,
    fastestRollDurationMsAchieved: null,
    currentIncreasingStreak: 0,
    longestIncreasingStreak: 0,
    currentNoCritStreak: 0,
    longestNoCritStreak: 0,
    highestPayoutMultiplier: 1,
    highestSinglePayout: 0,
    achievedRollValueMilestones: [],
    achievedRebirthMilestones: [],
    achievedMoneyMilestones: [],
    achievedCritCountMilestones: [],
    rollsOfOne: 0,
    rollsOfMaxRoll: 0,
    currentRepeatStreak: 0,
    maxRepeatStreak: 0,
    longestTimeBetweenRollsMs: 0,
    mostRollsInSingleMinute: 0,
    moneySpentOnUpgrades: 0,
    _lastRollTimestamp: null,
    _minuteWindowStart: null,
    _minuteWindowCount: 0,
    _lastRollValue: null,
  };
}

export function useStatsState() {
  const [stats, setStats] = useState(defaultStats());

  const spend = (cost) =>
    setStats((s) => ({
      ...s,
      moneySpentOnUpgrades: round2((s.moneySpentOnUpgrades || 0) + cost),
    }));

  const onRebirth = (nextRebirthCount) =>
    setStats((s) => {
      const achievedRebirthMilestones = [...s.achievedRebirthMilestones];
      for (const th of REBIRTH_THRESHOLDS) {
        if (nextRebirthCount >= th)
          pushMilestoneOnce(achievedRebirthMilestones, th);
      }
      return { ...s, achievedRebirthMilestones };
    });

  const onRollFinalize = ({
    finalRoll,
    earnings,
    didCrit,
    multiplier,
    maxRoll,
    rollDurationMs,
  }) =>
    setStats((st) => {
      const now = Date.now();
      const lastTs = st._lastRollTimestamp;
      const gap = lastTs ? now - lastTs : 0;
      const longestGap = Math.max(st.longestTimeBetweenRollsMs || 0, gap);

      let winStart = st._minuteWindowStart ?? now;
      let winCount = st._minuteWindowCount ?? 0;
      if (now - winStart >= 60_000) {
        winStart = now;
        winCount = 0;
      }
      winCount += 1;
      const mostInMinute = Math.max(st.mostRollsInSingleMinute || 0, winCount);

      const increasing =
        st._lastRollValue != null && finalRoll > st._lastRollValue
          ? st.currentIncreasingStreak + 1
          : 1;
      const longestIncreasing = Math.max(
        st.longestIncreasingStreak,
        increasing
      );

      const noCritStreak = didCrit ? 0 : st.currentNoCritStreak + 1;
      const longestNoCrit = Math.max(st.longestNoCritStreak, noCritStreak);

      const repeatStreak =
        st._lastRollValue != null && finalRoll === st._lastRollValue
          ? st.currentRepeatStreak + 1
          : 1;
      const maxRepeatStreak = Math.max(st.maxRepeatStreak, repeatStreak);

      const totalRolls = st.totalRolls + 1;
      const totalRollValue = st.totalRollValue + finalRoll;
      const totalMoneyEarned = round2(st.totalMoneyEarned + earnings);
      const biggestRollEver = Math.max(st.biggestRollEver, finalRoll);
      const biggestCritRoll = didCrit
        ? Math.max(st.biggestCritRoll, finalRoll)
        : st.biggestCritRoll;
      const criticalRollsHit = didCrit
        ? st.criticalRollsHit + 1
        : st.criticalRollsHit;
      const timesHitTargetExactly = st.timesHitTargetExactly; // set outside if needed

      const rollsOfOne = finalRoll === 1 ? st.rollsOfOne + 1 : st.rollsOfOne;
      const rollsOfMaxRoll =
        finalRoll === maxRoll ? st.rollsOfMaxRoll + 1 : st.rollsOfMaxRoll;

      const highestPayoutMultiplier = Math.max(
        st.highestPayoutMultiplier || 1,
        multiplier
      );
      const highestSinglePayout = Math.max(
        st.highestSinglePayout || 0,
        earnings
      );

      const achievedRollValueMilestones = [...st.achievedRollValueMilestones];
      for (const th of ROLL_VALUE_THRESHOLDS)
        if (finalRoll >= th) pushMilestoneOnce(achievedRollValueMilestones, th);

      const achievedMoneyMilestones = [...st.achievedMoneyMilestones];
      for (const th of MONEY_THRESHOLDS)
        if (totalMoneyEarned >= th)
          pushMilestoneOnce(achievedMoneyMilestones, th);

      const achievedCritCountMilestones = [...st.achievedCritCountMilestones];
      for (const th of CRIT_COUNT_THRESHOLDS)
        if (criticalRollsHit >= th)
          pushMilestoneOnce(achievedCritCountMilestones, th);

      return {
        ...st,
        totalRolls,
        totalMoneyEarned,
        totalRollValue,
        biggestRollEver,
        biggestCritRoll,
        criticalRollsHit,
        timesHitTargetExactly,
        fastestRollDurationMsAchieved:
          st.fastestRollDurationMsAchieved == null
            ? rollDurationMs
            : Math.min(st.fastestRollDurationMsAchieved, rollDurationMs),
        currentIncreasingStreak: increasing,
        longestIncreasingStreak: longestIncreasing,
        currentNoCritStreak: noCritStreak,
        longestNoCritStreak: longestNoCrit,
        highestPayoutMultiplier,
        highestSinglePayout,
        achievedRollValueMilestones,
        achievedMoneyMilestones,
        achievedCritCountMilestones,
        rollsOfOne,
        rollsOfMaxRoll,
        currentRepeatStreak: repeatStreak,
        maxRepeatStreak,
        longestTimeBetweenRollsMs: longestGap,
        mostRollsInSingleMinute: mostInMinute,
        _lastRollTimestamp: now,
        _minuteWindowStart: winStart,
        _minuteWindowCount: winCount,
        _lastRollValue: finalRoll,
      };
    });

  return { stats, setStats, spend, onRebirth, onRollFinalize };
}
