import { _ as __vite_glob_0_0 } from '../chunks/intel-20261224_wq0G2esx.mjs';
import { c as createComponent, a as renderTemplate, d as addAttribute, r as renderComponent, f as renderHead } from '../chunks/astro/server_CYDbQRlG.mjs';
import 'piccolore';
import { $ as $$SiteHeader } from '../chunks/SiteHeader_C6uU8gi9.mjs';
import { $ as $$TodayBadge } from '../chunks/TodayBadge_fTVlJj4G.mjs';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Index = createComponent(($$result, $$props, $$slots) => {
  const base = "/stock-blog/";
  const course = {
    name: "Fund Strategy · Four-Step DCA",
    en: "基金策略",
    desc: "A practical DCA system across sector, active, bond and index funds.",
    chapters: [
      { slug: "ch1-intro", title: "Intro: why a system beats guessing", desc: 'Adopt "respond, do not predict".', free: true },
      { slug: "ch2-four-step", title: "Four-step DCA: sector / active / bond / index", desc: "Roles and sizing of four fund types.", free: true },
      { slug: "ch3-pick-fund", title: "How to pick a fund: fees, tracking error, benchmark", desc: "Low fees compound in your favor.", free: true },
      { slug: "ch4-position", title: "Sector-fund strategy for a choppy market", desc: "In a sideways market, follow the trend and fade the wobble: scale in over 3 tranches, trim by deviation.", free: true },
      { slug: "ch5-sector", title: "Sector rotation: ride the up-cycle", desc: "Entry, exit and taking profit on sector ETFs.", free: false },
      { slug: "ch6-active", title: "Active funds: manager, style, drawdown", desc: "Spot managers who outperform long-term.", free: false },
      { slug: "ch7-bond", title: "Bond funds: duration & credit", desc: "Use bonds to dampen portfolio volatility.", free: false },
      { slug: "ch10-active-bull", title: "Active funds in a bull market", desc: "Don't chase rallies: buy in one shot when YTD is below 50% of the average and monthly is below the bull average; then scale out in batches.", free: false },
      { slug: "ch8-index", title: "Active funds in a ranging market", desc: "Buy drawdowns, not rallies; sell half at the 50% annualised line and swing a half position.", free: false },
      { slug: "ch9-active-bear", title: "Active funds in a bear market", desc: "Staggered DCA only when time and space align; swing a half position to lower cost.", free: false },
      { slug: "ch10-highdiv", title: "High-Dividend Basics: SOEs / Banks / Utilities", desc: "What yield is, why these three, buy when richer, sell when compressed, pair with DCA & grid.", free: true },
      { slug: "ch11-etf-basics", title: "ETF & Index Fund Basics", desc: "Index fund vs ETF, four families, how to pick (fees / error / scale / liquidity).", free: false },
      { slug: "ch12-grid-trading", title: "ETF Grid Trading Basics", desc: "Compound the small in choppy markets: band & rungs, stop below, clear above, complement DCA.", free: false },
      { slug: "ch13-gold-macro", title: "Gold & Fed Macro Basics", desc: "Real rates price gold; how FOMC & dot plot move gold & equities; how to track macro.", free: false },
      { slug: "ch14-bond-bull", title: "Bond funds in a bull market", desc: "Buy in one shot when below historical monthly average; scale out in thirds.", free: false },
      { slug: "ch15-bond-shake", title: "Bond funds in a ranging market", desc: "Buy on drawdowns, widen the profit tolerance, keep ≥1/2 position.", free: false },
      { slug: "ch16-cycle-why", title: "Why we insist on cycle timing", desc: "Institutions earn fees; we earn upside & dividends — and A-shares range.", free: false },
      { slug: "ch17-index-fund", title: "How to pick a quality index fund", desc: "Two rules: listed 5+ years, repeatedly makes new highs.", free: false },
      { slug: "ch18-index-shake", title: "Index funds in a ranging market", desc: "Buy pullbacks for swing gains; tiered entries by MA, exits by deviation.", free: false },
      { slug: "ch19-index-bear", title: "Index funds in a bear market", desc: "Back to valuation: build below PE 30%, scale out as PE climbs.", free: false },
      { slug: "ch20-index-bull", title: "Index funds in a bull market", desc: "Hold with the trend + trailing stop: build above MA, add on pullbacks that hold, scale out by drawdown from the high.", free: false },
      { slug: "ch20-undervalued", title: "Undervalued Stock Screening Basics", desc: 'What "undervalued" means, PE/PB percentile & PEG, three screening conditions, value traps.', free: false },
      { slug: "ch21-long-short", title: "Long vs Short Basics", desc: "Long buys then sells for a rise; short sells then buys for a fall; a 4-step account opening guide; A-share short tools and the ¥500k barrier.", free: false },
      { slug: "ch22-leading-stocks", title: "Leading-Stock Basics", desc: "Why leaders are steadier, three leader types, emotion/chips/narrative triad, dragon-finding rules, pair with DCA & grid.", free: false },
      { slug: "ch23-10w-finance", title: "How to Invest ¥100k: the 5-3-2 Rule", desc: "Protect the first pot: 50% anchor, 30% arbitrage, 20% DCA — with fixed-income landmines and a retail toolkit.", free: false },
      { slug: "ch24-fund-types", title: "Buy/sell playbook for 4 fund types: sector / active / bond / index", desc: "Explains the differences and gives each a buy/sell discipline with concrete numbers.", free: true }
    ]
  };
  const kb = {
    name: "Stock Knowledge 101",
    en: "股票知识小课堂",
    desc: "10 consolidated lessons: candlesticks, trend, volume-price, MAs, indicators, financials, valuation, dividends, position & risk.",
    chapters: [
      { slug: "K01", title: "Candlesticks fully illustrated", desc: "Candlesticks · one candle = open/high/low/close; bullish/bearish, body/shadows, engulfing, doji, hammer, stars.", free: true },
      { slug: "K02", title: "Trend lines, channels, support & resistance", desc: "Trend · draw an up trend line, use channels, locate support & resistance.", free: true },
      { slug: "K03", title: "Volume and the price-volume relationship", desc: "Volume-Price · what volume is, how price and volume confirm, divergence as early warning.", free: true },
      { slug: "K04", title: "Moving averages: bullish/bearish alignment", desc: "Moving Averages · MA(N), bullish/bearish alignment, golden/death cross in practice.", free: true },
      { slug: "K05", title: "MACD in depth: DIF, DEA and bars", desc: "Indicators · MACD DIF/DEA/bars, crosses & divergence, DMI and volume charts.", free: true },
      { slug: "K06", title: "Advanced indicators: RSI, KDJ, BOLL & combos", desc: "Indicators · RSI, KDJ, BOLL, and how to combine several indicators.", free: true },
      { slug: "K07", title: "Financial statements: income & balance sheet", desc: "Fundamentals · three statements overview, reading income & balance sheet.", free: true },
      { slug: "K08", title: "Cash flow, ROE and growth", desc: "Fundamentals · cash flow, ROE & DuPont, growth & quality metrics.", free: true },
      { slug: "K09", title: "Valuation: PE, PB, PEG and DCF", desc: "Valuation · PE, PB/PS cross-sectional, plain-language PEG and DCF.", free: true },
      { slug: "K10", title: "Dividends, position sizing and stop-loss", desc: "Risk · dividend yield & buybacks, position sizing, stop-loss & pitfalls.", free: true }
    ]
  };
  const kbMap = Object.fromEntries(kb.chapters.map((c) => [c.slug, c]));
  const kbGroups = [
    { title: "① Technical basics: Chart · Trend · Volume", en: "技术面入门", items: ["K01", "K02", "K03"] },
    { title: "② Indicators: MAs · Momentum · Combos", en: "技术面指标", items: ["K04", "K05", "K06"] },
    { title: "③ Fundamentals: reading the statements", en: "基本面", items: ["K07", "K08"] },
    { title: "④ Valuation · Dividends · Position · Risk", en: "估值·风控", items: ["K09", "K10"] }
  ];
  const courseMap = Object.fromEntries(course.chapters.map((c) => [c.slug, c]));
  const courseGroups = [
    { title: "A · Mindset & Method", en: "入门与方法论", desc: 'Build a "respond, do not predict" DCA framework and understand why A-shares demand cycle timing.', items: ["ch1-intro", "ch2-four-step", "ch3-pick-fund", "ch16-cycle-why"] },
    { title: "B · 4 Fund Types × Market Cycle", en: "四类基金·各周期", desc: "Sector / active / bond / index — each with buy & sell discipline for bull · ranging · bear markets.", items: ["ch4-position", "ch5-sector", "ch6-active", "ch7-bond", "ch8-index", "ch9-active-bear", "ch10-active-bull", "ch11-etf-basics", "ch17-index-fund", "ch18-index-shake", "ch19-index-bear", "ch20-index-bull", "ch14-bond-bull", "ch15-bond-shake"] },
    { title: "C · Specialties & Tools", en: "特色品种与工具", desc: "High-dividend, ETF grid, gold & macro — extra tools for the kit.", items: ["ch10-highdiv", "ch12-grid-trading", "ch13-gold-macro"] },
    { title: "D · Stock Picking", en: "选股实战", desc: "From undervalued screening and shorting to leading stocks.", items: ["ch20-undervalued", "ch21-long-short", "ch22-leading-stocks"] },
    { title: "E · Portfolio", en: "综合配置", desc: "Assemble everything into one executable personal plan.", items: ["ch23-10w-finance", "ch24-fund-types"] }
  ];
  const zsxqUrl = "https://wx.zsxq.com/group/48882485424288/topic/14425514214418582";
  const intelMods = /* #__PURE__ */ Object.assign({"../blog/intel-20261224.md": __vite_glob_0_0});
  const intel = Object.entries(intelMods).map(([key, mod]) => {
    const slug = key.split("/").pop().replace(".md", "");
    return {
      href: base + "blog/" + slug,
      title: mod.frontmatter?.title ?? slug,
      date: mod.frontmatter?.pubDate ?? ""
    };
  }).sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  const weeklyMods = /* #__PURE__ */ Object.assign({});
  const weekly = Object.entries(weeklyMods).map(([key, mod]) => {
    const slug = key.split("/").pop().replace(".md", "");
    return {
      href: base + "en/blog/" + slug,
      title: mod.frontmatter?.title ?? slug,
      date: mod.frontmatter?.pubDate ?? ""
    };
  }).sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  return renderTemplate(_a || (_a = __template([`<html lang="en"> <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light dark"><script>
      (function () {
        try {
          var t = localStorage.getItem('theme');
          if (t !== 'light' && t !== 'dark') {
            t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
          }
          document.documentElement.setAttribute('data-theme', t);
        } catch (e) {}
      })();
    </script><title>Market Notes · Fund DCA · Dynamic Stock Picker</title><meta name="description" content="Market Notes: a fund-DCA column + a dynamic stock picker that judges the cycle and suggests position & DCA.">`, "</head> <body> ", ' <main> <section class="hero"> <p class="kicker">✦ Fund DCA · Dynamic Picker · Cycle Timing</p> <h1>Market Notes</h1> ', ' <p class="hero-sub">Turning a complex market into DCA and stock-picking steps you can actually follow.<br>For learning and fun — not investment advice.</p> <a class="hero-cta"', '>📚 The Column</a> <a class="hero-cta alt"', '>📈 Dynamic Picker</a> </section> <section class="banner"> <span>The column has ', " chapters, the</span> <span>Knowledge 101 has ", " lessons:</span> <a", ">first 4 free</a> · <a", ">rest by tip ☕️</a> · <a", '>Dynamic Picker (sub)</a> </section> <section class="path"> <h2>🧭 Suggested learning order</h2> <ol class="path-steps"> <li><b>Foundation</b>: read "Stock Knowledge 101" ①→②→③→④ to build basic chart & statement vocabulary.</li> <li><b>System</b>: enter "Fund Strategy" modules A→B→C for the four-step DCA and per-cycle playbooks.</li> <li><b>Stocks</b>: module D stock picking + module E portfolio — turn the method into your own plan.</li> <li><b>Tool</b>: pair with the "Dynamic Picker" to auto-judge cycle & position (subscription).</li> </ol> </section> <section class="series-block"> <h2>🩹 Field notes from real trades <span class="en">实盘手记</span></h2> <p class="series-desc">Rules are paid for with mistakes. Two new series: the pitfalls first, then the rulebook they produced.</p> <ul class="post-list"> <li> <a', '> <span class="ch-no">01</span>\nField Notes (1): The Mistakes That Became My Rules\n<span class="badge free">free</span> </a> <div class="date">Eight real pitfalls from Aug–Nov 2026 — distorted 52-week highs, cross-border ETF premiums, bond-fund ranking traps, an over-absolute no-chasing ban — each with the rule that replaced it.</div> </li> <li> <a', '> <span class="ch-no">02</span>\nField Notes (2): I Backtested My Own Stock-Picking List\n<span class="badge free">free</span> </a> <div class="date">251 historical top-pick signals audited: 20% win rate, 82% stop-loss hit rate, and the ranked top-3 list lost to picking 3 names at random. Four root causes and three fixes now live.</div> </li> <li> <a', '> <span class="ch-no">03</span>\nQuant Buy/Sell Notes (1): Turn Discipline into Executable Rules\n<span class="badge free">free</span> </a> <div class="date">Thresholds, P1/P2/P3 tiers, grids and the DCA matrix, with a live signal example. Revised 2026-12-01: the absolute no-chasing ban is gone.</div> </li> </ul> </section> <section class="series-block"> <h2>📡 Daily market intel <span class="en">每日市场情报</span></h2> <p class="series-desc">Published after each trading day in Chinese: shareholder perks, state-team ETF inflows, dividend calendar, IC futures basis and dividend-index yields. A bilingual weekly summary lands every Saturday.</p> ', " ", ` </section> <section class="zsxq-cta"> <h2>🪐 Want a more systematic companion?</h2> <p>Join the Knowledge Planet 「<b>投机者的自我修养 / A Speculator's Self-Cultivation</b>」: in-depth Chan Theory series + weekly position scan across 126 tickers + methodology Q&amp;A + trade-rationale reviews + quarterly live streams. We don't forecast — we work on position sense, odds and discipline. Readers with blog code <b>gushi2026ch</b> get <b>50% off</b>.</p> <p class="price"><span>Early-bird <b>¥99/yr</b></span><span>Standard <b>¥199/yr</b> (~¥0.54/day)</span></p> <a class="btn"`, ' target="_blank" rel="noopener">🪐 Join the Planet</a> </section> <section class="series-block"> <h2>', ' <span class="en">', '</span></h2> <p class="series-desc">', "</p> ", ' </section> <section class="series-block"> <h2>', ' <span class="en">', '</span></h2> <p class="series-desc">', "</p> ", ' </section> <p class="foot-note">⚠️ Everything here is for learning and fun only — not investment, financial or trading advice. Markets are risky; decide carefully.</p> </main> <footer>© 2026 Market Notes · Hosted on GitHub Pages</footer>  </body> </html>'])), renderHead(), renderComponent($$result, "SiteHeader", $$SiteHeader, { "lang": "en", "altLang": "中文", "altHref": "/" }), renderComponent($$result, "TodayBadge", $$TodayBadge, { "lang": "en" }), addAttribute(`${base}course`, "href"), addAttribute(`${base}selector`, "href"), course.chapters.length, kb.chapters.length, addAttribute(`${base}course`, "href"), addAttribute(`${base}course`, "href"), addAttribute(`${base}selector`, "href"), addAttribute(`${base}blog/p1-pitfalls`, "href"), addAttribute(`${base}blog/p2-backtest-audit`, "href"), addAttribute(`${base}blog/q1-buy-sell-system`, "href"), intel.length > 0 ? renderTemplate`<ul class="post-list"> <li> <a${addAttribute(intel[0].href, "href")}>${intel[0].title}</a> <div class="date">${intel[0].date} · <a${addAttribute(`${base}blog/intel/`, "href")}>All ${intel.length} issues →</a></div> </li> </ul>` : renderTemplate`<p class="series-desc">No issue yet — published after each trading day.</p>`, weekly.length > 0 && renderTemplate`<p class="series-desc">📊 Weekly summary: <a${addAttribute(weekly[0].href, "href")}>${weekly[0].title}</a> · ${weekly[0].date}</p>`, addAttribute(zsxqUrl, "href"), kb.name, kb.en, kb.desc, kbGroups.map((g) => renderTemplate`<div class="module"> <h3 class="module-h">${g.title} <span class="en">${g.en}</span></h3> <ul class="post-list"> ${g.items.map((slug) => {
    const c = kbMap[slug];
    return renderTemplate`<li> <a${addAttribute(`${base}blog/${c.slug}`, "href")}> <span class="ch-no">${slug.slice(2)}</span> ${c.title} <span class="badge free">free</span> </a> <div class="date">${c.desc}</div> </li>`;
  })} </ul> </div>`), course.name, course.en, course.desc, courseGroups.map((g) => renderTemplate`<div class="module"> <h3 class="module-h">${g.title}</h3> ${g.desc && renderTemplate`<p class="module-desc">${g.desc}</p>`} <ul class="post-list"> ${g.items.map((slug, i) => {
    const c = courseMap[slug];
    return renderTemplate`<li> <a${addAttribute(`${base}blog/${c.slug}`, "href")}> <span class="ch-no">${(i + 1).toString().padStart(2, "0")}</span> ${c.title} ${c.free ? renderTemplate`<span class="badge free">free</span>` : renderTemplate`<span class="badge paid">☕️ tip</span>`} </a> <div class="date">${c.desc}</div> </li>`;
  })} </ul> </div>`));
}, "/Users/hangkai/WorkBuddy/Claw/stock-blog/src/pages/en/index.astro", void 0);
const $$file = "/Users/hangkai/WorkBuddy/Claw/stock-blog/src/pages/en/index.astro";
const $$url = "/stock-blog/en";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
