import { c as createComponent, r as renderComponent, a as renderTemplate, u as unescapeHTML } from './astro/server_CYDbQRlG.mjs';
import 'piccolore';
import { $ as $$BlogPost } from './BlogPost_gsnonVj9.mjs';

const html = () => "<blockquote>\n<p>This is lesson-collection #07 of <em>Stock Knowledge 101</em>, merging the former kb20–kb22 (3 mini-lessons). Read in order.</p>\n</blockquote>\n<h2 id=\"three-financial-statements-overview\">Three financial statements overview</h2>\n<blockquote>\n<p>This is Lesson 20/31 of <em>Stock Knowledge 101</em> 〔Financials〕.</p>\n</blockquote>\n<ul>\n<li>Income statement: profit over a period (revenue−cost−expense=profit), shows earning power.</li>\n<li>Balance sheet: the ‘house’ at a point (assets=liabilities+equity), shows financial structure.</li>\n<li>Cash flow statement: cash in/out, split operating/investing/financing, shows real money.</li>\n<li>Read all three together: good profit but no cash (high receivables) = paper riches, beware.</li>\n</ul>\n<blockquote>\n<p>📌 Income statement tells a story, cash flow tells the truth, balance sheet is the foundation.</p>\n</blockquote>\n<h2 id=\"reading-the-income-statement\">Reading the income statement</h2>\n<blockquote>\n<p>This is Lesson 21/31 of <em>Stock Knowledge 101</em> 〔Financials〕.</p>\n</blockquote>\n<ul>\n<li>Core chain: revenue → COGS → gross margin → three expenses → operating profit → net profit.</li>\n<li>Gross margin=(revenue−COGS)/revenue; higher = more pricing power/moat.</li>\n<li>Look at attributable net profit, not total profit (the former is what shareholders earn).</li>\n<li>Watch trend and non-recurring gains (one-off asset sales should be stripped).</li>\n</ul>\n<blockquote>\n<p>📌 Gross margin decides life-or-death; attributable net = ownership; discount one-off gains.</p>\n</blockquote>\n<h2 id=\"reading-the-balance-sheet\">Reading the balance sheet</h2>\n<blockquote>\n<p>This is Lesson 22/31 of <em>Stock Knowledge 101</em> 〔Financials〕.</p>\n</blockquote>\n<ul>\n<li>Left = assets (where money went): cash, receivables, inventory, fixed assets, goodwill.</li>\n<li>Right = liabilities + equity (where money came from): debt, payables, retained earnings.</li>\n<li>Asset-liability ratio = total liabilities/total assets; >70% = heavy repayment pressure (varies by industry).</li>\n<li>Beware ‘high cash + high debt’ and huge goodwill (impairment landmine).</li>\n</ul>\n<blockquote>\n<p>📌 Three things: is leverage too high, is cash real, is goodwill a mine.</p>\n</blockquote>\n<blockquote>\n<p>⚠️ This article is a methodological illustration and does not constitute any investment or trading advice. Markets are risky; decide with caution.</p>\n</blockquote>";

				const frontmatter = {"title":"Financial statements: income & balance sheet","description":"Fundamentals · the three statements overview, then reading the income statement (profit) and balance sheet (assets).","layout":"../../../layouts/BlogPost.astro","series":"Stock Knowledge 101","free":true,"lang":"en","altLang":"中文","altHref":"/blog/K07","pubDate":"2026-08-11T00:00:00.000Z"};
				const file = "/Users/hangkai/WorkBuddy/Claw/stock-blog/src/pages/en/blog/K07.md";
				const url = "/stock-blog/en/blog/K07";
				function rawContent() {
					return "   \n                                                     \n                                                                                                                                   \n                                       \n                           \n          \n        \n           \n                  \n                   \n   \n\n> This is lesson-collection #07 of *Stock Knowledge 101*, merging the former kb20–kb22 (3 mini-lessons). Read in order.\n\n## Three financial statements overview\n\n>This is Lesson 20/31 of *Stock Knowledge 101* 〔Financials〕.\n\n- Income statement: profit over a period (revenue−cost−expense=profit), shows earning power.\n- Balance sheet: the 'house' at a point (assets=liabilities+equity), shows financial structure.\n- Cash flow statement: cash in/out, split operating/investing/financing, shows real money.\n- Read all three together: good profit but no cash (high receivables) = paper riches, beware.\n\n\n> 📌 Income statement tells a story, cash flow tells the truth, balance sheet is the foundation.\n\n## Reading the income statement\n\n>This is Lesson 21/31 of *Stock Knowledge 101* 〔Financials〕.\n\n- Core chain: revenue → COGS → gross margin → three expenses → operating profit → net profit.\n- Gross margin=(revenue−COGS)/revenue; higher = more pricing power/moat.\n- Look at attributable net profit, not total profit (the former is what shareholders earn).\n- Watch trend and non-recurring gains (one-off asset sales should be stripped).\n\n\n> 📌 Gross margin decides life-or-death; attributable net = ownership; discount one-off gains.\n\n## Reading the balance sheet\n\n>This is Lesson 22/31 of *Stock Knowledge 101* 〔Financials〕.\n\n- Left = assets (where money went): cash, receivables, inventory, fixed assets, goodwill.\n- Right = liabilities + equity (where money came from): debt, payables, retained earnings.\n- Asset-liability ratio = total liabilities/total assets; >70% = heavy repayment pressure (varies by industry).\n- Beware 'high cash + high debt' and huge goodwill (impairment landmine).\n\n\n> 📌 Three things: is leverage too high, is cash real, is goodwill a mine.\n\n> ⚠️ This article is a methodological illustration and does not constitute any investment or trading advice. Markets are risky; decide with caution.\n";
				}
				async function compiledContent() {
					return await html();
				}
				function getHeadings() {
					return [{"depth":2,"slug":"three-financial-statements-overview","text":"Three financial statements overview"},{"depth":2,"slug":"reading-the-income-statement","text":"Reading the income statement"},{"depth":2,"slug":"reading-the-balance-sheet","text":"Reading the balance sheet"}];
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
