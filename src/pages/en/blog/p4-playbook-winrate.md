---
title: "Field Notes (4): I Searched for the Highest Win-Rate Playbook. It Only Worked in 2025."
description: "Four executable playbooks on one backtest desk: tiered dip-buying, four-condition right-side breakout, equal-weight pool, low-vol top 20. The best headline win rate is 66.7%, but drops to 42.7% in 2026. The apparent edge was 2025 beta. Includes stop-loss truncation and portfolio-level verification."
layout: ../../../layouts/BlogPost.astro
series: 实盘踩坑手记
free: true
lang: en
altLang: 中文
altHref: /blog/p4-playbook-winrate
pubDate: 2026-12-25
---

> Section 4 of *Field Notes on Costly Mistakes* (free). The first three sections proved that I cannot pick winners in advance. This section asks a more practical question: if I cannot pick individual stocks, **can I switch to a playbook that simply wins more often?**

**Short answer**: I put four directly executable playbooks on the same dataset. **There is no playbook with a stable high win rate.**

- The highest headline win rate belongs to "tiered dip-buying on deep declines, no stop-loss, 120-day hold": **66.7%** across the full sample, mean **+30.63%**. Split by year, 2025 was **81.7% / +46.70%**, but 2026 falls to **42.7% / +5.03%**. **The high win rate was almost entirely 2025 beta.**
- My own four-condition right-side breakout rules, defined on 2026-11-11, delivered a 20-day win rate of **44.1%**, 60-day **30.2%**, 120-day **24.4%**, with stop-loss hit rates of 46.6%–73.5%. It is **not** a high-win-rate approach; it survives on payoff ratio (2.75–8.17).
- Equal-weighting the whole pool won **63.6%** of non-overlapping 20-day windows, with an excess win rate of **72.7%** versus CSI 300 (t=3.75), but that is diversification capturing a fat tail, not stock-picking skill. Low-vol Top 20 won **72.7%** of windows, yet its excess t-stat was only **1.08** — high win rate from beta.
- Turn dip-buying into an actual portfolio (open one batch every 20 trading days, equal-weight, hold 120 days with overlapping positions): weekly mark-to-market change wins **48.3%** of the time, mean **−0.31%**. **Attractive single-trade statistics do not translate into portfolio returns.**

## 0. Setup and scope

Fully aligned with Sections 2 and 3 for direct comparison:

- Data: `/tmp/bt_kline_cache/` forward-adjusted daily K-lines, **144 A-share stocks** (ETFs, treasury reverse repos and indices excluded), **701 trading days** (2024-01-31 to 2026-12-24; local cache sourced from Tencent ifzq forward-adjusted quotes)
- No look-ahead: signal on day d uses only data up to d; **entry at next-day open O[d+1]**, exit at close after H days
- With a stop-loss, each day's low is checked conservatively; a touch exits at the stop price
- Win rate = share of trades with positive return; payoff ratio = mean gain / |mean loss|; the same ticker at the same tier is counted at most once per 60 days to avoid repeated-leader inflation

**Boundary to state up front**: a 252-day rolling high means the earliest signals fall in early 2025, so effective samples cover only **2025–2026**, and the pool itself was maintained around technology and robotics themes, which introduces selection bias. All figures below hold within that boundary.

## 1. Playbook A: Tiered dip-buying off the 52-week high (0.85 / 0.80 / 0.72)

This is the source of the "0.85 watch line + 0.80/0.72/0.65 execution tiers" in my daily monitoring email. Previously only the fixed −7% stop version was tested; here no-stop and volatility-adaptive stops are tested side by side.

Source: `_bt/playbook_test.py`, forward-adjusted daily K-lines, 2024-01-31 to 2026-12-24.

