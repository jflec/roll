// Core config
export const TARGET_NUMBER = 1_000_000;
export const BASE_MONEY = 1;
export const MONEY_SCALE_FACTOR = 100;

// Max roll starts at 10 (no upgrades)
export const BASE_MAX_ROLL = 10;

// Rolling/animation
export const DEFAULT_ROLL_DURATION_MS = 3000;
export const MIN_ROLL_DURATION_MS = 150;
export const TICK_TARGETS_PER_ROLL = 55; // ~55 ticks per animation

// Cloud save
export const SAVE_DEBOUNCE_MS = 500;

// Milestone thresholds
export const ROLL_VALUE_THRESHOLDS = [100, 500, 1_000, 5_000, 10_000];
export const REBIRTH_THRESHOLDS = [1, 5, 10, 25, 50, 100];
export const MONEY_THRESHOLDS = [1_000, 10_000, 100_000, 1_000_000];
export const CRIT_COUNT_THRESHOLDS = [10, 50, 100, 250, 500];

// Default save payload (everything persisted)
export const DEFAULT_SAVE = {
  money: 0,
  lastRoll: null,
  lastEarnings: 0,
  lastCrit: false,
  rebirths: 0,

  // Upgrades
  ownedMaxRoll: 0,
  ownedSpeed: 0,
  ownedCrit: 0,
  rollDurationMs: DEFAULT_ROLL_DURATION_MS,

  // Stats (new)
  stats: {
    totalRolls: 0,
    totalMoneyEarned: 0,
    totalRollValue: 0, // for average
    biggestRollEver: 0,
    biggestCritRoll: 0,
    criticalRollsHit: 0,
    timesHitTargetExactly: 0,

    // speed & luck
    fastestRollDurationMsAchieved: null,
    currentIncreasingStreak: 0,
    longestIncreasingStreak: 0,
    currentNoCritStreak: 0,
    longestNoCritStreak: 0,
    highestPayoutMultiplier: 1, // e.g., 2x when crit
    highestSinglePayout: 0,

    // milestones
    achievedRollValueMilestones: [],
    achievedRebirthMilestones: [],
    achievedMoneyMilestones: [],
    achievedCritCountMilestones: [],

    // fun/silly
    rollsOfOne: 0,
    rollsOfMaxRoll: 0,
    currentRepeatStreak: 0,
    maxRepeatStreak: 0,
    longestTimeBetweenRollsMs: 0,
    mostRollsInSingleMinute: 0,
    moneySpentOnUpgrades: 0,

    // internal tracking helpers
    _lastRollTimestamp: null,
    _minuteWindowStart: null,
    _minuteWindowCount: 0,
    _lastRollValue: null,
  },
};
