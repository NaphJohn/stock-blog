import { b as createAstro, c as createComponent, a as renderTemplate, d as addAttribute, m as maybeRenderHead } from './astro/server_CYDbQRlG.mjs';
import 'piccolore';
import 'clsx';
/* empty css                         */

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro("https://naphjohn.github.io");
const $$TodayBadge = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$TodayBadge;
  const { lang = "zh" } = Astro2.props;
  const terms = [
    // 2026
    { zh: "\u5C0F\u5BD2", en: "Minor Cold", date: "2026-01-05" },
    { zh: "\u5927\u5BD2", en: "Major Cold", date: "2026-01-20" },
    { zh: "\u7ACB\u6625", en: "Start of Spring", date: "2026-02-04" },
    { zh: "\u96E8\u6C34", en: "Rain Water", date: "2026-02-18" },
    { zh: "\u60CA\u86F0", en: "Awakening of Insects", date: "2026-03-05" },
    { zh: "\u6625\u5206", en: "Spring Equinox", date: "2026-03-20" },
    { zh: "\u6E05\u660E", en: "Pure Brightness", date: "2026-04-05" },
    { zh: "\u8C37\u96E8", en: "Grain Rain", date: "2026-04-20" },
    { zh: "\u7ACB\u590F", en: "Start of Summer", date: "2026-05-05" },
    { zh: "\u5C0F\u6EE1", en: "Grain Full", date: "2026-05-21" },
    { zh: "\u8292\u79CD", en: "Grain in Ear", date: "2026-06-05" },
    { zh: "\u590F\u81F3", en: "Summer Solstice", date: "2026-06-21" },
    { zh: "\u5C0F\u6691", en: "Minor Heat", date: "2026-07-07" },
    { zh: "\u5927\u6691", en: "Major Heat", date: "2026-07-23" },
    { zh: "\u7ACB\u79CB", en: "Start of Autumn", date: "2026-08-07" },
    { zh: "\u5904\u6691", en: "End of Heat", date: "2026-08-23" },
    { zh: "\u767D\u9732", en: "White Dew", date: "2026-09-07" },
    { zh: "\u79CB\u5206", en: "Autumn Equinox", date: "2026-09-23" },
    { zh: "\u5BD2\u9732", en: "Cold Dew", date: "2026-10-08" },
    { zh: "\u971C\u964D", en: "Frost's Descent", date: "2026-10-23" },
    { zh: "\u7ACB\u51AC", en: "Start of Winter", date: "2026-11-07" },
    { zh: "\u5C0F\u96EA", en: "Minor Snow", date: "2026-11-22" },
    { zh: "\u5927\u96EA", en: "Major Snow", date: "2026-12-07" },
    { zh: "\u51AC\u81F3", en: "Winter Solstice", date: "2026-12-22" },
    // 2027
    { zh: "\u5C0F\u5BD2", en: "Minor Cold", date: "2027-01-05" },
    { zh: "\u5927\u5BD2", en: "Major Cold", date: "2027-01-20" },
    { zh: "\u7ACB\u6625", en: "Start of Spring", date: "2027-02-04" },
    { zh: "\u96E8\u6C34", en: "Rain Water", date: "2027-02-19" },
    { zh: "\u60CA\u86F0", en: "Awakening of Insects", date: "2027-03-06" },
    { zh: "\u6625\u5206", en: "Spring Equinox", date: "2027-03-21" },
    { zh: "\u6E05\u660E", en: "Pure Brightness", date: "2027-04-05" },
    { zh: "\u8C37\u96E8", en: "Grain Rain", date: "2027-04-20" },
    { zh: "\u7ACB\u590F", en: "Start of Summer", date: "2027-05-06" },
    { zh: "\u5C0F\u6EE1", en: "Grain Full", date: "2027-05-21" },
    { zh: "\u8292\u79CD", en: "Grain in Ear", date: "2027-06-06" },
    { zh: "\u590F\u81F3", en: "Summer Solstice", date: "2027-06-21" },
    { zh: "\u5C0F\u6691", en: "Minor Heat", date: "2027-07-07" },
    { zh: "\u5927\u6691", en: "Major Heat", date: "2027-07-23" },
    { zh: "\u7ACB\u79CB", en: "Start of Autumn", date: "2027-08-08" },
    { zh: "\u5904\u6691", en: "End of Heat", date: "2027-08-23" },
    { zh: "\u767D\u9732", en: "White Dew", date: "2027-09-08" },
    { zh: "\u79CB\u5206", en: "Autumn Equinox", date: "2027-09-23" },
    { zh: "\u5BD2\u9732", en: "Cold Dew", date: "2027-10-08" },
    { zh: "\u971C\u964D", en: "Frost's Descent", date: "2027-10-23" },
    { zh: "\u7ACB\u51AC", en: "Start of Winter", date: "2027-11-07" },
    { zh: "\u5C0F\u96EA", en: "Minor Snow", date: "2027-11-22" },
    { zh: "\u5927\u96EA", en: "Major Snow", date: "2027-12-07" },
    { zh: "\u51AC\u81F3", en: "Winter Solstice", date: "2027-12-22" }
  ];
  function getTerm(dateStr2) {
    let current = terms[0];
    for (const t of terms) {
      if (dateStr2 >= t.date) current = t;
      else break;
    }
    return current;
  }
  const now = /* @__PURE__ */ new Date();
  const dateStr = now.toISOString().slice(0, 10);
  const term = getTerm(dateStr);
  const label = lang === "en" ? "Today" : "\u4ECA\u65E5";
  const termName = lang === "en" ? term.en : term.zh;
  const dateText = now.toLocaleDateString(lang === "en" ? "en-US" : "zh-CN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  const staticText = `${label} \xB7 ${termName} \xB7 ${dateText}`;
  return renderTemplate(_a || (_a = __template(["", '<div class="today-badge"', ' aria-live="polite" data-astro-cid-qcvnhlz6> <span class="term-dot" aria-hidden="true" data-astro-cid-qcvnhlz6></span> <span class="today-content" data-astro-cid-qcvnhlz6>', `</span> </div> <script>
(function () {
  var solarTerms = [
    // 2026
    { zh: '\u5C0F\u5BD2', en: 'Minor Cold', date: '2026-01-05' },
    { zh: '\u5927\u5BD2', en: 'Major Cold', date: '2026-01-20' },
    { zh: '\u7ACB\u6625', en: 'Start of Spring', date: '2026-02-04' },
    { zh: '\u96E8\u6C34', en: 'Rain Water', date: '2026-02-18' },
    { zh: '\u60CA\u86F0', en: 'Awakening of Insects', date: '2026-03-05' },
    { zh: '\u6625\u5206', en: 'Spring Equinox', date: '2026-03-20' },
    { zh: '\u6E05\u660E', en: 'Pure Brightness', date: '2026-04-05' },
    { zh: '\u8C37\u96E8', en: 'Grain Rain', date: '2026-04-20' },
    { zh: '\u7ACB\u590F', en: 'Start of Summer', date: '2026-05-05' },
    { zh: '\u5C0F\u6EE1', en: 'Grain Full', date: '2026-05-21' },
    { zh: '\u8292\u79CD', en: 'Grain in Ear', date: '2026-06-05' },
    { zh: '\u590F\u81F3', en: 'Summer Solstice', date: '2026-06-21' },
    { zh: '\u5C0F\u6691', en: 'Minor Heat', date: '2026-07-07' },
    { zh: '\u5927\u6691', en: 'Major Heat', date: '2026-07-23' },
    { zh: '\u7ACB\u79CB', en: 'Start of Autumn', date: '2026-08-07' },
    { zh: '\u5904\u6691', en: 'End of Heat', date: '2026-08-23' },
    { zh: '\u767D\u9732', en: 'White Dew', date: '2026-09-07' },
    { zh: '\u79CB\u5206', en: 'Autumn Equinox', date: '2026-09-23' },
    { zh: '\u5BD2\u9732', en: 'Cold Dew', date: '2026-10-08' },
    { zh: '\u971C\u964D', en: "Frost's Descent", date: '2026-10-23' },
    { zh: '\u7ACB\u51AC', en: 'Start of Winter', date: '2026-11-07' },
    { zh: '\u5C0F\u96EA', en: 'Minor Snow', date: '2026-11-22' },
    { zh: '\u5927\u96EA', en: 'Major Snow', date: '2026-12-07' },
    { zh: '\u51AC\u81F3', en: 'Winter Solstice', date: '2026-12-22' },
    // 2027
    { zh: '\u5C0F\u5BD2', en: 'Minor Cold', date: '2027-01-05' },
    { zh: '\u5927\u5BD2', en: 'Major Cold', date: '2027-01-20' },
    { zh: '\u7ACB\u6625', en: 'Start of Spring', date: '2027-02-04' },
    { zh: '\u96E8\u6C34', en: 'Rain Water', date: '2027-02-19' },
    { zh: '\u60CA\u86F0', en: 'Awakening of Insects', date: '2027-03-06' },
    { zh: '\u6625\u5206', en: 'Spring Equinox', date: '2027-03-21' },
    { zh: '\u6E05\u660E', en: 'Pure Brightness', date: '2027-04-05' },
    { zh: '\u8C37\u96E8', en: 'Grain Rain', date: '2027-04-20' },
    { zh: '\u7ACB\u590F', en: 'Start of Summer', date: '2027-05-06' },
    { zh: '\u5C0F\u6EE1', en: 'Grain Full', date: '2027-05-21' },
    { zh: '\u8292\u79CD', en: 'Grain in Ear', date: '2027-06-06' },
    { zh: '\u590F\u81F3', en: 'Summer Solstice', date: '2027-06-21' },
    { zh: '\u5C0F\u6691', en: 'Minor Heat', date: '2027-07-07' },
    { zh: '\u5927\u6691', en: 'Major Heat', date: '2027-07-23' },
    { zh: '\u7ACB\u79CB', en: 'Start of Autumn', date: '2027-08-08' },
    { zh: '\u5904\u6691', en: 'End of Heat', date: '2027-08-23' },
    { zh: '\u767D\u9732', en: 'White Dew', date: '2027-09-08' },
    { zh: '\u79CB\u5206', en: 'Autumn Equinox', date: '2027-09-23' },
    { zh: '\u5BD2\u9732', en: 'Cold Dew', date: '2027-10-08' },
    { zh: '\u971C\u964D', en: "Frost's Descent", date: '2027-10-23' },
    { zh: '\u7ACB\u51AC', en: 'Start of Winter', date: '2027-11-07' },
    { zh: '\u5C0F\u96EA', en: 'Minor Snow', date: '2027-11-22' },
    { zh: '\u5927\u96EA', en: 'Major Snow', date: '2027-12-07' },
    { zh: '\u51AC\u81F3', en: 'Winter Solstice', date: '2027-12-22' }
  ];

  function getCurrentTerm(dateStr) {
    var current = solarTerms[0];
    for (var i = 0; i < solarTerms.length; i++) {
      if (dateStr >= solarTerms[i].date) {
        current = solarTerms[i];
      } else {
        break;
      }
    }
    return current;
  }

  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function isoDate(d) {
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function fmtDate(d, lang) {
    if (lang === 'en') {
      return d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    }
    return d.toLocaleDateString('zh-CN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }

  var badge = document.querySelector('.today-badge');
  if (!badge) return;
  var lang = badge.dataset.lang || document.documentElement.lang || 'zh';
  var today = new Date();
  var term = getCurrentTerm(isoDate(today));
  var label = lang === 'en' ? 'Today' : '\u4ECA\u65E5';
  var termName = lang === 'en' ? term.en : term.zh;
  var text = label + ' \xB7 ' + termName + ' \xB7 ' + fmtDate(today, lang);
  var content = badge.querySelector('.today-content');
  if (content) content.textContent = text;
})();
<\/script> `])), maybeRenderHead(), addAttribute(lang, "data-lang"), staticText);
}, "/Users/hangkai/WorkBuddy/Claw/stock-blog/src/components/TodayBadge.astro", void 0);

export { $$TodayBadge as $ };
