---
title: "Field Notes (3): I Tried 14 Signals. None of Them Worked."
description: "Replacing 'how far below the high' with momentum, reversal, low-vol, trend and market timing — 14 classic cross-sectional signals, each screened on IC significance, portfolio return and robustness. All failed. The real cause is a fat-tailed pool: the excess comes from the 1-3 best names each period, and they cannot be identified ex ante."
layout: ../../../layouts/BlogPost.astro
series: 实盘踩坑手记
free: true
lang: en
altLang: 中文
altHref: /blog/p3-no-alpha-anywhere
pubDate: 2026-12-24
---

> Section 3 of *Field Notes on Costly Mistakes* (free). Part 2 ended with a promise: "the direction is not parameter tuning — it's replacing the signal that depends on 'how far below the high'." This is the answer to that promise: **I replaced it. 14 times. Not one passed.**

**The short version**: I retested 14 classic cross-sectional signals on 155 stocks over 624 trading days (2024-06 to 2026-12) — momentum, reversal, RSI, low-vol, trend, liquidity, Sharpe, market timing. Each went through three gates: IC significance, portfolio return, robustness.

- **None passed.** The IC-significant ones (REV21, t=8.05) have zero monotonicity at portfolio level; the ones with good portfolio returns (MOM252 Top5 excess +4.99%) have insignificant IC and collapse to zero once you remove 5 names
- Three "alpha-looking" results were all artefacts of **data contamination** and **extreme days**
- The real cause: **the excess of this pool comes entirely from the 1-3 extreme winners each period.** Equal-weight excess is +1.97% (t=3.71), but the median excess is **+0.02% (t=0.03)**

Part 2 said "the ranking is a negative contribution". This part goes further: **no ranking helps, because the winners cannot be seen ex ante.**

## 0. What this tests

Part 2 concluded that the 0.85 threshold (price ÷ 52-week high) has no alpha, and the TOP3 list even lost to picking 3 names at random.

But that conclusion had a loophole: **it only rejected "how far below the high" as a feature.** If a different signal had alpha, the system would be salvageable — it just picked the wrong feature.

So this part has one job: find signals that **do not depend on "distance from the high"**, screen them properly, and see if anything survives.

## 1. Clean the pool first

In part 2 I got burned by dirty data. This time, clean house first.

**Two contaminants removed**:

| Contaminant | Example | Why it must go |
|---|---|---|
| Treasury reverse repo | sh204001 | Daily vol of -17.5% (price near 1.4 yuan) — mixed into volatility signals it manufactures fake significance |
| ETFs | sh518850 / sz159655 etc. | Volatility is an order of magnitude lower than single stocks, so they permanently occupy the top of any "low volatility" ranking — while returning only 3/4 of a stock |

What remains: **155 single stocks**.

**Conventions** (same as part 2, for comparability):

- Signal day d uses only candles up to d (no look-ahead)
- Fill at next day's open, hold H trading days (H=20 / 60), sell at close
- Cross-sectional ranking: sort the pool by signal value each day, equal-weight the top N
- Benchmarks: same-day equal-weight pool, plus CSI 300 (A-shares) / Hang Seng (HK)

## 2. Gate one: IC significance

IC (information coefficient) = Spearman rank correlation between signal value and forward return, computed daily, averaged, with a t-stat.

**H=20 (clean single-stock pool)**:

| Signal | Mean IC | t | Verdict |
|---|---|---|---|
| RSI2 | +0.0160 | +2.03 | barely significant |
| LOWVOL | +0.0225 | +1.63 | not significant |
| MOM252 | +0.0061 | +0.46 | not significant |
| REV21 | +0.0033 | +0.32 | not significant |
| MOM63 | -0.0542 | -5.03 | **significantly negative** |
| TREND | -0.0370 | -2.86 | **significantly negative** |
| LIQUID | -0.0346 | -4.46 | **significantly negative** |
| SHARPE60 | -0.0488 | -4.71 | **significantly negative** |

**H=60**:

