import { c as createComponent, r as renderComponent, a as renderTemplate, u as unescapeHTML } from './astro/server_CYDbQRlG.mjs';
import 'piccolore';
import { $ as $$BlogPost } from './BlogPost_gsnonVj9.mjs';

const html = () => "<div class=\"fig\">\n<svg viewBox=\"0 0 680 300\" role=\"img\" aria-label=\"指数基金震荡市封面：震荡上行中买回调赚波动收益\">\n  <text x=\"40\" y=\"26\" font-size=\"14\" fill=\"#111827\" font-weight=\"bold\">指数基金震荡市：买回调，赚波动</text>\n  <path d=\"M40,160 C100,120 140,180 200,150 C260,122 300,175 360,150 C420,126 460,170 520,148 C580,128 620,162 660,142\" fill=\"none\" stroke=\"#5b3df2\" stroke-width=\"2.5\"></path>\n  <text x=\"44\" y=\"250\" font-size=\"11.5\" fill=\"#6b7280\">估值低点已填平、进入震荡上行——不再看估值，转而赚\"上涨阶段回调\"的波动收益。</text>\n  <circle cx=\"300\" cy=\"175\" r=\"5\" fill=\"#059669\"></circle>\n  <text x=\"300\" y=\"192\" font-size=\"11\" fill=\"#047857\" text-anchor=\"middle\">回调买点</text>\n</svg>\n<div class=\"cap\">图：震荡市指数呈震荡上行，策略从\"估值投资\"切换到\"买回调、赚波动\"——在回踩时介入，而非追高。</div>\n</div>\n<p>指数基金在震荡市该如何投资呢？</p>\n<p>在震荡市里面，指数估值低点已经被填平，重新进入了震荡上行阶段时，我们的投资就不能够按照估值的投资逻辑来进行投资了。</p>\n<p>因为震荡市的投资逻辑不是投资长线的逻辑，而是<strong>震荡市的波动收益为主</strong>，所以我们的策略是<strong>买震荡上涨阶段的回调区间，赚的是波动收益</strong>。</p>\n<div class=\"fig\">\n<svg viewBox=\"0 0 680 320\" role=\"img\" aria-label=\"指数基金震荡市买回调分级倍投与乖离度卖出：回踩均线买1x/1.5x/2x，向上乖离5/8/10%减1/3、1/2、清仓\">\n  <text x=\"40\" y=\"26\" font-size=\"14\" fill=\"#111827\" font-weight=\"bold\">买回调分级倍投 + 乖离度卖出</text>\n  <line x1=\"40\" y1=\"150\" x2=\"660\" y2=\"150\" stroke=\"#9ca3af\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"></line>\n  <text x=\"470\" y=\"144\" font-size=\"10.5\" fill=\"#6b7280\">20 日均线（参考）</text>\n  <path d=\"M40,150 C100,110 150,185 210,150 C270,118 320,190 380,150 C440,112 500,188 560,150 C610,120 650,170 668,150\" fill=\"none\" stroke=\"#5b3df2\" stroke-width=\"2.5\"></path>\n  <circle cx=\"270\" cy=\"118\" r=\"5\" fill=\"#059669\"></circle>\n  <text x=\"270\" y=\"108\" font-size=\"10.5\" fill=\"#047857\" text-anchor=\"middle\">买 1x</text>\n  <circle cx=\"380\" cy=\"150\" r=\"5\" fill=\"#059669\"></circle>\n  <text x=\"380\" y=\"140\" font-size=\"10.5\" fill=\"#047857\" text-anchor=\"middle\">买 1.5x</text>\n  <circle cx=\"500\" cy=\"188\" r=\"5\" fill=\"#059669\"></circle>\n  <text x=\"500\" y=\"206\" font-size=\"10.5\" fill=\"#047857\" text-anchor=\"middle\">买 2x</text>\n  <circle cx=\"100\" cy=\"110\" r=\"5\" fill=\"#dc2626\"></circle>\n  <text x=\"100\" y=\"100\" font-size=\"10.5\" fill=\"#b91c1c\" text-anchor=\"middle\">减1/3</text>\n  <circle cx=\"440\" cy=\"112\" r=\"5\" fill=\"#dc2626\"></circle>\n  <text x=\"440\" y=\"102\" font-size=\"10.5\" fill=\"#b91c1c\" text-anchor=\"middle\">减1/2</text>\n  <circle cx=\"610\" cy=\"120\" r=\"5\" fill=\"#dc2626\"></circle>\n  <text x=\"610\" y=\"110\" font-size=\"10.5\" fill=\"#b91c1c\" text-anchor=\"middle\">清仓</text>\n  <text x=\"44\" y=\"252\" font-size=\"11.5\" fill=\"#047857\">买：回踩 20/30/60 日线 → 1x / 1.5x / 2x（前提：120 日线上、均线多头收敛、前涨幅&#x3C;15%）</text>\n  <text x=\"44\" y=\"278\" font-size=\"11.5\" fill=\"#b91c1c\">卖：向上乖离 20 日线 5% / 8% / 10% → 减 1/3 / 1/2 / 清仓</text>\n</svg>\n<div class=\"cap\">图：震荡上行中，价格回踩越深（到 20/30/60 日线）买入倍数越高（1x/1.5x/2x）；向上乖离 20 日线越大多（5%/8%/10%）减仓越狠，直至清仓。</div>\n</div>\n<h2 id=\"买入策略\">买入策略</h2>\n<p><strong>前提条件</strong>：指数走势在 120 日均线以上，20 / 30 / 60 中期均线呈现带量的多头排列且处于收敛的状态，且前期涨幅不超过 15%。</p>\n<p>苛刻的条件为了保证现在指数在<strong>由震荡市走向中期强势阶段</strong>，且这种强势未来可延续。</p>\n<ul>\n<li>（1）当 K 线回调到 <strong>20 日线以下、60 日线以上</strong>，买入 1 倍；</li>\n<li>（2）当 K 线回调到 <strong>30 日线以下、60 日线以上</strong>，买入 1.5 倍；</li>\n<li>（3）当 K 线回调到 <strong>60 日线以上、120 日线以上</strong>时，买入 2 倍。</li>\n</ul>\n<h2 id=\"卖出策略\">卖出策略</h2>\n<ul>\n<li>（1）指数 K 线向上乖离度超过 20 日均线 <strong>5%</strong>，减仓 1/3；</li>\n<li>（2）指数 K 线向上乖离度超过 20 日均线 <strong>8%</strong>，减仓 1/2；</li>\n<li>（3）指数 K 线向上乖离度超过 20 日均线 <strong>10%</strong>，清仓。</li>\n</ul>\n<blockquote>\n<p>⚠️ 本文为方法框架示意，不构成任何投资或交易建议。市场有风险，决策需谨慎。</p>\n</blockquote>";

				const frontmatter = {"title":"指数基金在震荡市周期的投资策略","description":"指数基金震荡市买回调赚波动收益：均线多头收敛前提下的分级倍投与乖离度卖出。","layout":"../../layouts/BlogPost.astro","series":"基金策略","free":false,"lang":"zh","altLang":"English","altHref":"/en/","pubDate":"2026-08-07T00:00:00.000Z"};
				const file = "/Users/hangkai/WorkBuddy/Claw/stock-blog/src/pages/blog/ch18-index-shake.md";
				const url = "/stock-blog/blog/ch18-index-shake";
				function rawContent() {
					return "   \n                        \n                                                    \n                                    \n            \n           \n        \n                \n             \n                   \n   \n\n<div class=\"fig\">\n<svg viewBox=\"0 0 680 300\" role=\"img\" aria-label=\"指数基金震荡市封面：震荡上行中买回调赚波动收益\">\n  <text x=\"40\" y=\"26\" font-size=\"14\" fill=\"#111827\" font-weight=\"bold\">指数基金震荡市：买回调，赚波动</text>\n  <path d=\"M40,160 C100,120 140,180 200,150 C260,122 300,175 360,150 C420,126 460,170 520,148 C580,128 620,162 660,142\"\n        fill=\"none\" stroke=\"#5b3df2\" stroke-width=\"2.5\"/>\n  <text x=\"44\" y=\"250\" font-size=\"11.5\" fill=\"#6b7280\">估值低点已填平、进入震荡上行——不再看估值，转而赚\"上涨阶段回调\"的波动收益。</text>\n  <circle cx=\"300\" cy=\"175\" r=\"5\" fill=\"#059669\"/>\n  <text x=\"300\" y=\"192\" font-size=\"11\" fill=\"#047857\" text-anchor=\"middle\">回调买点</text>\n</svg>\n<div class=\"cap\">图：震荡市指数呈震荡上行，策略从\"估值投资\"切换到\"买回调、赚波动\"——在回踩时介入，而非追高。</div>\n</div>\n\n指数基金在震荡市该如何投资呢？\n\n在震荡市里面，指数估值低点已经被填平，重新进入了震荡上行阶段时，我们的投资就不能够按照估值的投资逻辑来进行投资了。\n\n因为震荡市的投资逻辑不是投资长线的逻辑，而是**震荡市的波动收益为主**，所以我们的策略是**买震荡上涨阶段的回调区间，赚的是波动收益**。\n\n<div class=\"fig\">\n<svg viewBox=\"0 0 680 320\" role=\"img\" aria-label=\"指数基金震荡市买回调分级倍投与乖离度卖出：回踩均线买1x/1.5x/2x，向上乖离5/8/10%减1/3、1/2、清仓\">\n  <text x=\"40\" y=\"26\" font-size=\"14\" fill=\"#111827\" font-weight=\"bold\">买回调分级倍投 + 乖离度卖出</text>\n  <line x1=\"40\" y1=\"150\" x2=\"660\" y2=\"150\" stroke=\"#9ca3af\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\"/>\n  <text x=\"470\" y=\"144\" font-size=\"10.5\" fill=\"#6b7280\">20 日均线（参考）</text>\n  <path d=\"M40,150 C100,110 150,185 210,150 C270,118 320,190 380,150 C440,112 500,188 560,150 C610,120 650,170 668,150\"\n        fill=\"none\" stroke=\"#5b3df2\" stroke-width=\"2.5\"/>\n  <circle cx=\"270\" cy=\"118\" r=\"5\" fill=\"#059669\"/>\n  <text x=\"270\" y=\"108\" font-size=\"10.5\" fill=\"#047857\" text-anchor=\"middle\">买 1x</text>\n  <circle cx=\"380\" cy=\"150\" r=\"5\" fill=\"#059669\"/>\n  <text x=\"380\" y=\"140\" font-size=\"10.5\" fill=\"#047857\" text-anchor=\"middle\">买 1.5x</text>\n  <circle cx=\"500\" cy=\"188\" r=\"5\" fill=\"#059669\"/>\n  <text x=\"500\" y=\"206\" font-size=\"10.5\" fill=\"#047857\" text-anchor=\"middle\">买 2x</text>\n  <circle cx=\"100\" cy=\"110\" r=\"5\" fill=\"#dc2626\"/>\n  <text x=\"100\" y=\"100\" font-size=\"10.5\" fill=\"#b91c1c\" text-anchor=\"middle\">减1/3</text>\n  <circle cx=\"440\" cy=\"112\" r=\"5\" fill=\"#dc2626\"/>\n  <text x=\"440\" y=\"102\" font-size=\"10.5\" fill=\"#b91c1c\" text-anchor=\"middle\">减1/2</text>\n  <circle cx=\"610\" cy=\"120\" r=\"5\" fill=\"#dc2626\"/>\n  <text x=\"610\" y=\"110\" font-size=\"10.5\" fill=\"#b91c1c\" text-anchor=\"middle\">清仓</text>\n  <text x=\"44\" y=\"252\" font-size=\"11.5\" fill=\"#047857\">买：回踩 20/30/60 日线 → 1x / 1.5x / 2x（前提：120 日线上、均线多头收敛、前涨幅&lt;15%）</text>\n  <text x=\"44\" y=\"278\" font-size=\"11.5\" fill=\"#b91c1c\">卖：向上乖离 20 日线 5% / 8% / 10% → 减 1/3 / 1/2 / 清仓</text>\n</svg>\n<div class=\"cap\">图：震荡上行中，价格回踩越深（到 20/30/60 日线）买入倍数越高（1x/1.5x/2x）；向上乖离 20 日线越大多（5%/8%/10%）减仓越狠，直至清仓。</div>\n</div>\n\n## 买入策略\n\n**前提条件**：指数走势在 120 日均线以上，20 / 30 / 60 中期均线呈现带量的多头排列且处于收敛的状态，且前期涨幅不超过 15%。\n\n苛刻的条件为了保证现在指数在**由震荡市走向中期强势阶段**，且这种强势未来可延续。\n\n- （1）当 K 线回调到 **20 日线以下、60 日线以上**，买入 1 倍；\n- （2）当 K 线回调到 **30 日线以下、60 日线以上**，买入 1.5 倍；\n- （3）当 K 线回调到 **60 日线以上、120 日线以上**时，买入 2 倍。\n\n## 卖出策略\n\n- （1）指数 K 线向上乖离度超过 20 日均线 **5%**，减仓 1/3；\n- （2）指数 K 线向上乖离度超过 20 日均线 **8%**，减仓 1/2；\n- （3）指数 K 线向上乖离度超过 20 日均线 **10%**，清仓。\n\n> ⚠️ 本文为方法框架示意，不构成任何投资或交易建议。市场有风险，决策需谨慎。\n";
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
