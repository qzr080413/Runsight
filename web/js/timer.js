/**
 * 学习卡的 20 秒倒计时：到点自动跳过，避免一直卡在一张卡上。
 * 只有“要想一想”的卡才计时（第二轮、第三轮）；第一轮是阅读卡，不计时；
 * 已经翻面看答案的卡也不再催。计时逻辑与 DOM 无关，可注入时钟直接测。
 */

export const CARD_SECONDS = 20;
export const TIMEOUT_FEEDBACK = "fuzzy";

export function createCardTimer(options) {
  const opts = options || {};
  const seconds = Number(opts.seconds || CARD_SECONDS);
  const clock = opts.now || function () { return Date.now(); };
  let deadline = 0;
  let running = false;

  return {
    seconds: seconds,
    start: function () {
      deadline = clock() + seconds * 1000;
      running = true;
      return deadline;
    },
    stop: function () {
      running = false;
    },
    reset: function () {
      running = false;
      deadline = 0;
    },
    isRunning: function () {
      return running;
    },
    remainingMs: function () {
      if (!running) return 0;
      return Math.max(0, deadline - clock());
    },
    remainingSeconds: function () {
      if (!running) return seconds;
      return Math.max(0, Math.ceil((deadline - clock()) / 1000));
    },
    expired: function () {
      return running && deadline - clock() <= 0;
    },
    /** 剩余比例，用于画进度条 */
    percent: function () {
      if (!running) return 100;
      return Math.round((Math.max(0, deadline - clock()) / (seconds * 1000)) * 100);
    }
  };
}

/** 这一张要不要计时：第一轮不计时，已翻面不计时 */
export function shouldTimeCard(stage, flipped) {
  return Number(stage) >= 2 && !flipped;
}