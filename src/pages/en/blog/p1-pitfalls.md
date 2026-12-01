---
title: "Field Notes (1): The Mistakes That Became My Rules"
description: "From distorted 52-week highs and cross-border ETF premiums to bond-fund ranking traps and an over-absolute no-chasing rule — eight real mistakes and the rules that replaced them."
layout: ../../../layouts/BlogPost.astro
series: "Field Notes on Costly Mistakes"
free: true
lang: en
altLang: 中文
altHref: /blog/p1-pitfalls
pubDate: 2026-12-01
---

> Part 1 of the *Field Notes on Costly Mistakes* series (free). This site is full of rules about what to do. Almost every one of them was paid for with a mistake. This series runs it backwards: the pitfall first, then the rule it produced.

**Bottom line**: the mistakes I made were rarely about calling direction wrong. They came from three habits — **treating a tool as truth, turning experience into an absolute, and managing different kinds of money with one rulebook**. All eight cases below come from my own trading log between August and November 2026, each with the rule now in force.

## 0. The whole map in one table

| # | Pitfall | What was wrong | Rule now |
|---|---------|----------------|----------|
| ① | 52-week high distorted by an IPO bubble | A broken anchor made catching a falling knife look cheap | Drop all signals for listings under 3–6 months; verify against historical K-lines |
| ② | Cross-border ETF premium | Watching the underlying while ignoring pure premium decay | >5% caution, >10% trim; DCA only if premium ≤1.5% |
| ③ | Bond-fund return leaderboard | Buying 1-year return without max drawdown or recovery time | Core safe money anchored to 012240; always read MDD + recovery + current position |
| ④ | "Never chase a green candle" as an absolute | A risk habit became a ban and caused systematic missed trends | Repealed 2026-11-11; replaced by four-condition right-side entries |
| ⑤ | Inventing an academic basis for 0.85 | An emotion filter was promoted to an alpha source | 0.85 is a position-sense tool, not a return source |
| ⑥ | Discount is not cheap | Cross-market comparison ignored tax, lot size and concentration | Restore after-tax yield, lot cost and weight first |
| ⑦ | Double-high convertible bonds | Negative YTM was mistaken for bond-floor protection | Skip outright when double-low >170 and conversion premium >30% |
| ⑧ | One stop-loss list for everything | Hard stops for stocks and no stops for DCA ETFs shared one rulebook | Split by capital type: hard stop for trend book, logic stop for DCA book |

## 1. Pitfall ①: a 52-week high propped up by an IPO bubble makes "cheap" fake

**What happened**: UB-Tech (688836) listed on Aug 19 at ¥150.80 and opened at ¥1,100 on day one (+629%). By Sep 1 it closed at ¥571.10 — a 49.5% drawdown in nine sessions. My "52-week high × 0.85" buy point was anchored to that ¥1,100 bubble top, so the system happily reported "down 48%, now in the cheap zone." The same thing happened with 688826: a ¥979.00 "buy point" was just a waypoint in the post-IPO unwind.

**Cost**: following that signal means catching a falling knife halfway down — while feeling disciplined about it.

**Rule now**: exclude and flag as distorted any new listing within 3–6 months, and any ticker with a bubble-top signature. Re-admit only after historical K-lines from Eastmoney confirm a genuine high. The 52-week high has to be a **real high**, not simply the highest price ever printed.

## 2. Pitfall ②: a cross-border ETF premium is pure decay, unrelated to the underlying

**What happened**: the 513310 Korea-China Semiconductor ETF premium traced 15–17% → 13.74% → 11.12% → 12.81% → 9.7% → 9.95%. Huatai issued 317 premium-risk notices in the year, a temporary halt on Sep 9, and a suspension until 10:30 on Sep 1. The underlying was genuinely strong — SK Hynix with under 10 days of inventory and DRAM revenue up 385% year on year — yet my ¥5.725 cost sat at a −17% loss. The 159501 Nasdaq ETF premium bounced between 11.85% and 15.82%, repeatedly returning `VERDICT=WAIT` and skipping DCA instalments; 159509 once printed +36.57%.

