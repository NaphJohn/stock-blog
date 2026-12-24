import { c as createComponent, r as renderComponent, a as renderTemplate, u as unescapeHTML } from './astro/server_CYDbQRlG.mjs';
import 'piccolore';
import { $ as $$BlogPost } from './BlogPost_gsnonVj9.mjs';

const html = () => "<blockquote>\n<p>This is lesson-collection #03 of <em>Stock Knowledge 101</em>, merging the former kb07–kb08 (2 mini-lessons). Read in order.</p>\n</blockquote>\n<h2 id=\"volume--basic-volume-price-relationships\">Volume &#x26; basic volume-price relationships</h2>\n<blockquote>\n<p>This is Lesson 7/31 of <em>Stock Knowledge 101</em> 〔Volume-Price〕.</p>\n</blockquote>\n<ul>\n<li>Volume = shares traded per unit time, reflecting participation.</li>\n<li>Price up + volume up: healthy, funded rally; price up + volume down: weak, caution.</li>\n<li>Price down + volume up: panic or distribution; price down + volume down: selling eases, may stabilise.</li>\n<li>Low-volume launch at lows, high-volume stall at highs are the two key turning signals.</li>\n</ul>\n<blockquote>\n<p>📌 Price is the result, volume is the evidence; rallies without volume are often fake breakouts.</p>\n</blockquote>\n<h2 id=\"volume-price-divergence-an-early-warning\">Volume-price divergence: an early warning</h2>\n<blockquote>\n<p>This is Lesson 8/31 of <em>Stock Knowledge 101</em> 〔Volume-Price〕.</p>\n</blockquote>\n<ul>\n<li>Top divergence: price makes new highs but volume/momentum fails to → upside exhaustion.</li>\n<li>Bottom divergence: price makes new lows but volume/indicator doesn’t → downside easing, possible bottom.</li>\n<li>Divergence isn’t an instant reversal but a warning that the trend may be loosening; wait for confirmation.</li>\n<li>MACD/RSI divergences are more objective than volume alone; watch both.</li>\n</ul>\n<blockquote>\n<p>📌 Divergence = price fights the evidence; when they fight long enough, one side yields.</p>\n</blockquote>\n<blockquote>\n<p>⚠️ This article is a methodological illustration and does not constitute any investment or trading advice. Markets are risky; decide with caution.</p>\n</blockquote>";

				const frontmatter = {"title":"Volume and the price-volume relationship","description":"Volume-Price · what volume is, how price and volume confirm each other, and volume-price divergence as an early reversal warning.","layout":"../../../layouts/BlogPost.astro","series":"Stock Knowledge 101","free":true,"lang":"en","altLang":"中文","altHref":"/blog/K03","pubDate":"2026-08-11T00:00:00.000Z"};
				const file = "/Users/hangkai/WorkBuddy/Claw/stock-blog/src/pages/en/blog/K03.md";
				const url = "/stock-blog/en/blog/K03";
				function rawContent() {
					return "   \n                                                 \n                                                                                                                                                \n                                       \n                           \n          \n        \n           \n                  \n                   \n   \n\n> This is lesson-collection #03 of *Stock Knowledge 101*, merging the former kb07–kb08 (2 mini-lessons). Read in order.\n\n## Volume & basic volume-price relationships\n\n>This is Lesson 7/31 of *Stock Knowledge 101* 〔Volume-Price〕.\n\n- Volume = shares traded per unit time, reflecting participation.\n- Price up + volume up: healthy, funded rally; price up + volume down: weak, caution.\n- Price down + volume up: panic or distribution; price down + volume down: selling eases, may stabilise.\n- Low-volume launch at lows, high-volume stall at highs are the two key turning signals.\n\n\n> 📌 Price is the result, volume is the evidence; rallies without volume are often fake breakouts.\n\n## Volume-price divergence: an early warning\n\n>This is Lesson 8/31 of *Stock Knowledge 101* 〔Volume-Price〕.\n\n- Top divergence: price makes new highs but volume/momentum fails to → upside exhaustion.\n- Bottom divergence: price makes new lows but volume/indicator doesn't → downside easing, possible bottom.\n- Divergence isn't an instant reversal but a warning that the trend may be loosening; wait for confirmation.\n- MACD/RSI divergences are more objective than volume alone; watch both.\n\n\n> 📌 Divergence = price fights the evidence; when they fight long enough, one side yields.\n\n> ⚠️ This article is a methodological illustration and does not constitute any investment or trading advice. Markets are risky; decide with caution.\n";
				}
				async function compiledContent() {
					return await html();
				}
				function getHeadings() {
					return [{"depth":2,"slug":"volume--basic-volume-price-relationships","text":"Volume & basic volume-price relationships"},{"depth":2,"slug":"volume-price-divergence-an-early-warning","text":"Volume-price divergence: an early warning"}];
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
