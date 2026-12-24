---
title: "Field Notes (2): I Backtested My Own Stock-Picking List. It Lost to Random Picks."
description: "A full backtest of 251 historical top-pick signals: 20% win rate, 82% stop-loss hit rate, and the ranked top-3 list underperformed picking 3 names at random. Four root causes and three fixes now live."
layout: ../../../layouts/BlogPost.astro
series: "Field Notes on Costly Mistakes"
free: true
lang: en
altLang: 中文
altHref: /blog/p2-backtest-audit
pubDate: 2026-12-24
---

> Section 2 of *Field Notes on Costly Mistakes* (free). Part 1 covered mistakes of direction. This one is harder to admit: **the system didn't get the direction wrong. It simply had no alpha.**

**The short version**: I extracted all 251 signals from the "3 best buys" list in my daily monitoring emails, from 2026-07-16 to 2026-12-23, and ran a full backtest on forward-adjusted daily candles. Results:

- Executing the discipline as written (-7% stop / +30% target): **mean -2.53%, win rate 20%, profit factor 0.54**
- **-7% stop-loss hit rate: 82%** — 117 of those within 5 trading days
- Mean 20-day max drawdown: **-19.1%**; 85% of signals drew down more than -10%
- The decisive test: TOP3 list **-1.73%** < equal-weight all buy signals **-0.79%** < 3 random picks **-0.33%**

That last line is the one that hurts: **my carefully ranked list did worse than picking 3 names blind from the buy pool.**

## 0. What the system actually was

To be clear about what got audited. The script sends two emails a day (11:00 intraday, 14:45 pre-close) covering 86 names across 31 sectors:

- **Buy level** = anchor high × 0.85 (52-week high normally; for deep-drawdown names below 0.55× the 52-week high, switch to the 1-month high)
- **Staged entry** = ⅓ / ⅓ / ⅓, each with a linked stop
- **Sell level** = anchor high × 0.97 or entry × 1.30, whichever comes first
- **Hard condition** = inside the first-tranche zone **and** above MA20
- **TOP3 list** = top 3 from the buy list by "value" ranking, with entry, stop, R:R and position size

It ran for five months. Punctual, well-formatted, internally consistent, every number traceable to a formula. **The problem: nobody ever asked whether it made money.**

## 1. Making the backtest hard to argue with

I fixed the conventions up front, otherwise the conclusions could be waved away:

| Convention | Choice | Why |
|---|---|---|
| Fill price | **next day's open** | Signals fire at 11:00 or 14:45; you cannot fill at the close |
| Adjustment | forward-adjusted (qfq) | Unadjusted series distort badly on ETF share splits — measured up to 200% |
| Stop check | intraday low ≤ stop triggers | Conservative: if a bar touches both stop and target, assume **stop first** |
| Benchmark | CSI 300 for A-shares, Hang Seng for HK | Rules out "the market just fell" |
| Dedup | one row per code per day | The two daily emails overlap |
| Parameter source | only information **known on signal day** | Prevents look-ahead bias |

**The benchmark comparison is the load-bearing step.** Without it, -11% "to date" could be explained away as a bad market. So I ran paired same-horizon comparisons.

## 2. Results: signals lose to the benchmark, and the longer you hold, the worse

| Horizon | Signal mean | Benchmark mean | Excess | Excess win rate |
|---|---|---|---|---|
| +5d | -1.39% | -0.48% | -0.91% | 42% |
| +10d | -0.84% | -1.22% | +0.38% | 44% |
| +20d | +0.21% | -2.16% | +2.37% | 43% |
| +40d | -2.49% | -3.84% | +1.35% | 41% |
| **+60d** | **-16.74%** | **-8.04%** | **-8.69%** | **30%** |

There is a small positive excess inside 20 days (+2.37%), but **the excess win rate never reaches 45%** — that excess comes from a handful of big winners, not from a repeatable edge. Push to 60 days and the excess falls to **-8.69%** with a 30% win rate.

In plain terms: **the names this list picks bounce a little in the short run and reliably underperform over the medium term.**

## 3. The decisive test: the list vs. random

"Lost to the benchmark" isn't damning enough, because the benchmark is an index and the pool is individual stocks with different volatility. So I ran a stricter control.

