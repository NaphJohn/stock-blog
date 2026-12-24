import { c as createComponent, r as renderComponent, a as renderTemplate, u as unescapeHTML } from './astro/server_CYDbQRlG.mjs';
import 'piccolore';
import { $ as $$BlogPost } from './BlogPost_gsnonVj9.mjs';

const html = () => "<blockquote>\n<p>This is lesson-collection #02 of <em>Stock Knowledge 101</em>, merging the former kb05–kb06 (2 mini-lessons). Read in order.</p>\n</blockquote>\n<h2 id=\"how-to-draw-trend-lines--use-channels\">How to draw trend lines &#x26; use channels</h2>\n<blockquote>\n<p>This is Lesson 5/31 of <em>Stock Knowledge 101</em> 〔Trend〕.</p>\n</blockquote>\n<ul>\n<li>Up trend line: connect successively higher lows; valid when price holds above it.</li>\n<li>Down trend line: connect successively lower highs; acts as resistance on rallies.</li>\n<li>Channel = trend line + parallel (upper rail = resistance, lower rail = support) for buy-low/sell-high.</li>\n<li>A valid breakdown/breakout (volume + close) often signals a trend reversal.</li>\n</ul>\n<blockquote>\n<p>📌 Trend is your friend: in an up channel, buy the lower rail — steadier than calling tops.</p>\n</blockquote>\n<h2 id=\"how-to-find-support--resistance\">How to find support &#x26; resistance</h2>\n<blockquote>\n<p>This is Lesson 6/31 of <em>Stock Knowledge 101</em> 〔Trend〕.</p>\n</blockquote>\n<ul>\n<li>Prior highs/lows: dense historical trading zones naturally become support(below)/resistance(above).</li>\n<li>Round numbers and moving averages (e.g., 60-day) often act as psychological levels.</li>\n<li>Gaps: the lower edge of an up-gap is support; the upper edge of a down-gap is resistance.</li>\n<li>Once support is broken it flips to resistance, and vice versa.</li>\n</ul>\n<blockquote>\n<p>📌 Find S/R by seeing where people previously traded, not by drawing lines from nothing.</p>\n</blockquote>\n<blockquote>\n<p>⚠️ This article is a methodological illustration and does not constitute any investment or trading advice. Markets are risky; decide with caution.</p>\n</blockquote>";

				const frontmatter = {"title":"Trend lines, channels, support & resistance","description":"Trend · how to draw an up trend line, use channels, and locate support & resistance.","layout":"../../../layouts/BlogPost.astro","series":"Stock Knowledge 101","free":true,"lang":"en","altLang":"中文","altHref":"/blog/K02","pubDate":"2026-08-11T00:00:00.000Z"};
				const file = "/Users/hangkai/WorkBuddy/Claw/stock-blog/src/pages/en/blog/K02.md";
				const url = "/stock-blog/en/blog/K02";
				function rawContent() {
					return "   \n                                                    \n                                                                                                   \n                                       \n                           \n          \n        \n           \n                  \n                   \n   \n\n> This is lesson-collection #02 of *Stock Knowledge 101*, merging the former kb05–kb06 (2 mini-lessons). Read in order.\n\n## How to draw trend lines & use channels\n\n>This is Lesson 5/31 of *Stock Knowledge 101* 〔Trend〕.\n\n- Up trend line: connect successively higher lows; valid when price holds above it.\n- Down trend line: connect successively lower highs; acts as resistance on rallies.\n- Channel = trend line + parallel (upper rail = resistance, lower rail = support) for buy-low/sell-high.\n- A valid breakdown/breakout (volume + close) often signals a trend reversal.\n\n\n> 📌 Trend is your friend: in an up channel, buy the lower rail — steadier than calling tops.\n\n## How to find support & resistance\n\n>This is Lesson 6/31 of *Stock Knowledge 101* 〔Trend〕.\n\n- Prior highs/lows: dense historical trading zones naturally become support(below)/resistance(above).\n- Round numbers and moving averages (e.g., 60-day) often act as psychological levels.\n- Gaps: the lower edge of an up-gap is support; the upper edge of a down-gap is resistance.\n- Once support is broken it flips to resistance, and vice versa.\n\n\n> 📌 Find S/R by seeing where people previously traded, not by drawing lines from nothing.\n\n> ⚠️ This article is a methodological illustration and does not constitute any investment or trading advice. Markets are risky; decide with caution.\n";
				}
				async function compiledContent() {
					return await html();
				}
				function getHeadings() {
					return [{"depth":2,"slug":"how-to-draw-trend-lines--use-channels","text":"How to draw trend lines & use channels"},{"depth":2,"slug":"how-to-find-support--resistance","text":"How to find support & resistance"}];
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
