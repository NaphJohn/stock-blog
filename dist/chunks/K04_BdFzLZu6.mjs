import { c as createComponent, r as renderComponent, a as renderTemplate, u as unescapeHTML } from './astro/server_CYDbQRlG.mjs';
import 'piccolore';
import { $ as $$BlogPost } from './BlogPost_gsnonVj9.mjs';

const html = () => "<blockquote>\n<p>This is lesson-collection #04 of <em>Stock Knowledge 101</em>, merging the former kb09–kb10 (2 mini-lessons). Read in order.</p>\n</blockquote>\n<h2 id=\"ma-system-bullishbearish-alignment\">MA system: bullish/bearish alignment</h2>\n<blockquote>\n<p>This is Lesson 9/31 of <em>Stock Knowledge 101</em> 〔Moving Averages〕.</p>\n</blockquote>\n<ul>\n<li>MA(N) = average of last N closes, smoothing noise; common MA5/20/60/120/250.</li>\n<li>Bullish alignment: short MAs above long (5>20>60) and rising → strong uptrend.</li>\n<li>Bearish alignment: short below long and falling → weak downtrend.</li>\n<li>MAs themselves are dynamic support/resistance (pullback to MA20 that holds is often a buy).</li>\n</ul>\n<blockquote>\n<p>📌 Hold through bullish alignment, lighten in bearish; MAs are moving support/resistance.</p>\n</blockquote>\n<h2 id=\"goldendeath-cross--ma-in-practice\">Golden/Death cross &#x26; MA in practice</h2>\n<blockquote>\n<p>This is Lesson 10/31 of <em>Stock Knowledge 101</em> 〔Moving Averages〕.</p>\n</blockquote>\n<ul>\n<li>Golden cross: short MA crosses above long (e.g., MA5 over MA20) → bullish; death cross opposite.</li>\n<li>Larger cycles = steadier but laggier; smaller = faster but noisier; combine.</li>\n<li>Price above MA60 = mid-term bullish; below MA250 (year line) = often a bear structure.</li>\n<li>Practice: pullback to a key MA that holds + shrinking volume = good entry; excess deviation tends to fall back.</li>\n</ul>\n<blockquote>\n<p>📌 Golden cross buy / death cross sell is the simplified version; what really works is the pullback onto the MA.</p>\n</blockquote>\n<blockquote>\n<p>⚠️ This article is a methodological illustration and does not constitute any investment or trading advice. Markets are risky; decide with caution.</p>\n</blockquote>";

				const frontmatter = {"title":"Moving averages: bullish/bearish alignment","description":"MAs · what MA(N) is, bullish/bearish alignment, and how golden/death crosses work in practice.","layout":"../../../layouts/BlogPost.astro","series":"Stock Knowledge 101","free":true,"lang":"en","altLang":"中文","altHref":"/blog/K04","pubDate":"2026-08-11T00:00:00.000Z"};
				const file = "/Users/hangkai/WorkBuddy/Claw/stock-blog/src/pages/en/blog/K04.md";
				const url = "/stock-blog/en/blog/K04";
				function rawContent() {
					return "   \n                                                   \n                                                                                                             \n                                       \n                           \n          \n        \n           \n                  \n                   \n   \n\n> This is lesson-collection #04 of *Stock Knowledge 101*, merging the former kb09–kb10 (2 mini-lessons). Read in order.\n\n## MA system: bullish/bearish alignment\n\n>This is Lesson 9/31 of *Stock Knowledge 101* 〔Moving Averages〕.\n\n- MA(N) = average of last N closes, smoothing noise; common MA5/20/60/120/250.\n- Bullish alignment: short MAs above long (5>20>60) and rising → strong uptrend.\n- Bearish alignment: short below long and falling → weak downtrend.\n- MAs themselves are dynamic support/resistance (pullback to MA20 that holds is often a buy).\n\n\n> 📌 Hold through bullish alignment, lighten in bearish; MAs are moving support/resistance.\n\n## Golden/Death cross & MA in practice\n\n>This is Lesson 10/31 of *Stock Knowledge 101* 〔Moving Averages〕.\n\n- Golden cross: short MA crosses above long (e.g., MA5 over MA20) → bullish; death cross opposite.\n- Larger cycles = steadier but laggier; smaller = faster but noisier; combine.\n- Price above MA60 = mid-term bullish; below MA250 (year line) = often a bear structure.\n- Practice: pullback to a key MA that holds + shrinking volume = good entry; excess deviation tends to fall back.\n\n\n> 📌 Golden cross buy / death cross sell is the simplified version; what really works is the pullback onto the MA.\n\n> ⚠️ This article is a methodological illustration and does not constitute any investment or trading advice. Markets are risky; decide with caution.\n";
				}
				async function compiledContent() {
					return await html();
				}
				function getHeadings() {
					return [{"depth":2,"slug":"ma-system-bullishbearish-alignment","text":"MA system: bullish/bearish alignment"},{"depth":2,"slug":"goldendeath-cross--ma-in-practice","text":"Golden/Death cross & MA in practice"}];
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