On each historical day, I reproduced the buy condition from that day's candles (price ≤ buy level **and** above MA20) to get every buy candidate in the pool, then compared three selection methods:

| Selection | Samples | Mean | Win rate |
|---|---|---|---|
| TOP3 list (what the email recommended) | 327 | **-1.73%** | 21% |
| Equal-weight all buy signals | 4973 | -0.79% | 25% |
| 3 random picks | 327 | **-0.33%** | 27% |

Sample: 180 names, 4973 buy candidates, 109 trading days. Paired by day: TOP3 averaged -1.73% vs -0.99% for the full buy pool, and **TOP3 beat the pool on only 28% of days**.

**Conclusion: the ranking itself is a negative contribution.** That "credibility discount × practicality multiplier" formula wasn't selecting better names — it was pushing worse ones to the top.

## 4. Four root causes

### Root cause 1: R:R was capped everywhere, so the ranking had no resolution

Take-profit capped at +30%, stop fixed at -7%, so R:R = 0.30 ÷ 0.07 = **4.29**. Every row on the list showed `4.3*` — suspiciously tidy.

This isn't hindsight. **The script's own comment said so**:

> The second version also capped it → every deep-drawdown name takes min(anchor×0.97, +30%) = +30%, so R:R is constantly 3.21. The whole column shows one number and the ranking degenerates to random.

I knew the ranking had degenerated into noise and kept using it for two more months. **That was the most expensive lesson: a number looking precise does not mean it carries information.**

### Root cause 2: the -7% stop was mismatched to the volatility of what it was trading

How volatile is the signal pool? Grouped by annualised volatility:

| Annualised vol | Samples | +20d mean | Stop rate | 20d drawdown |
|---|---|---|---|---|
| <25% | 14 | -1.36% | 57% | -11.6% |
| 25–35% | 25 | -4.96% | 68% | -14.1% |
| 35–50% | 66 | -8.35% | 77% | -17.9% |
| 50–70% | 56 | -6.88% | 80% | -15.1% |
| **>70%** | **87** | **+11.57%** | **94%** | **-25.3%** |

87 names — a third of the pool — carry volatility above 70%. 93 names have an average intraday range above 6%. **Putting a -7% stop on a name that moves 6% intraday puts it inside ordinary noise.** That's the 94% hit rate.

I tried widening the stop. It got worse:

| Stop | Mean | Win rate | Profit factor |
|---|---|---|---|
| -3% | -1.29% | 12% | 0.51 |
| -7% (original) | -2.53% | 20% | 0.54 |
| -15% | -5.19% | 29% | 0.47 |
| -25% | -6.45% | 34% | 0.46 |

**Widening the stop just trades "frequent small losses" for "occasional large ones."** The problem isn't stop width — the selection has no alpha.

### Root cause 3: the same names topped the list for weeks, inflating the sample 5.1×

49 distinct names produced 248 signals. MINIMAX-W appeared 25 times, Xiaomi 20, YOFC-H 16, Horizon Robotics 12, Meituan 12.

The mechanism is simple: **once a name falls below its buy level, it satisfies the condition every day and tops the list every day.** A name down 60% sat on the list for 25 sessions — the same loss counted 25 times. Statistically that isn't 248 independent tests; it's 49.

This is also why "mean to date -11.5%" looks so bad: it's dominated by a few names that camped on the list.

### Root cause 4: 59% of signals were deep-drawdown names — "fallen the most" was read as "best value"

Grouped by position on signal day (price ÷ 52-week high):

| Position | Samples | +20d mean | +20d win rate | +60d mean | Stop rate |
|---|---|---|---|---|---|
| **<0.55 deep** | **147** | +2.26% | 44% | **-16.18%** | **95%** |
| 0.55–0.65 | 55 | -5.22% | 35% | -23.59% | 64% |
| 0.65–0.75 | 41 | -6.09% | 27% | -9.12% | 68% |
| 0.75–0.85 | 5 | +7.74% | 50% | — | 20% |

147 of 248 (59%) sat in the deep zone below 0.55. That group bounces short term (+2.26%) but **returns -16.18% over 60 days with a 95% stop rate** — the bounce exists, you just can't hold it.

