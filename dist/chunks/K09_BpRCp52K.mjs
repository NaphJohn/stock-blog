import { c as createComponent, r as renderComponent, a as renderTemplate, u as unescapeHTML } from './astro/server_CYDbQRlG.mjs';
import 'piccolore';
import { $ as $$BlogPost } from './BlogPost_gsnonVj9.mjs';

const html = () => "<blockquote>\n<p>This is lesson-collection #09 of <em>Stock Knowledge 101</em>, merging the former kb26–kb28 (3 mini-lessons). Read in order.</p>\n</blockquote>\n<h2 id=\"pe-price-earnings-ratio\">PE price-earnings ratio</h2>\n<blockquote>\n<p>This is Lesson 26/31 of <em>Stock Knowledge 101</em> 〔Valuation〕.</p>\n</blockquote>\n<ul>\n<li>PE = price/eps; years to recoup at current earnings, lower = ‘cheaper’ (in theory).</li>\n<li>Static PE (last year), TTM (trailing 4Q, most used), dynamic (forecast this year).</li>\n<li>Cyclical stocks show lowest PE at profit peaks — a trap; loss-makers have no meaningful PE.</li>\n<li>PE only compares within the same industry and with growth; an isolated number means nothing.</li>\n</ul>\n<blockquote>\n<p>📌 Low PE ≠ cheap: cyclical PE is lowest at peaks (most dangerous); high-growth PE ≠ expensive.</p>\n</blockquote>\n<h2 id=\"pb-ps--cross-sectional-valuation\">PB, PS &#x26; cross-sectional valuation</h2>\n<blockquote>\n<p>This is Lesson 27/31 of <em>Stock Knowledge 101</em> 〔Valuation〕.</p>\n</blockquote>\n<ul>\n<li>PB = price/book value; suits asset-heavy sectors (banks/property) for liquidation value.</li>\n<li>PS = price/sales; suits not-yet-profitable high-growth (early SaaS/e-commerce).</li>\n<li>Never compare PE across industries; compare same track + historical percentile.</li>\n<li>Valuation percentile: where current PE/PB sits in its own 10%~90% history, more practical than absolute.</li>\n</ul>\n<blockquote>\n<p>📌 Pick the right ruler: profit-stable → PE, asset-heavy → PB, unprofitable → PS; watch historical percentile.</p>\n</blockquote>\n<h2 id=\"peg-and-dcf-simply\">PEG and DCF, simply</h2>\n<blockquote>\n<p>This is Lesson 28/31 of <em>Stock Knowledge 101</em> 〔Valuation〕.</p>\n</blockquote>\n<ul>\n<li>PEG = PE / earnings growth (%), PEG&#x3C;1 often seen as growth-matched valuation.</li>\n<li>PEG ties ‘expensive or not’ to ‘grows fast or not’, fairer than PE alone.</li>\n<li>DCF = discount future annual free cash flows to today; ultimate model but assumptions are very sensitive.</li>\n<li>Practice: rough-screen with PEG, set zones by historical valuation percentile, more operable than precise DCF.</li>\n</ul>\n<blockquote>\n<p>📌 PEG&#x3C;1 = good value-for-growth; DCF tells you valuation is future cash flows, but don’t worship precise numbers.</p>\n</blockquote>\n<blockquote>\n<p>⚠️ This article is a methodological illustration and does not constitute any investment or trading advice. Markets are risky; decide with caution.</p>\n</blockquote>";

				const frontmatter = {"title":"Valuation: PE, PB, PEG and DCF","description":"Valuation · PE, PB/PS cross-sectional valuation, plus a plain-language PEG and DCF.","layout":"../../../layouts/BlogPost.astro","series":"Stock Knowledge 101","free":true,"lang":"en","altLang":"中文","altHref":"/blog/K09","pubDate":"2026-08-11T00:00:00.000Z"};
				const file = "/Users/hangkai/WorkBuddy/Claw/stock-blog/src/pages/en/blog/K09.md";
				const url = "/stock-blog/en/blog/K09";
				function rawContent() {
					return "   \n                                       \n                                                                                                  \n                                       \n                           \n          \n        \n           \n                  \n                   \n   \n\n> This is lesson-collection #09 of *Stock Knowledge 101*, merging the former kb26–kb28 (3 mini-lessons). Read in order.\n\n## PE price-earnings ratio\n\n>This is Lesson 26/31 of *Stock Knowledge 101* 〔Valuation〕.\n\n- PE = price/eps; years to recoup at current earnings, lower = 'cheaper' (in theory).\n- Static PE (last year), TTM (trailing 4Q, most used), dynamic (forecast this year).\n- Cyclical stocks show lowest PE at profit peaks — a trap; loss-makers have no meaningful PE.\n- PE only compares within the same industry and with growth; an isolated number means nothing.\n\n\n> 📌 Low PE ≠ cheap: cyclical PE is lowest at peaks (most dangerous); high-growth PE ≠ expensive.\n\n## PB, PS & cross-sectional valuation\n\n>This is Lesson 27/31 of *Stock Knowledge 101* 〔Valuation〕.\n\n- PB = price/book value; suits asset-heavy sectors (banks/property) for liquidation value.\n- PS = price/sales; suits not-yet-profitable high-growth (early SaaS/e-commerce).\n- Never compare PE across industries; compare same track + historical percentile.\n- Valuation percentile: where current PE/PB sits in its own 10%~90% history, more practical than absolute.\n\n\n> 📌 Pick the right ruler: profit-stable → PE, asset-heavy → PB, unprofitable → PS; watch historical percentile.\n\n## PEG and DCF, simply\n\n>This is Lesson 28/31 of *Stock Knowledge 101* 〔Valuation〕.\n\n- PEG = PE / earnings growth (%), PEG<1 often seen as growth-matched valuation.\n- PEG ties 'expensive or not' to 'grows fast or not', fairer than PE alone.\n- DCF = discount future annual free cash flows to today; ultimate model but assumptions are very sensitive.\n- Practice: rough-screen with PEG, set zones by historical valuation percentile, more operable than precise DCF.\n\n\n> 📌 PEG<1 = good value-for-growth; DCF tells you valuation is future cash flows, but don't worship precise numbers.\n\n> ⚠️ This article is a methodological illustration and does not constitute any investment or trading advice. Markets are risky; decide with caution.\n";
				}
				async function compiledContent() {
					return await html();
				}
				function getHeadings() {
					return [{"depth":2,"slug":"pe-price-earnings-ratio","text":"PE price-earnings ratio"},{"depth":2,"slug":"pb-ps--cross-sectional-valuation","text":"PB, PS & cross-sectional valuation"},{"depth":2,"slug":"peg-and-dcf-simply","text":"PEG and DCF, simply"}];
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