| Playbook | Hold | No stop: mean / win rate | Adaptive stop: mean / win rate | Stop hit rate |
|---|---|---|---|---|
| 0.85H trigger | 20d | +3.63% / 52.0% | +2.93% / 48.8% | 25.5% |
| 0.85H trigger | 60d | +12.17% / 54.3% | +8.56% / 39.4% | 54.3% |
| 0.85H trigger | 120d | +26.44% / 60.9% | +14.49% / 34.1% | 63.2% |
| 0.80H trigger | 60d | +15.94% / 58.7% | +11.22% / 43.4% | 46.7% |
| 0.80H trigger | 120d | **+31.09% / 62.2%** | +20.59% / 37.0% | 58.2% |
| 0.72H trigger | 20d | +5.22% / 63.3% | +4.61% / 60.3% | 21.0% |
| 0.72H trigger | 120d | **+30.63% / 66.7%** | +23.37% / 44.2% | 53.2% |

**The counterintuitive result**: Section 2 reported "20% win rate, −2.53% mean" for the top-pick list, while 0.85H with no stop and a 60-day hold produces 54.3% / +12.17%. There is no contradiction. Exactly one variable changed — **the stop-loss cut off the right tail of the fat distribution**. After buying at 0.85H, 63.2% of trades hit the adaptive stop within 120 days, but the minority that survive contribute most of the return.

This is not an argument to abandon stops. See the next section.

## 2. Robustness: where did the high win rate come from

Source: `_bt/playbook_robust.py`, same setup, 120-day hold, no stop.

| Subsample | 0.80H mean / win rate | 0.72H mean / win rate |
|---|---|---|
| 2025 | +45.40% / 75.4% | +46.70% / 81.7% |
| 2026 | +7.55% / 40.4% | +5.03% / 42.7% |
| CSI 300 up over holding window | +42.16% / 73.1% | +45.67% / 77.2% |
| CSI 300 down over holding window | +8.87% / 40.3% | −0.49% / 44.8% |

**The supposed 66.7% win rate came almost entirely from the 2025 rally.** In 2026 it falls back to a coin flip, and the medians are already negative (0.80H −7.03%, 0.72H −6.50%).

**The cost of running without stops is equally explicit** (0.80H / 0.72H, 120-day hold): median peak-to-trough drawdown during the holding period was **−26.2% / −26.6%**; 42.1% / 40.1% of trades drew down more than −30% at some point, and 8.6% / 6.0% more than −50%. For anyone whose first priority is drawdown control, this is not a distribution you can ignore.

**More decisive is the portfolio layer**: simulate "buy every 0.80H trigger, equal-weight, hold 120 days, open one batch every 20 trading days" with real overlapping positions. The weekly mark-to-market change wins only **48.3%** of the time, mean **−0.31%**. The "+31%" in single-trade statistics does not survive implementation, because persistent declines keep occupying capital while genuine winners often never reach a buy tier.

## 3. Playbook B: Four-condition right-side breakout (my own rules)

On 2026-11-11 I replaced the absolute ban on chasing green candles with conditional right-side entries: (1) volume breakout above a 20-day platform with volume > 1.2× the 5-day average, (2) a lower-volume retest within 5 days that holds above the breakout day low, (3) stop at the platform floor, (4) half-sized first entry. **Its win rate had never been tested.**

Entry at the open after the retest day; stop = max(platform floor, breakout day low × 0.98); stop distance capped at 2%–15%; **1,035 trades**. Source: `_bt/playbook_test.py`.

| Hold | Mean | Median | Win rate | Payoff ratio | Stop hit rate |
|---|---|---|---|---|---|
| 20d | +3.66% | −2.37% | **44.1%** | 2.75 | 46.6% |
| 60d | +4.56% | −4.28% | **30.2%** | 4.78 | 65.9% |
| 120d | +7.78% | −4.63% | **24.4%** | 8.17 | 73.5% |

**Positive expectation, low win rate, negative median throughout.** This is a classic "a few large trend winners pay for many small losses" distribution: nearly half of the trades are stopped out, and the survivors pull the mean positive.

So the correct role of these rules is a **low-win-rate, high-payoff probe**, not a "breakouts tend to win" system. It does not contradict the earlier sections: cross-sectional ranking cannot identify winners, but a stop-anchored breakout format at least caps each loss, at the cost of win rate. The conditions I set — first entry ≤1.5% of total capital, exit unconditionally on a break of the platform — are precisely what make this distribution viable. Size it up or refuse to honor the stop and it turns from positive expectation into ruin.