The middle band 0.55–0.75 has a **+20d win rate of only 27–35%**, the worst in the sample: neither deep-bounce elasticity nor a healthy pullback, just mid-decline. **And it was being accepted as a normal buy signal.**

The ranking's "credibility discount" cut names with >100% upside to 0.3×, intended to prevent a "most-fallen leaderboard" — but it couldn't offset 59% of the pool being deep-drawdown.

## 5. An unexpected finding: the "above MA20" condition was backwards

The rule "inside the first-tranche zone **and** above MA20" was a hard requirement. Backtest:

| Condition | Samples | +20d mean | +20d win rate | Stop rate |
|---|---|---|---|---|
| Above MA20 | 111 | **-5.23%** | 32% | 72% |
| Below MA20 | 137 | **+3.30%** | 45% | 90% |

The above-MA20 group did *worse* over 20 days. I added the filter to exclude "downtrends that haven't stopped," but in this window it excluded **the names with the most oversold-bounce elasticity**.

**To be clear: this does not mean "don't use MA20."** The samples are 111 vs 137 and concentrated in a single downtrend in H2 2026 — the filter helps in trending markets and hurts in oversold-bounce markets. The real lesson: **I never validated the condition, then wrote it in as a hard rule.**

## 6. Three fixes now live

Fixes were necessary, but let me say it plainly up front: **these reduce damage, they don't create returns** — the buy pool itself lost money over the backtest window.

**① Volatility-adaptive stops** (replacing fixed -7%)

| Annualised vol | Stop width |
|---|---|
| <25% | -6% |
| 25–35% | -8% |
| 35–50% | -11% |
| 50–70% | -14% |
| >70% | -18% |

Uses only the 20-day realised volatility known on signal day — no look-ahead. In the backtest this cut the stop-hit rate from 78% to 56%, lifted the win rate from 20% to 38%, and improved profit factor from 0.54 to 0.74. **The mean is still -2.01%** — fewer stops, but the remaining losses are larger.

**② A 20-day cooldown on the list** (no more repeat offenders)

A name enters the list at most once per 20 calendar days, with state persisted in `_top_pick_cooldown.json`. This directly addresses the sample inflation.

**③ Excluding the [0.55, 0.75) dead zone**

That band had a +20d win rate of just 27–35% — neither deep-bounce elasticity nor a healthy pullback. Excluded from the list.

Additionally, the email table heading changed from "The 3 Best Buys" to "**3 Currently Actionable (risk checklist — not a recommendation)**, and carries the full backtest warning block. The R:R column no longer shows a uniform 4.3*; it's recomputed against the adaptive stop.

## 7. The honest status: no alpha, and what I'm waiting for

Stating it plainly:

1. **The 0.85 threshold is a position radar, not a return engine.** It answers "which names are far below their highs," not "will buying them make money." That framing went into part 1 as pitfall ⑤; now there's quantified evidence.
2. **The list changed character** — from "best buys" to "what's currently in the buy zone and where the stop goes." Still useful, but for a different purpose: position sizing and risk control, not stock selection.
3. **The buy pool as a whole lost money.** That's not a ranking problem, it's a buy-definition problem. Either change the signal source, or accept this thing is a risk tool.

What I did *not* do: tune the backtest parameters until the numbers looked good. In the sensitivity tests, narrowing the target to +10–20% improved the mean slightly (-1.67%), but that's fitting the parameters toward "easier to take profit" — **parameters optimised on history will most likely fail forward.** So I kept +30% and only touched the stop width, which has a clear mechanism behind it.

If this system is ever going to have alpha, the direction isn't parameter tuning. It's **finding a signal that doesn't depend on "how far below the high are we."** That's what I'm testing in 2027.

---

**Methodology appendix**: backtest scripts live in `/Users/hangkai/WorkBuddy/Claw/_bt/` — `parse_signals.py` (extracts signals from 222 daily archives), `analyze.py` (returns and stop distribution), `benchmark.py` (benchmark comparison), `mechanism.py` (grouped tests for the four root causes), `selection_test.py` (list vs. random), `discipline.py` (discipline simulation and sensitivity). All on Tencent ifzq forward-adjusted daily candles; re-runnable.

> Disclaimer: this is a backtest audit of my own quantitative signal system. It records how these rules actually performed in H2 2026 and is not investment advice. Historical backtests do not predict future returns.
