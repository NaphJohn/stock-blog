import { c as createComponent, r as renderComponent, a as renderTemplate, u as unescapeHTML } from './astro/server_CYDbQRlG.mjs';
import 'piccolore';
import { $ as $$BlogPost } from './BlogPost_gsnonVj9.mjs';

const html = () => "<blockquote>\n<p>This is lesson-collection #08 of <em>Stock Knowledge 101</em>, merging the former kb23–kb25 (3 mini-lessons). Read in order.</p>\n</blockquote>\n<h2 id=\"reading-the-cash-flow-statement\">Reading the cash flow statement</h2>\n<blockquote>\n<p>This is Lesson 23/31 of <em>Stock Knowledge 101</em> 〔Financials〕.</p>\n</blockquote>\n<ul>\n<li>Operating cash flow: main-business cash; sustained positive = healthy; negative = warning.</li>\n<li>Investing cash flow: expansion/M&#x26;A usually negative (spending); judge with strategy.</li>\n<li>Financing cash flow: borrowing/issuance positive, dividends/repayment negative.</li>\n<li>Free cash flow = operating CFO − capex; long-term positive and growing = quality cash cow.</li>\n</ul>\n<blockquote>\n<p>📌 Net profit can be dressed up; operating cash flow is hard to fake; long divergence needs explanation.</p>\n</blockquote>\n<h2 id=\"roe-and-dupont-analysis\">ROE and DuPont analysis</h2>\n<blockquote>\n<p>This is Lesson 24/31 of <em>Stock Knowledge 101</em> 〔Financials〕.</p>\n</blockquote>\n<ul>\n<li>ROE = net profit/equity; how much a shareholder earns per 1 yuan, Buffett’s favourite.</li>\n<li>DuPont: ROE = net margin × asset turnover × equity multiplier (leverage).</li>\n<li>High ROE from high margin (Moutai) is steadiest; from high leverage (banks) carries risk.</li>\n<li>Long-term (e.g., 5 yrs) ROE>15% and stable usually flags a good business.</li>\n</ul>\n<blockquote>\n<p>📌 Good company = high ROE and sustainable; use DuPont to see which of margin/efficiency/leverage props it up.</p>\n</blockquote>\n<h2 id=\"growth--quality-metrics\">Growth &#x26; quality metrics</h2>\n<blockquote>\n<p>This is Lesson 25/31 of <em>Stock Knowledge 101</em> 〔Financials〕.</p>\n</blockquote>\n<ul>\n<li>Revenue/earnings growth: is the company getting bigger and stronger; watch base effects.</li>\n<li>Operating CFO / net profit (cash-collection ratio): closer to 1 better, profit has cash behind it.</li>\n<li>R&#x26;D expense ratio: for tech/semis, input intensity decides future competitiveness.</li>\n<li>Receivables growing faster than revenue = possibly inflating sales on credit; quality suspect.</li>\n</ul>\n<blockquote>\n<p>📌 Growth = growth rate, quality = cash-collection ratio; receivables outrunning revenue is a red flag.</p>\n</blockquote>\n<blockquote>\n<p>⚠️ This article is a methodological illustration and does not constitute any investment or trading advice. Markets are risky; decide with caution.</p>\n</blockquote>";

				const frontmatter = {"title":"Cash flow, ROE and growth","description":"Fundamentals · cash flow statement (real cash), ROE & DuPont (shareholder return), growth & quality metrics.","layout":"../../../layouts/BlogPost.astro","series":"Stock Knowledge 101","free":true,"lang":"en","altLang":"中文","altHref":"/blog/K08","pubDate":"2026-08-11T00:00:00.000Z"};
				const file = "/Users/hangkai/WorkBuddy/Claw/stock-blog/src/pages/en/blog/K08.md";
				const url = "/stock-blog/en/blog/K08";
				function rawContent() {
					return "   \n                                  \n                                                                                                                           \n                                       \n                           \n          \n        \n           \n                  \n                   \n   \n\n> This is lesson-collection #08 of *Stock Knowledge 101*, merging the former kb23–kb25 (3 mini-lessons). Read in order.\n\n## Reading the cash flow statement\n\n>This is Lesson 23/31 of *Stock Knowledge 101* 〔Financials〕.\n\n- Operating cash flow: main-business cash; sustained positive = healthy; negative = warning.\n- Investing cash flow: expansion/M&A usually negative (spending); judge with strategy.\n- Financing cash flow: borrowing/issuance positive, dividends/repayment negative.\n- Free cash flow = operating CFO − capex; long-term positive and growing = quality cash cow.\n\n\n> 📌 Net profit can be dressed up; operating cash flow is hard to fake; long divergence needs explanation.\n\n## ROE and DuPont analysis\n\n>This is Lesson 24/31 of *Stock Knowledge 101* 〔Financials〕.\n\n- ROE = net profit/equity; how much a shareholder earns per 1 yuan, Buffett's favourite.\n- DuPont: ROE = net margin × asset turnover × equity multiplier (leverage).\n- High ROE from high margin (Moutai) is steadiest; from high leverage (banks) carries risk.\n- Long-term (e.g., 5 yrs) ROE>15% and stable usually flags a good business.\n\n\n> 📌 Good company = high ROE and sustainable; use DuPont to see which of margin/efficiency/leverage props it up.\n\n## Growth & quality metrics\n\n>This is Lesson 25/31 of *Stock Knowledge 101* 〔Financials〕.\n\n- Revenue/earnings growth: is the company getting bigger and stronger; watch base effects.\n- Operating CFO / net profit (cash-collection ratio): closer to 1 better, profit has cash behind it.\n- R&D expense ratio: for tech/semis, input intensity decides future competitiveness.\n- Receivables growing faster than revenue = possibly inflating sales on credit; quality suspect.\n\n\n> 📌 Growth = growth rate, quality = cash-collection ratio; receivables outrunning revenue is a red flag.\n\n> ⚠️ This article is a methodological illustration and does not constitute any investment or trading advice. Markets are risky; decide with caution.\n";
				}
				async function compiledContent() {
					return await html();
				}
				function getHeadings() {
					return [{"depth":2,"slug":"reading-the-cash-flow-statement","text":"Reading the cash flow statement"},{"depth":2,"slug":"roe-and-dupont-analysis","text":"ROE and DuPont analysis"},{"depth":2,"slug":"growth--quality-metrics","text":"Growth & quality metrics"}];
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
