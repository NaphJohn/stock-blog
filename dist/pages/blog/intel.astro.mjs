import { _ as __vite_glob_0_0 } from '../../chunks/intel-20261224_wq0G2esx.mjs';
import { c as createComponent, a as renderTemplate, d as addAttribute, r as renderComponent, f as renderHead } from '../../chunks/astro/server_CYDbQRlG.mjs';
import 'piccolore';
import { $ as $$SiteHeader } from '../../chunks/SiteHeader_C6uU8gi9.mjs';
/* empty css                                    */
export { renderers } from '../../renderers.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Index = createComponent(($$result, $$props, $$slots) => {
  const base = "/stock-blog/";
  const intelMods = /* #__PURE__ */ Object.assign({"../intel-20261224.md": __vite_glob_0_0});
  const intel = Object.entries(intelMods).map(([key, mod]) => {
    const slug = key.split("/").pop().replace(".md", "");
    return {
      href: base + "blog/" + slug,
      title: mod.frontmatter?.title ?? slug,
      date: mod.frontmatter?.pubDate ?? ""
    };
  }).sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  return renderTemplate(_a || (_a = __template(['<html lang="zh"', `> <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light dark"><script>
      (function () {
        try {
          var t = localStorage.getItem('theme');
          if (t !== 'light' && t !== 'dark') {
            t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
          }
          document.documentElement.setAttribute('data-theme', t);
        } catch (e) {}
      })();
    </script><title>每日市场情报 · 全部 `, ' 期</title><meta name="description" content="每日市场情报归档：股东福利、国家队 ETF 净流入、近期分红日历、IC 贴水测算、红利指数股息率，每交易日一篇合刊。">', "</head> <body> ", " <main> <h1>每日市场情报 · 全部 ", ' 期</h1> <p class="series-tag">系列 · 共 ', ' 篇（持续更新）。每交易日盘后一篇合刊，固定跟踪五个板块：股东福利公告、国家队 ETF 净流入、近期分红与除权除息日历、IC 贴水测算、红利指数股息率。事件驱动板块当日无新增时明确标注，不凑数、不推测。每周六另有一篇中英双版周总结。</p> <ul class="post-list"> ', ' </ul> <p class="foot-note">⚠️ 本站所有内容仅供学习与娱乐，不构成任何投资、理财或交易建议。市场有风险，决策需谨慎。</p> </main> <footer>© 2026 股市笔记 · 托管于 GitHub Pages</footer> </body></html>'])), addAttribute(`--bg-url:url('${base}24solar-bg.png')`, "style"), intel.length, renderHead(), renderComponent($$result, "SiteHeader", $$SiteHeader, { "lang": "zh", "altLang": "English", "altHref": "/en/blog/intel/" }), intel.length, intel.length, intel.map((p) => renderTemplate`<li><a${addAttribute(p.href, "href")}>${p.title}</a><div class="date">${p.date}</div></li>`));
}, "/Users/hangkai/WorkBuddy/Claw/stock-blog/src/pages/blog/intel/index.astro", void 0);
const $$file = "/Users/hangkai/WorkBuddy/Claw/stock-blog/src/pages/blog/intel/index.astro";
const $$url = "/stock-blog/blog/intel";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
