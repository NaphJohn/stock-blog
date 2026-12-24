import { _ as __vite_glob_0_0 } from '../../../chunks/intel-20261224_wq0G2esx.mjs';
import { c as createComponent, a as renderTemplate, d as addAttribute, r as renderComponent, f as renderHead } from '../../../chunks/astro/server_CYDbQRlG.mjs';
import 'piccolore';
import { $ as $$SiteHeader } from '../../../chunks/SiteHeader_C6uU8gi9.mjs';
/* empty css                                       */
export { renderers } from '../../../renderers.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Index = createComponent(($$result, $$props, $$slots) => {
  const base = "/stock-blog/";
  const intelMods = /* #__PURE__ */ Object.assign({"../../../blog/intel-20261224.md": __vite_glob_0_0});
  const intel = Object.entries(intelMods).map(([key, mod]) => {
    const slug = key.split("/").pop().replace(".md", "");
    return {
      href: base + "blog/" + slug,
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
    </script><title>Daily Market Intel · All `, ' Issues</title><meta name="description" content="Archive of daily market intel (Chinese): shareholder perks, state-team ETF inflows, dividend calendar, IC futures basis and dividend-index yields.">', "</head> <body> ", " <main> <h1>Daily Market Intel · All ", ' Issues</h1> <p class="series-tag">A continuously updated series, published after each trading day <b>in Chinese</b>. Five fixed sections: shareholder perk announcements, state-team ETF net inflows, the dividend and ex-dividend calendar, IC futures basis, and dividend-index yields. Event-driven sections say so explicitly when there is nothing new. A bilingual weekly summary is published every Saturday.</p> <ul class="post-list"> ', ' </ul> <p class="foot-note">⚠️ Everything here is for learning and fun only — not investment, financial or trading advice. Markets are risky; decide carefully.</p> </main> <footer>© 2026 Market Notes · Hosted on GitHub Pages</footer> </body></html>'])), intel.length, renderHead(), renderComponent($$result, "SiteHeader", $$SiteHeader, { "lang": "en", "altLang": "中文", "altHref": "/blog/intel/" }), intel.length, intel.map((p) => renderTemplate`<li><a${addAttribute(p.href, "href")}>${p.title}</a><div class="date">${p.date}</div></li>`));
}, "/Users/hangkai/WorkBuddy/Claw/stock-blog/src/pages/en/blog/intel/index.astro", void 0);
const $$file = "/Users/hangkai/WorkBuddy/Claw/stock-blog/src/pages/en/blog/intel/index.astro";
const $$url = "/stock-blog/en/blog/intel";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
