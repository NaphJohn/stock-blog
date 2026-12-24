import { b as createAstro, c as createComponent, a as renderTemplate, d as addAttribute, e as renderSlot, r as renderComponent, f as renderHead } from './astro/server_CYDbQRlG.mjs';
import 'piccolore';
import { $ as $$SiteHeader } from './SiteHeader_C6uU8gi9.mjs';
/* empty css                       */

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro("https://naphjohn.github.io");
const $$BlogPost = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$BlogPost;
  const frontmatter = Astro2.props.frontmatter ?? Astro2.props;
  const {
    title,
    description,
    pubDate,
    series,
    altLang,
    altHref,
    free,
    lang = "zh"
  } = frontmatter;
  const base = "/stock-blog/";
  const giscusLang = lang === "zh" ? "zh-CN" : "en";
  const allMd = [
    ...await Astro2.glob(/* #__PURE__ */ Object.assign({"../pages/blog/K01.md": () => import('./K01_Cxt_jKJ1.mjs').then(n => n._),"../pages/blog/K02.md": () => import('./K02_DhN-bdjU.mjs').then(n => n._),"../pages/blog/K03.md": () => import('./K03_BmjR34Uj.mjs').then(n => n._),"../pages/blog/K04.md": () => import('./K04_BtQXp-BO.mjs').then(n => n._),"../pages/blog/K05.md": () => import('./K05_Cl_VW8Dv.mjs').then(n => n._),"../pages/blog/K06.md": () => import('./K06_Dltkrp7Z.mjs').then(n => n._),"../pages/blog/K07.md": () => import('./K07_9MRbH3XF.mjs').then(n => n._),"../pages/blog/K08.md": () => import('./K08_DQ3b_X7h.mjs').then(n => n._),"../pages/blog/K09.md": () => import('./K09_BhYJ4-gk.mjs').then(n => n._),"../pages/blog/K10.md": () => import('./K10_D3hwqgVH.mjs').then(n => n._),"../pages/blog/ch1-intro.md": () => import('./ch1-intro_BgjQcLmc.mjs').then(n => n._),"../pages/blog/ch10-active-bull.md": () => import('./ch10-active-bull_DfMVXboW.mjs').then(n => n._),"../pages/blog/ch10-highdiv.md": () => import('./ch10-highdiv_D7C0P2-A.mjs').then(n => n._),"../pages/blog/ch11-etf-basics.md": () => import('./ch11-etf-basics_CWnTA2Of.mjs').then(n => n._),"../pages/blog/ch12-grid-trading.md": () => import('./ch12-grid-trading_CqCZLumB.mjs').then(n => n._),"../pages/blog/ch13-gold-macro.md": () => import('./ch13-gold-macro_DgDVVnoV.mjs').then(n => n._),"../pages/blog/ch14-bond-bull.md": () => import('./ch14-bond-bull_CGHh-Scu.mjs').then(n => n._),"../pages/blog/ch15-bond-shake.md": () => import('./ch15-bond-shake_CGFiEoAi.mjs').then(n => n._),"../pages/blog/ch16-cycle-why.md": () => import('./ch16-cycle-why_B7d3d7Tq.mjs').then(n => n._),"../pages/blog/ch17-index-fund.md": () => import('./ch17-index-fund_z5duKfZj.mjs').then(n => n._),"../pages/blog/ch18-index-shake.md": () => import('./ch18-index-shake_HaAOnNyv.mjs').then(n => n._),"../pages/blog/ch19-index-bear.md": () => import('./ch19-index-bear_CWPkBTtc.mjs').then(n => n._),"../pages/blog/ch2-four-step.md": () => import('./ch2-four-step_Bnu-PlyV.mjs').then(n => n._),"../pages/blog/ch20-index-bull.md": () => import('./ch20-index-bull_CnZYZ9QZ.mjs').then(n => n._),"../pages/blog/ch20-undervalued.md": () => import('./ch20-undervalued_CO6_ogxr.mjs').then(n => n._),"../pages/blog/ch21-long-short.md": () => import('./ch21-long-short_Ce9pOrdz.mjs').then(n => n._),"../pages/blog/ch22-leading-stocks.md": () => import('./ch22-leading-stocks_Di_giQap.mjs').then(n => n._),"../pages/blog/ch23-10w-finance.md": () => import('./ch23-10w-finance_Cv4gA0nC.mjs').then(n => n._),"../pages/blog/ch24-fund-types.md": () => import('./ch24-fund-types_j7pVU2k8.mjs').then(n => n._),"../pages/blog/ch3-pick-fund.md": () => import('./ch3-pick-fund_vPb-mRMM.mjs').then(n => n._),"../pages/blog/ch4-position.md": () => import('./ch4-position_BvCVA5Uw.mjs').then(n => n._),"../pages/blog/ch5-sector.md": () => import('./ch5-sector_DUSKpY5T.mjs').then(n => n._),"../pages/blog/ch6-active.md": () => import('./ch6-active_f6Y73-ie.mjs').then(n => n._),"../pages/blog/ch7-bond.md": () => import('./ch7-bond_vTVsrtfz.mjs').then(n => n._),"../pages/blog/ch8-index.md": () => import('./ch8-index_C9im9H5d.mjs').then(n => n._),"../pages/blog/ch9-active-bear.md": () => import('./ch9-active-bear_Ex_UzE4b.mjs').then(n => n._),"../pages/blog/guide-indicators-101.md": () => import('./guide-indicators-101_DFIRxIly.mjs').then(n => n._),"../pages/blog/guide-pick-indicators.md": () => import('./guide-pick-indicators_DWqKpIMH.mjs').then(n => n._),"../pages/blog/intel-20261224.md": () => import('./intel-20261224_wq0G2esx.mjs').then(n => n._),"../pages/blog/p1-pitfalls.md": () => import('./p1-pitfalls_D0ls5qlk.mjs').then(n => n._),"../pages/blog/p2-backtest-audit.md": () => import('./p2-backtest-audit_B8RXmgn3.mjs').then(n => n._),"../pages/blog/q1-buy-sell-system.md": () => import('./q1-buy-sell-system_BRlKGmIV.mjs').then(n => n._)}), () => "../pages/blog/*.md"),
    ...await Astro2.glob(/* #__PURE__ */ Object.assign({"../pages/en/blog/K01.md": () => import('./K01_K9EGt9v-.mjs').then(n => n._),"../pages/en/blog/K02.md": () => import('./K02_Cq2E2E8w.mjs').then(n => n._),"../pages/en/blog/K03.md": () => import('./K03_DJoQYugG.mjs').then(n => n._),"../pages/en/blog/K04.md": () => import('./K04_BdFzLZu6.mjs').then(n => n._),"../pages/en/blog/K05.md": () => import('./K05_BXBTDVVw.mjs').then(n => n._),"../pages/en/blog/K06.md": () => import('./K06_BgdsIGdh.mjs').then(n => n._),"../pages/en/blog/K07.md": () => import('./K07_Cu4VWgXe.mjs').then(n => n._),"../pages/en/blog/K08.md": () => import('./K08_GhLo6acb.mjs').then(n => n._),"../pages/en/blog/K09.md": () => import('./K09_BpRCp52K.mjs').then(n => n._),"../pages/en/blog/K10.md": () => import('./K10_CpNj_pMG.mjs').then(n => n._),"../pages/en/blog/ch1-intro.md": () => import('./ch1-intro_BrYcmPmF.mjs').then(n => n._),"../pages/en/blog/ch10-active-bull.md": () => import('./ch10-active-bull_BiARqRtU.mjs').then(n => n._),"../pages/en/blog/ch10-highdiv.md": () => import('./ch10-highdiv_CtR3rCHO.mjs').then(n => n._),"../pages/en/blog/ch11-etf-basics.md": () => import('./ch11-etf-basics_DxbBuE7b.mjs').then(n => n._),"../pages/en/blog/ch12-grid-trading.md": () => import('./ch12-grid-trading_rB0JX1eZ.mjs').then(n => n._),"../pages/en/blog/ch13-gold-macro.md": () => import('./ch13-gold-macro_DYwQPIty.mjs').then(n => n._),"../pages/en/blog/ch14-bond-bull.md": () => import('./ch14-bond-bull_DaUYra5G.mjs').then(n => n._),"../pages/en/blog/ch15-bond-shake.md": () => import('./ch15-bond-shake_2gySWD0W.mjs').then(n => n._),"../pages/en/blog/ch16-cycle-why.md": () => import('./ch16-cycle-why_DejlY-BA.mjs').then(n => n._),"../pages/en/blog/ch17-index-fund.md": () => import('./ch17-index-fund_Byt2Ecq4.mjs').then(n => n._),"../pages/en/blog/ch18-index-shake.md": () => import('./ch18-index-shake_a4P2NyyD.mjs').then(n => n._),"../pages/en/blog/ch19-index-bear.md": () => import('./ch19-index-bear_BnBFsaIB.mjs').then(n => n._),"../pages/en/blog/ch2-four-step.md": () => import('./ch2-four-step_ewy426_z.mjs').then(n => n._),"../pages/en/blog/ch20-index-bull.md": () => import('./ch20-index-bull_BWpuCULl.mjs').then(n => n._),"../pages/en/blog/ch20-undervalued.md": () => import('./ch20-undervalued_DfJXKhOB.mjs').then(n => n._),"../pages/en/blog/ch21-long-short.md": () => import('./ch21-long-short_CjXRkCA3.mjs').then(n => n._),"../pages/en/blog/ch22-leading-stocks.md": () => import('./ch22-leading-stocks_DonTg7Bx.mjs').then(n => n._),"../pages/en/blog/ch23-10w-finance.md": () => import('./ch23-10w-finance_DzRgrQGu.mjs').then(n => n._),"../pages/en/blog/ch24-fund-types.md": () => import('./ch24-fund-types_xDf-_qWc.mjs').then(n => n._),"../pages/en/blog/ch3-pick-fund.md": () => import('./ch3-pick-fund_BLcQJj3F.mjs').then(n => n._),"../pages/en/blog/ch4-position.md": () => import('./ch4-position_D-4N0TRi.mjs').then(n => n._),"../pages/en/blog/ch5-sector.md": () => import('./ch5-sector_IkrcPo8D.mjs').then(n => n._),"../pages/en/blog/ch6-active.md": () => import('./ch6-active_g1pzhOSN.mjs').then(n => n._),"../pages/en/blog/ch7-bond.md": () => import('./ch7-bond_DexTTZvK.mjs').then(n => n._),"../pages/en/blog/ch8-index.md": () => import('./ch8-index_DLofNa7y.mjs').then(n => n._),"../pages/en/blog/ch9-active-bear.md": () => import('./ch9-active-bear_zeaufFw0.mjs').then(n => n._),"../pages/en/blog/guide-indicators-101.md": () => import('./guide-indicators-101_D_VyLrK4.mjs').then(n => n._),"../pages/en/blog/guide-pick-indicators.md": () => import('./guide-pick-indicators_CsqUhoua.mjs').then(n => n._),"../pages/en/blog/p1-pitfalls.md": () => import('./p1-pitfalls_DjWHZzJ1.mjs').then(n => n._),"../pages/en/blog/p2-backtest-audit.md": () => import('./p2-backtest-audit_Dinmt5nx.mjs').then(n => n._),"../pages/en/blog/q1-buy-sell-system.md": () => import('./q1-buy-sell-system_D5bdYRcX.mjs').then(n => n._)}), () => "../pages/en/blog/*.md")
  ];
  const seriesPosts = series ? allMd.filter((p) => (p.frontmatter.series || "") === series && p.url && (p.frontmatter.lang || "zh") === lang).sort((a, b) => (a.file || "").localeCompare(b.file || "")) : [];
  const curIdx = seriesPosts.findIndex((p) => p.url === Astro2.url.pathname);
  const prevPost = curIdx > 0 ? seriesPosts[curIdx - 1] : null;
  const nextPost = curIdx >= 0 && curIdx < seriesPosts.length - 1 ? seriesPosts[curIdx + 1] : null;
  const _d = pubDate instanceof Date ? pubDate : pubDate ? new Date(pubDate) : null;
  const dateLabel = _d ? lang === "en" ? _d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : _d.getFullYear() + "年" + (_d.getMonth() + 1) + "月" + _d.getDate() + "日" : "";
  const dateIso = _d ? _d.toISOString().slice(0, 10) : "";
  return renderTemplate(_a || (_a = __template(["<html", "", '> <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light dark"><script', "></script><script>\n      (function () {\n        try {\n          var t = localStorage.getItem('theme');\n          if (t !== 'light' && t !== 'dark') {\n            t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';\n          }\n          document.documentElement.setAttribute('data-theme', t);\n        } catch (e) {}\n      })();\n    </script><title>", " · ", "</title>", "", "</head> <body> ", " <main> ", " <h1>", "</h1> ", ' <div id="post-wrap"', ' style="position:relative"> <article class="prose" id="post-content"> ', ' </article> <div class="paywall-veil" id="paywall-veil" hidden> <h3>☕️ 请作者喝咖啡</h3> <p>后续章节欢迎请作者喝杯咖啡（最低 ¥1），输入作者私发的解锁码即可解锁本专栏全部内容。</p> <button class="pbtn" id="veil-btn" type="button">打赏解锁</button> </div> </div> <section class="engage"> <div class="engage-actions"> <button id="like-btn" class="like-btn" type="button" aria-pressed="false"> <span class="like-ico">👍</span> <span class="like-label">点赞</span> <span id="like-count" class="like-count">0</span> </button> <button id="bookmark-btn" class="bookmark-btn" type="button" aria-pressed="false"> <span class="bookmark-ico">🔖</span> <span id="bookmark-label" class="bookmark-label">收藏</span> </button> </div> <p class="engage-tip">觉得有用？欢迎点赞、收藏，或请我喝杯咖啡 ☕</p> <div class="reward"> <div class="reward-col"> <div class="reward-qr"> <img', ' alt="支付宝收款码" loading="lazy"> </div> <p>支付宝</p> </div> <div class="reward-col"> <div class="reward-qr"> <img', ' alt="微信收款码" loading="lazy"> </div> <p>微信</p> </div> </div> </section> ', ' <section class="comments" aria-label="评论"> <h2 id="comments">💬 留言</h2> <div class="giscus-hint">\n评论由 <a href="https://giscus.app" target="_blank" rel="noopener noreferrer">Giscus</a> 驱动（基于 GitHub Discussions）。\n          当前仓库 <code>NaphJohn/stock-blog</code> 尚未启用 Discussions 或未安装 Giscus App：请在 GitHub 仓库 Settings → General → Features 勾选 Discussions，并到 github.com/apps/giscus 安装本仓库后刷新，评论区即自动显示。\n</div> <div class="giscus"></div> <script src="https://giscus.app/client.js" data-repo="NaphJohn/stock-blog" data-repo-id="R_PLACEHOLDER_REPO_ID" data-category="Announcements" data-mapping="pathname" data-strict="0" data-reactions-enabled="1" data-emit-metadata="0" data-input-position="bottom" data-theme="preferred_color_scheme"', ` crossorigin="anonymous" async>
        </script> <script>
          // Giscus 成功加载后，自动隐藏配置提示框
          (function () {
            var hint = document.querySelector('.giscus-hint');
            if (!hint) return;
            var tries = 0;
            var iv = setInterval(function () {
              tries++;
              if (document.querySelector('iframe.giscus-frame')) {
                hint.style.display = 'none';
                clearInterval(iv);
              } else if (tries > 40) {
                clearInterval(iv); // 约 20s 仍未加载，说明配置缺失，保留提示
              }
            }, 500);
          })();
        </script> </section> </main> <script>
      // 点赞
      (function () {
        var btn = document.getElementById('like-btn');
        if (!btn) return;
        var cnt = document.getElementById('like-count');
        var key = 'like:' + location.pathname;
        function read() { try { return localStorage.getItem(key) === '1'; } catch (e) { return false; } }
        function render() {
          var liked = read();
          btn.classList.toggle('liked', liked);
          btn.setAttribute('aria-pressed', liked ? 'true' : 'false');
          cnt.textContent = liked ? '1' : '0';
        }
        render();
        btn.addEventListener('click', function () {
          var liked = !read();
          try { localStorage.setItem(key, liked ? '1' : '0'); } catch (e) {}
          render();
          if (liked) { btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop'); }
        });
      })();

      // 收藏 / 书签
      (function () {
        var btn = document.getElementById('bookmark-btn');
        if (!btn) return;
        var label = document.getElementById('bookmark-label');
        var key = 'blog-bookmarks';
        var url = location.pathname;
        function get() {
          try { return JSON.parse(localStorage.getItem(key) || '[]'); }
          catch (e) { return []; }
        }
        function isSaved() { return get().some(function (b) { return b.url === url; }); }
        function render() {
          var saved = isSaved();
          btn.classList.toggle('saved', saved);
          btn.setAttribute('aria-pressed', saved ? 'true' : 'false');
          if (label) label.textContent = saved ? '已收藏' : '收藏';
          if (window.__renderBookmarks) window.__renderBookmarks();
        }
        btn.addEventListener('click', function () {
          var list = get();
          if (isSaved()) {
            list = list.filter(function (b) { return b.url !== url; });
          } else {
            var h1 = document.querySelector('h1');
            var title = h1 ? h1.textContent.trim() : document.title;
            list.unshift({ url: url, title: title, lang: document.documentElement.lang || 'zh', added: Date.now() });
          }
          try { localStorage.setItem(key, JSON.stringify(list)); } catch (e) {}
          render();
        });
        render();
      })();

      // 划线 / 下划线 / 清除高亮
      (function () {
        var article = document.getElementById('post-content');
        if (!article) return;
        var toolbar = document.getElementById('hl-toolbar');
        var storageKey = 'blog-highlights:' + location.pathname;
        var pendingRange = null;

        function getSaved() {
          try { return JSON.parse(localStorage.getItem(storageKey) || '[]'); }
          catch (e) { return []; }
        }
        function save(list) {
          try { localStorage.setItem(storageKey, JSON.stringify(list)); } catch (e) {}
        }

        function showToolbar(x, y) {
          toolbar.hidden = false;
          toolbar.style.left = x + 'px';
          toolbar.style.top = Math.max(8, y - 8) + 'px';
        }
        function hideToolbar() {
          toolbar.hidden = true;
          pendingRange = null;
        }

        function getTextNodes(root) {
          var nodes = [];
          var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
          var n;
          while ((n = walker.nextNode())) {
            if (n.textContent.trim()) nodes.push(n);
          }
          return nodes;
        }

        function wrapNode(node, start, end, type) {
          var text = node.textContent;
          var before = text.slice(0, start);
          var target = text.slice(start, end);
          var after = text.slice(end);
          var el = document.createElement(type === 'highlight' ? 'mark' : 'span');
          el.className = type === 'highlight' ? 'user-hl' : 'user-ul';
          el.textContent = target;
          var frag = document.createDocumentFragment();
          if (before) frag.appendChild(document.createTextNode(before));
          frag.appendChild(el);
          if (after) frag.appendChild(document.createTextNode(after));
          node.parentNode.replaceChild(frag, node);
          return el;
        }

        function applyHighlight(range, type) {
          var text = range.toString().trim();
          if (!text) return;
          var sc = range.startContainer, so = range.startOffset;
          var ec = range.endContainer, eo = range.endOffset;
          if (sc === ec && sc.nodeType === 3) {
            wrapNode(sc, so, eo, type);
          } else {
            var wrapper = document.createElement(type === 'highlight' ? 'mark' : 'span');
            wrapper.className = type === 'highlight' ? 'user-hl' : 'user-ul';
            try { wrapper.appendChild(range.extractContents()); }
            catch (e) { return; }
            range.insertNode(wrapper);
          }
          save(getSaved().concat({ text: text, type: type, created: Date.now() }));
        }

        function clearAll() {
          article.querySelectorAll('.user-hl, .user-ul').forEach(function (el) {
            var parent = el.parentNode;
            while (el.firstChild) parent.insertBefore(el.firstChild, el);
            parent.removeChild(el);
            parent.normalize();
          });
          save([]);
        }

        function restore() {
          var saved = getSaved();
          if (!saved.length) return;
          saved.forEach(function (item) {
            var text = item.text;
            var type = item.type;
            var nodes = getTextNodes(article);
            for (var i = 0; i < nodes.length; i++) {
              var node = nodes[i];
              var idx = node.textContent.indexOf(text);
              if (idx >= 0) {
                wrapNode(node, idx, idx + text.length, type);
                break;
              }
            }
          });
        }

        document.addEventListener('mouseup', function (e) {
          // 忽略在工具栏上的点击
          if (toolbar.contains(e.target)) return;
          setTimeout(function () {
            var sel = window.getSelection();
            if (!sel.rangeCount || sel.isCollapsed) { hideToolbar(); return; }
            var range = sel.getRangeAt(0);
            var container = range.commonAncestorContainer;
            if (container.nodeType === 3) container = container.parentElement;
            if (!container.closest('article.prose')) { hideToolbar(); return; }
            pendingRange = range.cloneRange();
            var rect = range.getBoundingClientRect();
            showToolbar(rect.left + rect.width / 2 + window.scrollX, rect.top + window.scrollY);
          }, 10);
        });

        toolbar.addEventListener('click', function (e) {
          var btn = e.target.closest('button');
          if (!btn) return;
          var type = btn.getAttribute('data-type');
          if (type === 'clear') {
            clearAll();
            hideToolbar();
            window.getSelection().removeAllRanges();
            return;
          }
          if (!pendingRange) return;
          applyHighlight(pendingRange, type);
          hideToolbar();
          window.getSelection().removeAllRanges();
        });

        restore();
      })();
    </script> <script>
      // 付费章节遮罩：未解锁则模糊正文 + 显示打赏解锁层
      (function () {
        var wrap = document.getElementById('post-wrap');
        if (!wrap) return;
        if (wrap.getAttribute('data-free') === '1') return;
        if (!window.MingLiPay) return;
        if (MingLiPay.isChapterUnlocked()) return;
        var veil = document.getElementById('paywall-veil');
        wrap.classList.add('article-lock');
        if (veil) veil.hidden = false;
        var btn = document.getElementById('veil-btn');
        if (btn) btn.addEventListener('click', function () {
          MingLiPay.showTipModal({
            title: '请作者喝咖啡 ☕️',
            desc: '请作者喝杯咖啡后（最低 ¥1），输入作者私发的解锁码，即可解锁本专栏全部内容；作者本人免付费。',
            unlockCode: btoa('gushi2026ch')
          }, function () {
            wrap.classList.remove('article-lock');
            if (veil) veil.hidden = true;
          });
        });
      })();
    </script>  <footer>© 2026 `, " · ", "</footer> </body></html>"])), addAttribute(lang, "lang"), addAttribute(`--bg-url:url('${base}24solar-bg.png')`, "style"), addAttribute(`${base}paywall.js`, "src"), title, lang === "en" ? "Market Notes" : "股市笔记", description && renderTemplate`<meta name="description"${addAttribute(description, "content")}>`, renderHead(), renderComponent($$result, "SiteHeader", $$SiteHeader, { "lang": lang, "altLang": altLang, "altHref": altHref, "series": series }), series && renderTemplate`<span class="series-tag">系列：${series}</span>`, title, pubDate && renderTemplate`<time${addAttribute(dateIso, "datetime")}>${dateLabel}</time>`, addAttribute(free ? "1" : "0", "data-free"), renderSlot($$result, $$slots["default"]), addAttribute(`${base}reward/alipay.png`, "src"), addAttribute(`${base}reward/wechat.png`, "src"), seriesPosts.length > 1 && renderTemplate`<section class="series-nav" aria-label="系列导航"> <h2>📚 本系列：${series}（共 ${seriesPosts.length} 篇）</h2> <ul class="series-list"> ${seriesPosts.map((p, i) => renderTemplate`<li${addAttribute(i === curIdx ? "cur" : "", "class")}> <a${addAttribute(p.url, "href")}>${p.frontmatter.title}</a> ${p.frontmatter.free ? renderTemplate`<span class="sf free">免费</span>` : renderTemplate`<span class="sf paid">☕</span>`} </li>`)} </ul> <nav class="prev-next"> ${prevPost ? renderTemplate`<a class="pn prev"${addAttribute(prevPost.url, "href")}>← 上一篇：${prevPost.frontmatter.title}</a>` : renderTemplate`<span class="pn empty"></span>`} ${nextPost ? renderTemplate`<a class="pn next"${addAttribute(nextPost.url, "href")}>下一篇：${nextPost.frontmatter.title} →</a>` : renderTemplate`<span class="pn empty"></span>`} </nav> </section>`, addAttribute(giscusLang, "data-lang"), lang === "en" ? "Market Notes" : "股市笔记", lang === "en" ? "Hosted on GitHub Pages" : "托管于 GitHub Pages");
}, "/Users/hangkai/WorkBuddy/Claw/stock-blog/src/layouts/BlogPost.astro", void 0);

export { $$BlogPost as $ };