| Signal | Mean IC | t | Verdict |
|---|---|---|---|
| REV21 | +0.0675 | +8.05 | significantly positive |
| RSI14 | +0.0526 | +6.06 | significantly positive |
| LOWVOL | +0.0508 | +3.78 | significantly positive |
| NEAR_MA20 | +0.0561 | +6.55 | significantly positive |
| MOM252 | -0.0297 | -2.58 | **significantly negative** |
| MOM63 | -0.0541 | -5.68 | **significantly negative** |
| TREND | -0.0603 | -5.47 | **significantly negative** |

Two things jump out:

**First, H=20 and H=60 point in opposite directions.** REV21 is +0.32 (insignificant) at 20 days and +8.05 (significant) at 60 days. That means **this pool has no signal stable across horizons** — a signal that is useless short-term and great long-term is usually not "a discovered regularity" but "a coincidence on one horizon".

**Second, every "smart" signal is significantly negative.** Trend (TREND), liquidity (LIQUID), Sharpe (SHARPE60) — textbook positive factors, all negative here. In plain terms: **buying uptrends, buying liquid names, buying high risk-adjusted return — all underperformed.**

## 3. Gate two: portfolio return (where the money is)

IC is only correlation. Can it make money? Take the top N by signal value, equal-weight.

**The first contradiction appears**: REV21 has a significant IC (t=8.05) but the portfolio is useless.

| Portfolio | Return | Excess | t |
|---|---|---|---|
| REV21 Top3 @H=60 | +7.65% | -0.77% | -0.88 |
| REV21 Top5 @H=60 | +8.43% | +0.02% | +0.02 |
| REV21 Top10 @H=60 | +8.22% | -0.20% | -0.41 |
| Equal-weight pool | +8.42% | — | — |

**Significant IC, zero portfolio excess** — that is not normal and has to be investigated.

The quintile breakdown explains it:

| Quintile (1 = fell most) | H=60 return |
|---|---|
| Q1 | +8.62% |
| Q2 | +8.64% |
| Q3 | +8.08% |
| Q4 | +7.70% |
| Q5 | +8.62% |

**Q1 and Q5 are identical.** There is no monotonicity at all. So where does the +8.05 IC come from?

Split it by day:

| Subsample | Days | Q1 | Q5 |
|---|---|---|---|
| Days with IC > 0.3 | 76 | **+15.00%** | **-5.85%** |
| Days with IC < -0.3 | 21 | +2.31% | +26.68% |

**The IC significance comes from 76 extreme days.** On those days, the biggest fallers really did bounce the most (Q1 +15% vs Q5 -5.85%). On the other 490 days the relationship vanishes and the two ends cancel out.

That is the mechanism behind "significant IC, unprofitable portfolio": **rank correlation is sensitive to extremes; portfolio return cares about the mean.** A signal that is extremely strong on a handful of days and random on the rest gives a beautiful t-stat, but you cannot know which days those will be.

## 4. Gate two (continued): momentum fails too

The one with an insignificant IC but a good-looking portfolio is MOM252 (12-1 momentum):

| Signal | H=5 | H=10 | H=20 | H=60 | Excess (H=20) | Beat pool |
|---|---|---|---|---|---|---|
| MOM252 | +2.18% | +4.07% | +6.93% | +16.53% | +4.99% | 63.2% |
| MOM63 | +1.83% | +3.13% | +5.81% | +12.06% | +3.08% | 52.8% |
| TREND | +1.61% | +2.88% | +5.34% | +13.63% | +2.53% | 46.6% |
| **Equal-weight pool** | +0.81% | +1.45% | +2.77% | +8.04% | — | — |

MOM252 shows +4.99% excess at H=20 with a 63% hit rate — it looks a lot like alpha. **Then all three robustness checks collapse**:

**① Split by year: the alpha lives in one year**

| Year | Top5 | Pool | Excess |
|---|---|---|---|
| 2025 | +3.76% | +2.98% | **+0.78%** |
| 2026 | +10.67% | +0.80% | **+9.87%** |

Almost no excess in 2025, then +9.87% in 2026. That is not a stable edge; it is catching one wave.

**② Remove the top 5 contributors: excess goes to zero**

