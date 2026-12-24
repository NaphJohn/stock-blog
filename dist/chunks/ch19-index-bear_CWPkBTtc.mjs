import { c as createComponent, r as renderComponent, a as renderTemplate, u as unescapeHTML } from './astro/server_CYDbQRlG.mjs';
import 'piccolore';
import { $ as $$BlogPost } from './BlogPost_gsnonVj9.mjs';

const html = () => "<div class=\"fig\">\n<svg viewBox=\"0 0 680 300\" role=\"img\" aria-label=\"指数基金熊市封面：PE百分位刻度，低区建仓、高区分批减仓\">\n  <text x=\"40\" y=\"26\" font-size=\"14\" fill=\"#111827\" font-weight=\"bold\">指数基金熊市：回归估值，低 PE% 建仓</text>\n  <rect x=\"40\" y=\"90\" width=\"130\" height=\"90\" fill=\"#059669\" opacity=\"0.20\"></rect>\n  <rect x=\"170\" y=\"90\" width=\"290\" height=\"90\" fill=\"#9ca3af\" opacity=\"0.18\"></rect>\n  <rect x=\"460\" y=\"90\" width=\"180\" height=\"90\" fill=\"#dc2626\" opacity=\"0.16\"></rect>\n  <text x=\"56\" y=\"140\" font-size=\"12\" fill=\"#047857\" font-weight=\"bold\">建仓区</text>\n  <text x=\"56\" y=\"160\" font-size=\"11\" fill=\"#374151\">PE 百分位 &#x3C; 30%</text>\n  <text x=\"300\" y=\"140\" font-size=\"12\" fill=\"#6b7280\" font-weight=\"bold\">持有区</text>\n  <text x=\"300\" y=\"160\" font-size=\"11\" fill=\"#374151\">30% ~ 60%</text>\n  <text x=\"540\" y=\"140\" font-size=\"12\" fill=\"#b91c1c\" font-weight=\"bold\">减仓区</text>\n  <text x=\"540\" y=\"160\" font-size=\"11\" fill=\"#374151\">PE% > 60% 起分批减</text>\n  <line x1=\"170\" y1=\"90\" x2=\"170\" y2=\"180\" stroke=\"#374151\" stroke-width=\"1.2\" stroke-dasharray=\"5 4\"></line>\n  <line x1=\"460\" y1=\"90\" x2=\"460\" y2=\"180\" stroke=\"#374151\" stroke-width=\"1.2\" stroke-dasharray=\"5 4\"></line>\n  <circle cx=\"95\" cy=\"135\" r=\"6\" fill=\"#059669\"></circle>\n  <text x=\"105\" y=\"139\" font-size=\"11\" fill=\"#047857\">当前（熊市低位）</text>\n  <text x=\"40\" y=\"220\" font-size=\"11.5\" fill=\"#6b7280\">熊市市场悲观、参与少，用估值策略安心建仓——确定性高，代价是周期长。</text>\n</svg>\n<div class=\"cap\">图：指数基金熊市仍用估值策略——以 PE 百分位为尺，低于 30% 进建仓区，高于 60% 起分批减仓。</div>\n</div>\n<p>指数基金在熊市该如何投资呢？</p>\n<p>最适合指数型基金的投资策略<strong>仍然是估值策略</strong>。</p>\n<p>因为在熊市的时候，市场极度悲观，投资者参与很少，所以估值策略可以让我们比较安心地建仓。</p>\n<p>虽然估值策略的投资周期很长，但是<strong>其确定性却非常高</strong>！</p>\n<div class=\"fig\">\n<svg viewBox=\"0 0 680 320\" role=\"img\" aria-label=\"指数基金熊市估值建仓：PE跌破30%建仓，净值每跌2%加仓且仓位递增0.1\">\n  <text x=\"40\" y=\"26\" font-size=\"14\" fill=\"#111827\" font-weight=\"bold\">估值建仓：PE&#x3C;30% 起步，每跌 2% 加仓、仓位 +0.1</text>\n  <path d=\"M40,70 C140,72 200,80 270,120 C340,162 400,200 470,214 C540,226 600,230 640,232\" fill=\"none\" stroke=\"#5b3df2\" stroke-width=\"2.5\"></path>\n  <text x=\"44\" y=\"62\" font-size=\"11\" fill=\"#374151\">PE 百分位（随熊市下行）</text>\n  <line x1=\"40\" y1=\"160\" x2=\"640\" y2=\"160\" stroke=\"#dc2626\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"></line>\n  <text x=\"470\" y=\"154\" font-size=\"11\" fill=\"#b91c1c\">PE 百分位 = 30%（建仓线）</text>\n  <rect x=\"40\" y=\"160\" width=\"250\" height=\"70\" fill=\"#059669\" opacity=\"0.10\"></rect>\n  <text x=\"56\" y=\"200\" font-size=\"11.5\" fill=\"#047857\" font-weight=\"bold\">建仓区（PE &#x3C; 30%）</text>\n  <path d=\"M40,290 C140,288 200,286 270,278 C340,268 400,254 470,250 C540,246 600,246 640,246\" fill=\"none\" stroke=\"#9ca3af\" stroke-width=\"1.6\" stroke-dasharray=\"4 3\"></path>\n  <text x=\"44\" y=\"282\" font-size=\"11\" fill=\"#6b7280\">净值（每跌 2% 加仓，仓位 +0.1）→</text>\n  <circle cx=\"270\" cy=\"278\" r=\"5\" fill=\"#059669\"></circle>\n  <circle cx=\"370\" cy=\"270\" r=\"5\" fill=\"#059669\"></circle>\n  <circle cx=\"470\" cy=\"250\" r=\"5\" fill=\"#059669\"></circle>\n  <line x1=\"270\" y1=\"283\" x2=\"270\" y2=\"296\" stroke=\"#059669\" stroke-width=\"2\"></line>\n  <line x1=\"370\" y1=\"275\" x2=\"370\" y2=\"296\" stroke=\"#059669\" stroke-width=\"2\"></line>\n  <line x1=\"470\" y1=\"255\" x2=\"470\" y2=\"296\" stroke=\"#059669\" stroke-width=\"2\"></line>\n  <text x=\"44\" y=\"312\" font-size=\"11.5\" fill=\"#047857\">✓ PE&#x3C;30% 建仓　✓ 每跌 2% 加仓　✓ 每跌 2% 仓位 +0.1（越跌越买）</text>\n</svg>\n<div class=\"cap\">图：PE 百分位跌破 30% 即进入建仓区，此后净值每下跌 2% 加仓一次，且每次加仓仓位递增 0.1——越跌买得越多。</div>\n</div>\n<h2 id=\"买入策略\">买入策略</h2>\n<ul>\n<li>在 <strong>PE &#x3C; 30%</strong> 的时候，准备开始建仓；</li>\n<li>净值每往下跌 <strong>2%</strong> 进行分批加仓；</li>\n<li>每往下跌 2%，增加 <strong>0.1</strong> 的加仓仓位。</li>\n</ul>\n<h2 id=\"卖出策略\">卖出策略</h2>\n<ul>\n<li>PE 大于 <strong>60%</strong>，减仓 20%；</li>\n<li>PE 大于 <strong>70%</strong>，减仓 20%；</li>\n<li>PE 大于 <strong>80%</strong>，减仓 20%；如果净值短期内从最高点下跌超过 <strong>8%</strong>，清仓；</li>\n<li>PE 大于 <strong>90%</strong>，减仓 20%；如果净值短期内从最高点下跌超过 <strong>10%</strong> 的时候，清仓；</li>\n<li>PE 大于 <strong>100%</strong>，直接清仓。</li>\n</ul>\n<blockquote>\n<p>⚠️ 本文为方法框架示意，不构成任何投资或交易建议。市场有风险，决策需谨慎。</p>\n</blockquote>";

				const frontmatter = {"title":"指数基金在熊市周期的投资策略","description":"指数基金熊市回归估值策略：PE<30% 建仓分批加仓，PE 分级减仓至清仓。","layout":"../../layouts/BlogPost.astro","series":"基金策略","free":false,"lang":"zh","altLang":"English","altHref":"/en/","pubDate":"2026-08-07T00:00:00.000Z"};
				const file = "/Users/hangkai/WorkBuddy/Claw/stock-blog/src/pages/blog/ch19-index-bear.md";
				const url = "/stock-blog/blog/ch19-index-bear";
				function rawContent() {
					return "   \n                       \n                                                     \n                                    \n            \n           \n        \n                \n             \n                   \n   \n\n<div class=\"fig\">\n<svg viewBox=\"0 0 680 300\" role=\"img\" aria-label=\"指数基金熊市封面：PE百分位刻度，低区建仓、高区分批减仓\">\n  <text x=\"40\" y=\"26\" font-size=\"14\" fill=\"#111827\" font-weight=\"bold\">指数基金熊市：回归估值，低 PE% 建仓</text>\n  <rect x=\"40\" y=\"90\" width=\"130\" height=\"90\" fill=\"#059669\" opacity=\"0.20\"/>\n  <rect x=\"170\" y=\"90\" width=\"290\" height=\"90\" fill=\"#9ca3af\" opacity=\"0.18\"/>\n  <rect x=\"460\" y=\"90\" width=\"180\" height=\"90\" fill=\"#dc2626\" opacity=\"0.16\"/>\n  <text x=\"56\" y=\"140\" font-size=\"12\" fill=\"#047857\" font-weight=\"bold\">建仓区</text>\n  <text x=\"56\" y=\"160\" font-size=\"11\" fill=\"#374151\">PE 百分位 &lt; 30%</text>\n  <text x=\"300\" y=\"140\" font-size=\"12\" fill=\"#6b7280\" font-weight=\"bold\">持有区</text>\n  <text x=\"300\" y=\"160\" font-size=\"11\" fill=\"#374151\">30% ~ 60%</text>\n  <text x=\"540\" y=\"140\" font-size=\"12\" fill=\"#b91c1c\" font-weight=\"bold\">减仓区</text>\n  <text x=\"540\" y=\"160\" font-size=\"11\" fill=\"#374151\">PE% &gt; 60% 起分批减</text>\n  <line x1=\"170\" y1=\"90\" x2=\"170\" y2=\"180\" stroke=\"#374151\" stroke-width=\"1.2\" stroke-dasharray=\"5 4\"/>\n  <line x1=\"460\" y1=\"90\" x2=\"460\" y2=\"180\" stroke=\"#374151\" stroke-width=\"1.2\" stroke-dasharray=\"5 4\"/>\n  <circle cx=\"95\" cy=\"135\" r=\"6\" fill=\"#059669\"/>\n  <text x=\"105\" y=\"139\" font-size=\"11\" fill=\"#047857\">当前（熊市低位）</text>\n  <text x=\"40\" y=\"220\" font-size=\"11.5\" fill=\"#6b7280\">熊市市场悲观、参与少，用估值策略安心建仓——确定性高，代价是周期长。</text>\n</svg>\n<div class=\"cap\">图：指数基金熊市仍用估值策略——以 PE 百分位为尺，低于 30% 进建仓区，高于 60% 起分批减仓。</div>\n</div>\n\n指数基金在熊市该如何投资呢？\n\n最适合指数型基金的投资策略**仍然是估值策略**。\n\n因为在熊市的时候，市场极度悲观，投资者参与很少，所以估值策略可以让我们比较安心地建仓。\n\n虽然估值策略的投资周期很长，但是**其确定性却非常高**！\n\n<div class=\"fig\">\n<svg viewBox=\"0 0 680 320\" role=\"img\" aria-label=\"指数基金熊市估值建仓：PE跌破30%建仓，净值每跌2%加仓且仓位递增0.1\">\n  <text x=\"40\" y=\"26\" font-size=\"14\" fill=\"#111827\" font-weight=\"bold\">估值建仓：PE&lt;30% 起步，每跌 2% 加仓、仓位 +0.1</text>\n  <path d=\"M40,70 C140,72 200,80 270,120 C340,162 400,200 470,214 C540,226 600,230 640,232\"\n        fill=\"none\" stroke=\"#5b3df2\" stroke-width=\"2.5\"/>\n  <text x=\"44\" y=\"62\" font-size=\"11\" fill=\"#374151\">PE 百分位（随熊市下行）</text>\n  <line x1=\"40\" y1=\"160\" x2=\"640\" y2=\"160\" stroke=\"#dc2626\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/>\n  <text x=\"470\" y=\"154\" font-size=\"11\" fill=\"#b91c1c\">PE 百分位 = 30%（建仓线）</text>\n  <rect x=\"40\" y=\"160\" width=\"250\" height=\"70\" fill=\"#059669\" opacity=\"0.10\"/>\n  <text x=\"56\" y=\"200\" font-size=\"11.5\" fill=\"#047857\" font-weight=\"bold\">建仓区（PE &lt; 30%）</text>\n  <path d=\"M40,290 C140,288 200,286 270,278 C340,268 400,254 470,250 C540,246 600,246 640,246\"\n        fill=\"none\" stroke=\"#9ca3af\" stroke-width=\"1.6\" stroke-dasharray=\"4 3\"/>\n  <text x=\"44\" y=\"282\" font-size=\"11\" fill=\"#6b7280\">净值（每跌 2% 加仓，仓位 +0.1）→</text>\n  <circle cx=\"270\" cy=\"278\" r=\"5\" fill=\"#059669\"/>\n  <circle cx=\"370\" cy=\"270\" r=\"5\" fill=\"#059669\"/>\n  <circle cx=\"470\" cy=\"250\" r=\"5\" fill=\"#059669\"/>\n  <line x1=\"270\" y1=\"283\" x2=\"270\" y2=\"296\" stroke=\"#059669\" stroke-width=\"2\"/>\n  <line x1=\"370\" y1=\"275\" x2=\"370\" y2=\"296\" stroke=\"#059669\" stroke-width=\"2\"/>\n  <line x1=\"470\" y1=\"255\" x2=\"470\" y2=\"296\" stroke=\"#059669\" stroke-width=\"2\"/>\n  <text x=\"44\" y=\"312\" font-size=\"11.5\" fill=\"#047857\">✓ PE&lt;30% 建仓　✓ 每跌 2% 加仓　✓ 每跌 2% 仓位 +0.1（越跌越买）</text>\n</svg>\n<div class=\"cap\">图：PE 百分位跌破 30% 即进入建仓区，此后净值每下跌 2% 加仓一次，且每次加仓仓位递增 0.1——越跌买得越多。</div>\n</div>\n\n## 买入策略\n\n- 在 **PE < 30%** 的时候，准备开始建仓；\n- 净值每往下跌 **2%** 进行分批加仓；\n- 每往下跌 2%，增加 **0.1** 的加仓仓位。\n\n## 卖出策略\n\n- PE 大于 **60%**，减仓 20%；\n- PE 大于 **70%**，减仓 20%；\n- PE 大于 **80%**，减仓 20%；如果净值短期内从最高点下跌超过 **8%**，清仓；\n- PE 大于 **90%**，减仓 20%；如果净值短期内从最高点下跌超过 **10%** 的时候，清仓；\n- PE 大于 **100%**，直接清仓。\n\n> ⚠️ 本文为方法框架示意，不构成任何投资或交易建议。市场有风险，决策需谨慎。\n";
				}
				async function compiledContent() {
					return await html();
				}
				function getHeadings() {
					return [{"depth":2,"slug":"买入策略","text":"买入策略"},{"depth":2,"slug":"卖出策略","text":"卖出策略"}];
				}

				const Content = createComponent((result, _props, slots) => {
					const { layout, ...content } = frontmatter;
					content.file = file;
					content.url = url;

					return renderTemplate`${renderComponent(result, 'Layout', $$BlogPost, {
								file,
								url,
								content,
								frontmatter: content,
								headings: getHeadings(),
								rawContent,
								compiledContent,
								'server:root': true,
							}, {
								'default': () => renderTemplate`${unescapeHTML(html())}`
							})}`;
				});

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	Content,
	compiledContent,
	default: Content,
	file,
	frontmatter,
	getHeadings,
	rawContent,
	url
}, Symbol.toStringTag, { value: 'Module' }));

export { _page as _ };