## 4. Playbooks C / D: Equal-weight pool and low-vol Top 20

No stock selection, only a fixed rebalance cadence: one non-overlapping 20-trading-day window, 22 windows in total. Source: `_bt/playbook_test.py`.

| Playbook | Mean | Window win rate | CSI 300 mean / win rate | Excess | Excess t | Excess win rate |
|---|---|---|---|---|---|---|
| C Equal-weight pool | +1.96% | 63.6% | +0.12% / 50.0% | +1.84% | **3.75** | 72.7% |
| D Low-vol Top 20 | +1.39% | **72.7%** | +0.12% / 50.0% | +1.28% | 1.08 | 50.0% |

This table separates "high win rate" from "has excess return":

- **Low-vol Top 20 has the highest win rate (72.7%)**, but its excess win rate versus the benchmark is only 50% with t=1.08. It is beta stability — rising a bit less and falling a bit less — not alpha.
- **Equal-weighting has the most solid excess (t=3.75)**, but recall Section 3: while equal-weight returned +2.58%, **median excess was only +0.02%**. It wins by not missing the 1–3 extreme winners, not by having most names outperform.

## 5. What to actually do

Combining all four sections, only the following are actionable — each with its price attached:

| Purpose | Method | Cost you must accept |
|---|---|---|
| Core / long-term | Equal-weight diversified holdings plus fixed-cadence DCA, no single-name hard stop | Median ≈ market; returns depend on a few winners; tolerate −30% class swings |
| Dip adding | 0.80 / 0.72 tiers with volatility-adaptive stops, half-sized first entry | Stop hit rate remains 40%–58%; stops inevitably trim part of the right tail |
| Right-side probe | Enter only when all four conditions hold, first entry ≤1.5%, exit unconditionally below platform | Win rate only 24%–44%; payoff-driven; unsuitable for a core position |
| Monitoring list | Treat strictly as a position radar and stop-loss execution sheet, not a stock-picking ranking | Give up the illusion of knowing which name is best to buy today |

**The expectation to abandon is "a playbook that wins 70% of the time and supports heavy sizing."** The only two candidates above 70% in this study were deep-dip no-stop in 2025 (which collapsed to 42.7% in 2026) and low-vol Top 20 (no significant excess). Neither is a free lunch.

Section 3 concluded that the root cause is a fat-tailed pool whose winners cannot be identified ex ante. This section completes the picture: **since winners cannot be identified, all you can do is control the cost of each mistake and stay in the game — rather than keep hunting for a win-rate switch that does not exist.**

---

**Methodology appendix**: scripts in `/Users/hangkai/WorkBuddy/Claw/_bt/`: `playbook_test.py` (four-playbook comparison) and `playbook_robust.py` (by-year / by-market-state / drawdown cost / portfolio layer), output `playbook_results.json`. Data: 144 A-share stocks × 701 forward-adjusted daily bars (2024-01-31 to 2026-12-24, local cache sourced from Tencent ifzq), next-day open entry, no look-ahead.

> **Disclaimer**: WorkBuddy AI is not a registered investment adviser or broker-dealer. This content is generated by AI for general informational purposes only and is not investment, financial, tax, or legal advice, or a recommendation or offer to buy or sell any security. You should not rely on AI output as the sole basis for any decision or action. Before acting or refraining from acting on any AI output, you must independently verify its accuracy and consult an appropriately qualified and licensed professional in the relevant jurisdiction, including where applicable a lawyer, accountant, tax professional, licensed financial adviser, or other qualified specialist. AI output may contain errors and relies on third-party data that may be incomplete or delayed. Investing involves risk, including loss of principal, and past performance does not guarantee future results. Consult a licensed professional before making investment decisions. See our [Terms of Use](https://www.workbuddy.ai/document/term) and [AI Service Terms](https://www.tencentcloud.com/zh/document/product/301/74049).