**Cost**: the underlying never fell and the position still lost double digits — when the premium converges, the extra money paid simply disappears. The deeper error was **holding a cross-border ETF like a long-term stock** and using a bullish semiconductor view to justify not cutting.

**Rule now**:

- QDII / cross-border ETF premium **>5% caution, >10% trim**; never chase a premium;
- Hard DCA gates: Nasdaq 159501 at **≤1.5%**, S&P 159655 at **≤3%** — above that, skip the instalment entirely rather than buying less;
- Nasdaq exposure switched from 513100 to **159501** (lower fee), but a new ticker does not fix premium risk, so the gate stays;
- Off-exchange feeder funds (A019454 / C019455) as the fallback channel when premium control breaks.

## 3. Pitfall ③: the top of the return leaderboard is rarely the right home for safe money

**What happened**: while screening bond funds, 004102 showed +10.33% over one year, ranked 6 of 2,300 (top 0.26%), and looked like a solid fixed-income anchor. Zoom out: annualised volatility 3.81%, 1-year max drawdown −2.77%, and an **all-time max drawdown of −5.89% that took 2.7 years to recover** (2020-03-20 to 2022-12-13). It was also already up +10.2% on the year — a classic chase-high position. Another case: 003377 (7–10Y CDB bond index C) led the pool with +4.65% / +16.58% over 1 / 3 years, but carried a 3-year MDD of −4.2% and historical drawdowns in the −6% to −9% range.

**Cost**: top-ranked returns are usually bought with **duration or directional exposure**. Safe money ends up holding volatility it cannot tolerate and a recovery window it cannot wait out.

**Rule now**: read three things together — **max drawdown + recovery time + current position**. Core safe money is anchored to **012240** (volatility 0.43%, all-time MDD −2.58%, 30-day lock, 12-year five-star manager), never to whatever rose most this year. Long-duration rate bonds are a directional satellite, not a cash substitute.

## 4. Pitfall ④: making "never chase a green candle" absolute is dogma, not discipline

**What happened**: the original draft of *Quant Buy/Sell Notes (1)* listed "no chasing" as risk rule number one: place limit orders only near the buy point on pullbacks, never market-buy intraday. That works beautifully in a range — and in a **high-volume breakout** it means missing the entire trend.

**Cost**: dogma is sneakier than chasing. It produces no loss, so no review ever catches it; it just quietly removes whole trends from the opportunity set. A protection becomes a constraint.

**Rule now**: the absolute ban was repealed on **2026-11-11**, and right-side entries are allowed when **all four conditions hold**:

1. **Volume-backed breakout**: volume above 1.2× the 5-day average, clearing a prior high / range ceiling / platform;
2. **Enter on the retest**: after confirmation, wait for the first **low-volume pullback** — do not buy the day's high and do not chase a limit-up;
3. **Breakdown stop**: place the stop at the bottom of the breakout platform; exit unconditionally if it breaks;
4. **Half-size starter**: right-side entries cost more, so the first tranche is ≤1.5% of the book, roughly one lot; add only after strength is confirmed.

**The point**: right-side trading lives or dies on **stop-loss execution**, not on the courage to enter. The corresponding clauses in *Quant Buy/Sell Notes (1)* have been revised in both languages alongside this post.

## 5. Pitfall ⑤: inventing an academic basis for 0.85

**What happened**: a literature check on Oct 13 came back against intuition — nothing supports 0.85 as a threshold. George & Hwang (2004, *Journal of Finance*) found the opposite 52-week-high momentum effect: **the closer to the 52-week high, the higher the subsequent return**. AQR's *Hold the Dip* found only 8% of 196 variants significant; Goldman 2024 found merely a marginal short-term edge buying >20% drawdowns; Samuel Lee showed that over 1926–2016, every −10% to −50% wait-for-dip strategy underperformed buy-and-hold.

**Cost**: give a discipline tool a fake alpha story and it gets over-trusted in the wrong regime — possibly even levered. The mirror error is deleting a genuinely useful emotion filter because a backtest says it underperforms.

**Rule now**: 0.85 is a **position-sense / FOMO filter**, nothing more. Its job is to keep me out of green candles; it is not a return source and is never written up as a backtest result. Keep tools as tools.

