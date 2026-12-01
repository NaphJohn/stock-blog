---
title: "Quant Buy/Sell Notes (1): Turn Discipline into Executable Rules"
description: "From 52-week-high thresholds, P1/P2/P3 sizing, grids to the DCA matrix — a reproducible quant buy/sell system, with a live 2026-09-08 signal example."
layout: ../../../layouts/BlogPost.astro
series: "Quant Buy/Sell Notes"
free: true
lang: en
altLang: 中文
altHref: /blog/q1-buy-sell-system
pubDate: 2026-09-08
---

> Part 1 of the *Quant Buy/Sell Notes* series (free). Write down "when to buy, how much, when to sell" as rules in advance, so discipline replaces emotion.

> 📌 **Revised 2026-12-01**: the absolute "never chase a green candle" ban in §5 was **repealed on 2026-11-11** and replaced by a four-condition right-side entry. All related wording here has been updated. For why, plus seven other pitfalls, see *Field Notes on Costly Mistakes (1)*.

The number-one reason retail accounts lose money is not being wrong on direction — it is **having no discipline**: chasing rallies, cutting at the bottom, and going all-in. This post breaks down the buy/sell system I actually run in my portfolio. It is already coded into a script (`fetch_stock_signals.py`) that scans the whole universe at 09:30 / 15:00 every trading day. Rules first, then a live example.

## 0. System Overview

| Module | Role | One-liner |
|--------|------|-----------|
| Threshold formula | Defines buy/sell points | 52-week high ×0.85 / ×0.97 |
| Position tiers | Defines how much | P1 8% / P2 5% / P3 3% |
| Grid | Auto swing trading | ±10% in 8 bands |
| DCA matrix | Auto seed long money | Bi-weekly broad-base ETF |
| Risk rules | Survival | Staged limit orders, no trade on distorted highs, breakdown stops |

## 1. Core Threshold Formula

This is the anchor of the whole system. For every ticker:

```
buy_point  = recent 1-month high (52-week-high basis) × 0.85
sell_point = recent 1-month high (52-week-high basis) × 0.97
```

- **Why 0.85 / 0.97?** 0.85 means "only cheap after a 15% drawdown from the recent high" — it filters out almost all FOMO. 0.97 sits just 3% off the high, used to lock in profit in batches when a strong stock accelerates into a top.
- **Discipline meaning**: price > buy_point → hold/wait; price ≤ buy_point → enter the buildable zone, but still in tranches; price ≥ sell_point → trigger profit-taking alert.
- **Key premise**: the default is to buy only on **pullbacks**. A volume-backed breakout does allow a right-side entry, but only when all four conditions in §5 hold — **never buy the day's high, never chase a limit-up**. Note that 0.85 is a position-sense / FOMO filter, not a backtested alpha source (see *Field Notes on Costly Mistakes (1)*, §5).

## 2. Position Tiers P1 / P2 / P3

Total book ≈ ¥517,000. Tier first, then compute the amount, following "stay safe, cut concentration, small per name":

| Tier | Weight | Amount (¥517k book) | Use |
|------|--------|---------------------|-----|
| P1 | 8% | ≈ ¥41,360 | Core ballast (Tencent, bank ETF, Xiaomi grid) |
| P2 | 5% | ≈ ¥25,850 | Medium conviction (NetEase, STAR 50) |
| P3 | 3% | ≈ ¥15,510 | Small satellite (turnaround, thematic) |

- Single-name cap 8% (≈¥41,360) so no one position hijacks the account.
- Risk/Reward = upside-to-high ÷ downside-to-low. **R:R < 2 → small; R:R > 5 → core.**
- HK lot sizes differ (Tencent/NetEase/Meituan 100, Xiaomi 200); convert to lots by per-lot amount.

## 3. Grid Execution (auto-harvest in ranges)

For volatile holdings, run a grid: ±10% range, 8 bands, fixed amount per band:

- **CSI 300 ETF (510300) + Gold ETF (518850)**: ±10%, 8 bands, ≈ ¥3,750 per band.
- **513310 Korea-China Semi ETF** (cost 5.725): staged orders **4.963 / 5.20 / 5.725 × 700 shares**; stop below 4.186; **premium > 10% trim, > 5% caution** — an ETF-specific risk (see §6).

## 4. DCA Matrix (auto-seed long money)

Monthly budget ¥30,000, bi-weekly ¥15,000, auto-run Monday 09:25. Broad-base first, low fee, strict premium control:

