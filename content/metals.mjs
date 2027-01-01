// Saved APMEX spot prices used when the live APMEX price feed is unavailable.
// Source: https://www.apmex.com/gold-and-silver-price-charts (checked January 1, 2027).
const metals = [
  { metal: "Gold", symbol: "XAU", price: 3591.6, bid: 3536.3, change: 52.9, changePct: 1.49, updated: "2026-12-31T16:59:30.037" },
  { metal: "Silver", symbol: "XAG", price: 43.02, bid: 39.72, change: 1.79, changePct: 4.19, updated: "2026-12-31T16:59:30.04" }
];

export default metals;