| Treatment | Top5 | Pool | Excess |
|---|---|---|---|
| Full sample | +6.93% | +1.98% | +4.95% |
| Drop top 5 contributors | +1.23% | +1.65% | **-0.42%** |

The five biggest contributors: sh601869 (196 appearances, mean +18.46%), hk06869 (208, +15.65%), sz300903 (134, +21.11%), sz002636 (81, +21.08%), hk09992 (166, +7.81%).

**Five names carry the entire excess.** And those five are exactly the 2026 robotics/AI leaders — the momentum signal merely picked them up after the fact.

**③ Turnover is extremely low — and that is not a good thing**

Top5 overlap between adjacent days is 90.9%, meaning the portfolio is essentially **holding those 5 names for the long run**. It does not earn because of transaction costs; it does not earn because it mistakes the beta of 5 names for alpha.

## 5. Gate three: market timing fails as well

If stock selection fails, what about **timing**? Hold cash when the market is bad, hold the pool when it is good.

Using CSI 300 as the timing indicator (price > MA60 / MA120 / 60-day momentum > 0), test "hold the pool only when the signal is ON":

| Condition | Pool return when ON | Pool return when OFF |
|---|---|---|
| Price > MA60 | 324 days +1.79% | 231 days **+4.60%** |
| Price > MA120 | 376 days +2.36% | 179 days **+4.22%** |
| 60d momentum > 0 | 309 days +1.76% | 246 days **+4.46%** |

**All inverted.** Buy when above the moving average: +1.79%. Buy when below: +4.60%.

Binning by price/MA60 makes it starker:

| Position | Days | Return |
|---|---|---|
| < 0.95 | 54 | +3.40% |
| 0.95 ~ 1.00 | 177 | **+4.97%** |
| 1.00 ~ 1.05 | 228 | **+1.39%** |
| > 1.05 | 96 | +2.73% |

The best entry is **the stretch just below MA60** (0.95~1.00, +4.97%); the worst is **the stretch just above MA60** (1.00~1.05, +1.39%).

The timing strategies follow:

| Strategy | Mean |
|---|---|
| MA60 timing | +1.04% |
| MA120 timing | +1.60% |
| Always invested | **+2.96%** |

**Every timing rule loses to staying fully invested** — because timing makes you buy when the index is above its average, which is precisely where returns are worst.

## 6. The real reason: the pool's returns are fat-tailed

Fourteen signals, all dead. But I kept asking one question: **if even random picking cannot beat the pool, why does the pool have +1.97% excess at all?**

The answer peeked through in part 2: **equal-weight pool +2.58% vs CSI 300 +0.63%, t=16.16.** Looks like strong alpha.

Add a median and it collapses:

| Metric | Value |
|---|---|
| Equal-weight pool (20d) | +2.58% |
| **Pool median** | **+0.55%** |
| CSI 300 | +0.63% |
| Equal-weight excess | +1.97% (t=16.16) |
| **Median excess** | **+0.02% (t=0.03)** |

**The median excess is zero.** Meaning: **more than half the stocks in this pool perform exactly like CSI 300; the entire excess comes from a handful of names that rose 50-180%.**

Non-overlapping samples (one day every 20 trading days, n=31) confirm it:

| Treatment | 20-day return |
|---|---|
| Equal-weight pool | +2.61% |
| Drop best 1 each period | +2.11% |
| Drop best 3 each period | +1.49% |
| Drop best 5 each period | +1.04% |

**Drop the best 5 names and the return falls from +2.61% to +1.04%.** Those 5 are 3% of the 155-name pool.

That is the answer to the whole puzzle:

> **The root cause of the 0.85 threshold is not that "distance from the high" is the wrong feature — it is that this pool's return distribution is fat-tailed. Alpha is concentrated in a few extreme winners, and "who wins" cannot be identified ex ante by any cross-sectional ranking.**

## 7. What did the extreme winners look like ex ante?

One last question: did those extreme winners show any signs beforehand?

I took the top 3 ex-post winners each period (93 samples) and compared them with the other 4,655:

| Feature | Top 3 winners | The rest |
|---|---|---|
| 63-day momentum | **+24.9%** | +8.1% |
| 20-day volatility | **3.76%** | 2.66% |
| 21-day reversal (negative = falling) | **-12.3%** | -2.1% |
| Position (price / 52w high) | 0.781 | 0.779 |
| Price | 44.09 | 56.06 |