| Ticker | Code | Weight | Note |
|--------|------|--------|------|
| CSI 300 | 510300 | 300 sh/week | Ballast base |
| STAR 50 | 588080 | 20% | Tech beta |
| A500 | 563360 | 30% | Core broad-base |
| S&P 500 | 159655 | 20% | **skip if premium > 3%** |
| Nasdaq 100 | 159501 | 20% | **skip if premium > 1.5%** (lower fee, replaces 513100) |
| Gold | 518850 | 10% | Auto-buy Monday 09:25 |

ETF holdings at -20% **do not stop out** — DCA is long money; a drop just means more shares per yuan. This applies only to the DCA long-money book: single-stock and trend positions still use hard stops. The two books do not share one checklist (see *Field Notes on Costly Mistakes (1)*, §8).

## 5. Risk Rules (revised 2026-12-01)

1. **Left-side by default, conditional right-side allowed**: mostly place staged limit orders near the buy point on pullbacks. A right-side breakout is permitted only when **all four** conditions hold — never buy the day's high, never chase a limit-up:
   - **Volume-backed breakout**: volume above 1.2× the 5-day average, clearing a prior high / range ceiling / platform;
   - **Enter on the retest**: after confirmation, wait for the first **low-volume pullback**;
   - **Breakdown stop**: stop at the bottom of the breakout platform, exit unconditionally if it breaks;
   - **Half-size starter**: first tranche ≤1.5% of the book, roughly one lot; add only after strength is confirmed.
   - Right-side trading lives or dies on **stop-loss execution**, not on the courage to enter.
2. **Trade only when R:R > 2**, and always with a stop / tiering.
3. **Scale in**: first 1/3, add only after confirming no breakdown.
4. **Limit orders**: HK limit orders valid same day, void at 16:00; re-place manually each session.
5. **52-week-high distortion warning**: a new listing's early days, or a bubble top (e.g. MINIMAX-W Mar-2026 top, UB-Tech +629% on debut) pushes the "52-week high" to a distorted value, producing **fake buy points** — never open, wait for Eastmoney historical K-line review.
6. **ETF premium red line**: QDII/cross-border ETF premium > 5% caution, > 10% trim; never chase a premium.

## 6. Live Example (2026-09-08 Close)

Closing scan: 🟢 buy 55 ｜ 🔴 sell 3 ｜ 🟡 hold 78 (universe 136).

- **At buy point**: NetEase-S 188.90 (analyst target avg 244, pullback zone), Tencent 436.20 (16 consecutive buyback days, ¥3.6B; Q2 prepaid ¥50B to lock memory, oversold/undervalued). Both tiered P2/P1, **scaled in on pullbacks**.
- **Sell points (limit-up thematic)**: Dunhuang Seeds and Suken Agri hit 10cm limit-up (Dunhuang 3-day streak, 11-year high), Jinjian Rice +9.31% (up 1.6× in a month). Driven by super El Niño + 3-year-high global grain prices. Discipline: **Dunhuang/Suken sell 50%, Jinjian sell 5%**.
- **513310 special**: ~5.00 (+3.26% intraday) but **premium 9.95%** (IOPV 4.53); Huatai issued three premium-risk warnings. Underlying SK Hynix +4% (inventory < 10 days, "historic shortage" per KB) is fundamentally strong, but **stance: hold, never chase/add** — wait until premium converges below 3%.

## 7. Code the Rules

`fetch_stock_signals.py` hard-codes every threshold, tier, grid and DCA rule above:

- Input pools: `STOCKS` (136), `HOLDINGS` (cost/shares), `DCA_POOL` (ETF DCA).
- Output: buy/sell signal table + TOP3 by value + undervalued scan + grid plan + DCA plan.
- Scans at 09:30, reviews at 15:00, and runs a **live WebSearch verification** on any ticker hitting buy/sell (e.g. Xiaomi payables rule, seeds El Niño), injecting a one-liner into the report.

**Takeaway**: the value of a buy/sell system is not "being accurate" but "no more hesitation once computed." Fix the formula, and execution is the only thing left — which is exactly why it can be scripted. But the rules themselves need periodic review: the absolute "never chase" clause here was repealed and rewritten on 2026-11-11, as documented in *Field Notes on Costly Mistakes (1)*.

*Disclaimer: this is a personal methodology log, not investment advice. Markets carry risk; decide independently.*
