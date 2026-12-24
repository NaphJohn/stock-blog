import { c as createComponent, r as renderComponent, a as renderTemplate, u as unescapeHTML } from './astro/server_CYDbQRlG.mjs';
import 'piccolore';
import { $ as $$BlogPost } from './BlogPost_gsnonVj9.mjs';

const html = () => "<blockquote>\n<p>This is lesson-collection #10 of <em>Stock Knowledge 101</em>, merging the former kb29–kb31 (3 mini-lessons). Read in order.</p>\n</blockquote>\n<h2 id=\"dividends-yield--buybacks\">Dividends, yield &#x26; buybacks</h2>\n<blockquote>\n<p>This is Lesson 29/31 of <em>Stock Knowledge 101</em> 〔Dividends〕.</p>\n</blockquote>\n<ul>\n<li>Dividend yield = dividend per share / price, cash return; high-dividend stocks are often anchors.</li>\n<li>Payout ratio = dividend/net profit, how much profit returned to shareholders.</li>\n<li>Buyback: company repurchases its own stock, directly lifts per-share value; rising in A-shares.</li>\n<li>High yield ≠ blind buy: when price crashes yield looks inflated; confirm dividend is sustainable.</li>\n</ul>\n<blockquote>\n<p>📌 Yield shows cash return, but first ask is the dividend sustainable; buyback is another form of reward.</p>\n</blockquote>\n<h2 id=\"position-sizing--staggered-buying\">Position sizing &#x26; staggered buying</h2>\n<blockquote>\n<p>This is Lesson 30/31 of <em>Stock Knowledge 101</em> 〔Position〕.</p>\n</blockquote>\n<ul>\n<li>Staggered buying: don’t go all-in; split 3~5 tranches at different prices/times to average down.</li>\n<li>Single-name cap: one stock ideally ≤10%~15% of portfolio to avoid one landmine sinking it.</li>\n<li>Pyramid adding: the lower it falls, the larger each tranche; inverted pyramid is most dangerous.</li>\n<li>Keep cash: always reserve 10%~30% for black swans and opportunities.</li>\n</ul>\n<blockquote>\n<p>📌 Never fill the first tranche; position management keeps you alive more than maximising gains.</p>\n</blockquote>\n<h2 id=\"stop-loss-take-profit--common-pitfalls\">Stop-loss, take-profit &#x26; common pitfalls</h2>\n<blockquote>\n<p>This is Lesson 31/31 of <em>Stock Knowledge 101</em> 〔Risk〕.</p>\n</blockquote>\n<ul>\n<li>Stop loss: set in advance where you admit the call was wrong; execute mechanically (e.g., −8%~−10%).</li>\n<li>Take profit: when target reached, trim in batches (e.g., sell 1/3 at +30%); don’t ride the round-trip.</li>\n<li>Trap 1 chase rallies/sell panics: emotional trading is the enemy.</li>\n<li>Trap 2 confirmation bias; Trap 3 all-in with no cash buffer.</li>\n</ul>\n<blockquote>\n<p>📌 Discipline > prediction: think ‘what if I’m wrong’ before ‘how much I’ll make if right’.</p>\n</blockquote>\n<blockquote>\n<p>⚠️ This article is a methodological illustration and does not constitute any investment or trading advice. Markets are risky; decide with caution.</p>\n</blockquote>";

				const frontmatter = {"title":"Dividends, position sizing and stop-loss","description":"Risk · dividend yield & buybacks, position sizing & staggered buying, stop-loss/take-profit & pitfalls.","layout":"../../../layouts/BlogPost.astro","series":"Stock Knowledge 101","free":true,"lang":"en","altLang":"中文","altHref":"/blog/K10","pubDate":"2026-08-11T00:00:00.000Z"};
				const file = "/Users/hangkai/WorkBuddy/Claw/stock-blog/src/pages/en/blog/K10.md";
				const url = "/stock-blog/en/blog/K10";
				function rawContent() {
					return "   \n                                                 \n                                                                                                                      \n                                       \n                           \n          \n        \n           \n                  \n                   \n   \n\n> This is lesson-collection #10 of *Stock Knowledge 101*, merging the former kb29–kb31 (3 mini-lessons). Read in order.\n\n## Dividends, yield & buybacks\n\n>This is Lesson 29/31 of *Stock Knowledge 101* 〔Dividends〕.\n\n- Dividend yield = dividend per share / price, cash return; high-dividend stocks are often anchors.\n- Payout ratio = dividend/net profit, how much profit returned to shareholders.\n- Buyback: company repurchases its own stock, directly lifts per-share value; rising in A-shares.\n- High yield ≠ blind buy: when price crashes yield looks inflated; confirm dividend is sustainable.\n\n\n> 📌 Yield shows cash return, but first ask is the dividend sustainable; buyback is another form of reward.\n\n## Position sizing & staggered buying\n\n>This is Lesson 30/31 of *Stock Knowledge 101* 〔Position〕.\n\n- Staggered buying: don't go all-in; split 3~5 tranches at different prices/times to average down.\n- Single-name cap: one stock ideally ≤10%~15% of portfolio to avoid one landmine sinking it.\n- Pyramid adding: the lower it falls, the larger each tranche; inverted pyramid is most dangerous.\n- Keep cash: always reserve 10%~30% for black swans and opportunities.\n\n\n> 📌 Never fill the first tranche; position management keeps you alive more than maximising gains.\n\n## Stop-loss, take-profit & common pitfalls\n\n>This is Lesson 31/31 of *Stock Knowledge 101* 〔Risk〕.\n\n- Stop loss: set in advance where you admit the call was wrong; execute mechanically (e.g., −8%~−10%).\n- Take profit: when target reached, trim in batches (e.g., sell 1/3 at +30%); don't ride the round-trip.\n- Trap 1 chase rallies/sell panics: emotional trading is the enemy.\n- Trap 2 confirmation bias; Trap 3 all-in with no cash buffer.\n\n\n> 📌 Discipline > prediction: think 'what if I'm wrong' before 'how much I'll make if right'.\n\n> ⚠️ This article is a methodological illustration and does not constitute any investment or trading advice. Markets are risky; decide with caution.\n";
				}
				async function compiledContent() {
					return await html();
				}
				function getHeadings() {
					return [{"depth":2,"slug":"dividends-yield--buybacks","text":"Dividends, yield & buybacks"},{"depth":2,"slug":"position-sizing--staggered-buying","text":"Position sizing & staggered buying"},{"depth":2,"slug":"stop-loss-take-profit--common-pitfalls","text":"Stop-loss, take-profit & common pitfalls"}];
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