There are differences: **they had higher momentum (+24.9%), higher volatility (3.76%), and were falling recently (-12.3%)**.

But note two facts:

1. **Position is essentially identical** (0.781 vs 0.779) — another confirmation that "distance from the high" carries no information
2. Those differences **cannot be monetised at portfolio level**: sorting by mom63 (the MOM63 signal) gives IC -5.03 (significantly negative); sorting by rev21 gives zero excess

This is the classic quantitative trap: **you can find differences after the fact, but you cannot exploit them before it.** Because "high momentum + high volatility + recently falling" describes hundreds of names in this pool, and you have no way to know which 3 of them become the 93.

## 8. So what is the conclusion now

Stringing the three parts together:

| Part | Conclusion |
|---|---|
| 1 | Eight live pitfalls: distorted 52-week highs, cross-border ETF premiums, bond-fund ranking traps... |
| 2 | The 0.85 threshold has no alpha; TOP3 lost to 3 random picks; four root causes |
| **3** | **14 alternative signals fail too; the cause is a fat-tailed pool, not the wrong feature** |

**The problem with this system is not "the signal is bad" — it is that alpha in this pool's return distribution sits in a few extreme winners that only become visible after the fact.** No cross-sectional ranking can pick them ex ante, because the available information (momentum / volatility / reversal) is noise beforehand.

Does the system still have a use? Yes — but **its purpose must change**:

1. **It is a risk tool, not a stock picker.** The 0.85 threshold tells you "which names are far below their highs and where the stop goes" — that is position information, not return information
2. **It is a "avoid big mistakes" tool.** Median +0.55% vs equal-weight +2.58% means: **buy any single name in this pool and you will most likely just track the market; but hold the whole pool equal-weight and you capture those 1-3 extreme winners.** So the correct usage is **equal-weight the entire pool**, not trying to pick the best 3
3. **Stop spending time on parameters.** I tried narrowing the target (-1.67%), widening the stop (worse), swapping signals (all failed) — all of these optimise at the wrong level

## 9. What I do next

Concretely:

**Short term (done)**: rename "best buys" to "currently actionable risk checklist" and attach the backtest warning block. That is honesty, not surrender — it is the only part that still works.

**Medium term**: if stock selection is the goal, the direction is not another cross-sectional signal — it is **another pool**. This pool is "86 tech names the user follows", which is itself a fat-tailed distribution: it contains every winner of the 2026 AI/robotics wave, and every loser. Looking for alpha inside it is looking for mispricing inside an already well-priced pool.

**Long term**: real alpha probably comes from **non-price information** — filings, orders, supply-chain checks, policy changes. Cross-sectional signals in price series (momentum / reversal / volatility) have been studied for 50 years; in the free data an A-share retail investor can get, there is almost no unpriced cross-sectional alpha left.

One last thing that may not be pleasant to hear: **I spent three articles proving something very simple — "cheap" (far below the high) does not mean "will rise".** That is the most basic lesson in value investing, and I only truly accepted it after backtesting my own system three times.

---

**Methodology appendix**: this part's scripts live in `/Users/hangkai/WorkBuddy/Claw/_bt/`:

| File | Purpose |
|---|---|
| `newsig.py` | Cross-sectional IC and portfolio scan of 14 signals |
| `newsig_robust.py` | Robustness checks (by year, TopN sensitivity, contribution concentration) |
| `newsig_ic_scan.py` | IC scan (contaminated version with repo/ETF, for comparison) |
| `lowvol_test.py` | LOWVOL deep dive (exposed the ETF contamination) |
| Data | `/tmp/bt_kline_cache/` (204 names × 701 forward-adjusted daily candles, from 2024-01-31) |

Key conventions: 155 single-stock pool (ETFs and treasury repo excluded), 624 trading days, next-open fills, no look-ahead.

> Disclaimer: this is a backtest audit of my own quantitative signal system. It records how these rules actually performed in 2024-2026 and is not investment advice. Historical backtests do not predict future returns.