## 6. Pitfall ⑥: a discount is not cheap — restore tax and lot size first

**What happened**: SMIC showed an A/H premium of −52.61% (a large H-share discount), PB 0.58 (H) versus 0.74 (A), PE 71.4x versus roughly 150x — my first reaction was "the H share is half price." But Stock Connect **withholds 20% dividend tax**, turning a 4.94% gross yield into 3.95% net. And one H-share lot = HK$34,050 ≈ ¥29,200, or 49% of a ¥60,000 budget: buying a single lot is *adding* concentration, the exact opposite of the "stay safe, cut concentration" mandate.

**Cost**: what looks saved on valuation is paid back in tax, lot-size granularity and position weight. Worse, a discount gets misread as a margin of safety.

**Rule now**: three restorations before any cross-market comparison — **after-tax yield, lot cost as a share of budget, liquidity/access** — and only then valuation. A discount says two markets price differently; it does not say which side to buy.

## 7. Pitfall ⑦: the "bond floor" of a double-high convertible is not a floor

**What happened**: one convertible had a conversion price of 13.98 → conversion value ≈111.5, **conversion premium ≈64.7%**, pure-bond value 94.7, **bond-floor premium ≈94%**, **YTM ≈ −6.8%**, double-low ≈248. All four dimensions pointed the same way: severely overvalued, pure speculation.

**Cost**: a negative YTM means holding still bleeds time value even if the underlying does nothing. A 94% premium over the bond floor is not protection at all.

**Rule now**: **double-low >170 and conversion premium >30% → skip outright, do not add to the pool**. A legitimate entry requires price back at 130–150 with premium compressed under 30% (double-low <170). For pure upside, buying the underlying stock is cleaner than paying the premium.

## 8. Pitfall ⑧: one stop-loss list for stocks and for DCA ETFs

**What happened**: the early risk checklist carried both "clear everything unconditionally below the hard stop" and "do not stop out DCA ETFs at −20%." Sanan Optoelectronics (600703) triggered an unconditional exit at ¥9.76 after breaking the ¥10.50 hard stop, while 513310 sat at −17% and DCA ETFs kept buying into a 20% decline. On paper, the rules contradicted each other.

**Cost**: when rules conflict, people reliably pick whichever is more comfortable in the moment — usually "wait a little longer."

**Rule now**: split by **capital type** instead of sharing one list:

| Book | Stop method | Rationale |
|------|-------------|-----------|
| Trend / single-stock | **Unconditional hard stop** on a broken level | The thesis was wrong; price is the evidence |
| ETF DCA long money | **No price stop**, only a logic stop | A fall means more units per yuan |
| Logic-stop triggers | Thesis broken, premium out of control, cash needed | Independent of price |

## 9. Three meta-lessons

1. **Rules are not written once; they are rewritten after each mistake.** Every rule needs an applicable scope and a failure condition, or it decays from experience into dogma (see pitfall ④).
2. **Old posts expire too.** This release simultaneously revises the repealed absolute clause in *Quant Buy/Sell Notes (1)* in both languages — a rule worth writing down is worth maintaining.
3. **A rule is only real once it is scripted.** Thresholds, tiers, premium gates and the four right-side conditions are all hard-coded into `fetch_stock_signals.py` and enforced at 09:30 / 15:00 daily. But before scripting anything, ask one question: **which kind of money does this rule govern?**

## 10. How this fits the rest of the site

- For the full rulebook and a live signal example, see *Quant Buy/Sell Notes (1)*;
- For valuation, sizing and stop-loss fundamentals, see *Stock Knowledge 101* (K01–K10);
- For per-cycle buy/sell discipline across four fund types, see *Fund Strategy · Four-Step DCA*.

Next in this series: a trade-by-trade review of right-side breakouts and stop execution, testing the four conditions of pitfall ④ against real fills.

*Disclaimer: this is a personal log of trading mistakes and methodology, not investment advice. Ticker codes, prices and valuation figures are historical records used only to illustrate the reasoning at the time. Markets carry risk; decide independently.*
