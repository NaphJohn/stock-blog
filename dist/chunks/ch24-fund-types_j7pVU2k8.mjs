import { c as createComponent, r as renderComponent, a as renderTemplate, u as unescapeHTML } from './astro/server_CYDbQRlG.mjs';
import 'piccolore';
import { $ as $$BlogPost } from './BlogPost_gsnonVj9.mjs';

const html = () => "<p>做定投、做配置，绕不开四类基金：<strong>行业基金、主动积极、债券基金、指数基金</strong>。它们看起来都是”基金”，但跟踪的东西、波动大小、赚的是什么钱，完全不同——买卖方法也必须分开。本文先把区别讲清，再各给一套带<strong>具体数字</strong>的买/卖纪律。</p>\n<blockquote>\n<p>本节为《基金策略》专栏第 24 节（免费），是对第 4 节”行业基金震荡市策略”的扩展与汇总。</p>\n</blockquote>\n<h2 id=\"一四类基金到底有什么区别\">一、四类基金到底有什么区别</h2>\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n<table><thead><tr><th>类型</th><th>跟踪 / 赚什么钱</th><th>波动</th><th>适合场景</th><th>例子</th></tr></thead><tbody><tr><td><strong>行业基金</strong>（赛道 ETF）</td><td>某一行业/主题指数（半导体、新能源、医药…）；赚<strong>行业景气 + 估值</strong></td><td>高（最刺激）</td><td>强势行业上”顺大势逆小势”</td><td>半导体 ETF、机器人 ETF、创新药 ETF</td></tr><tr><td><strong>指数基金</strong>（宽基 ETF）</td><td>宽基指数（沪深 300、科创 50、纳指 100…）；赚<strong>市场 β + 估值</strong></td><td>中</td><td>长期定投、估值网格</td><td>沪深 300ETF、科创 50ETF、标普 500ETF</td></tr><tr><td><strong>主动积极</strong>（主动偏股）</td><td>基金经理主动选股；赚<strong>超额收益 α</strong></td><td>中~高（看经理）</td><td>信赖经理、定投 + 回撤加仓</td><td>主动偏股基金</td></tr><tr><td><strong>债券基金</strong>（纯债 / 国债 ETF）</td><td>债券；赚<strong>票息 + 利率下行资本利得</strong></td><td>低（压舱石）</td><td>组合防守、与股市负相关</td><td>纯债基金、国债 ETF</td></tr></tbody></table>\n<p>一句话记忆：<strong>行业看景气、指数看估值、主动看经理、债券看利率</strong>。</p>\n<h2 id=\"二各自的买卖策略带具体数字\">二、各自的买卖策略（带具体数字）</h2>\n<h3 id=\"1-行业基金--均线三档买乖离三档卖详见第-4-节\">1. 行业基金 —— 均线三档买、乖离三档卖（详见第 4 节）</h3>\n<ul>\n<li><strong>买（三条件 + 分三笔）</strong>：净值连续 3 个月不创新低、且近 3 月成交量 > 过去 3 月 <strong>115%</strong>；20/30/60 日线多头、60 日线走平；回调前 2 月涨幅 &#x3C; <strong>20%</strong>。\n<ul>\n<li>回踩 <strong>20 日线下方、60 日线上方</strong> → 加 <strong>1 倍</strong>；</li>\n<li>回踩 <strong>30 日线下方</strong> → 加 <strong>1.5 倍</strong>；</li>\n<li>回踩 <strong>60 日线下方、120 日线上方</strong> → 加 <strong>2 倍</strong>。</li>\n</ul>\n</li>\n<li><strong>卖（乖离度纪律）</strong>：与 20 日线乖离 <strong>>5%</strong> 减 <strong>1/3</strong>；<strong>>8%</strong> 再减 <strong>1/3</strong>；<strong>>10%</strong> 清仓。</li>\n</ul>\n<h3 id=\"2-指数基金--估值百分位--网格--定投\">2. 指数基金 —— 估值百分位 + 网格 + 定投</h3>\n<ul>\n<li><strong>买</strong>：PE/PB 历史百分位 <strong>&#x3C;30%</strong> 时<strong>加倍定投</strong>；价格每下跌 <strong>5%</strong> 加 <strong>1 份</strong>（网格）；回踩 <strong>250 日线（年线）</strong> 加仓 1 倍。</li>\n<li><strong>卖</strong>：估值百分位 <strong>>70%</strong> 减仓 <strong>1/3</strong>；持有年化收益达 <strong>+15%</strong> 止盈 <strong>1/3</strong>；跌破年线且基本面恶化清仓。</li>\n<li><strong>节奏</strong>：定投基准 <strong>每周 1 份</strong>；网格步长 <strong>5%</strong>。</li>\n</ul>\n<h3 id=\"3-债券基金--利率周期--回撤加仓\">3. 债券基金 —— 利率周期 + 回撤加仓</h3>\n<ul>\n<li><strong>买</strong>：10 年国债收益率 <strong>>2.6%</strong>（利率高位）加仓；净值回撤 <strong>>1.5%</strong> 加 <strong>1 份</strong>；信用利差走阔时配置。</li>\n<li><strong>卖</strong>：10 年国债收益率 <strong>&#x3C;2.0%</strong>（利率见底）减仓；纯债持有年化 <strong>>4.5%</strong> 止盈；净值创新高减仓 <strong>1/3</strong>。</li>\n<li><strong>纪律</strong>：纯债年化目标 <strong>3%~4%</strong>；回撤 <strong>>2%</strong> 才加（避免在信用风险上抄底）。</li>\n</ul>\n<h3 id=\"4-主动积极--看经理--回撤--定投\">4. 主动积极 —— 看经理 + 回撤 + 定投</h3>\n<ul>\n<li><strong>买</strong>：经理 α 稳定（信息比率 <strong>>0.5</strong>）、最大回撤小于同类、每周定投；净值回撤 <strong>>15%</strong> 加 <strong>1 份</strong>。</li>\n<li><strong>卖</strong>：净值创新高减 <strong>10%</strong>；更换经理 / 风格漂移减仓 <strong>1/3</strong>；夏普比率 <strong>&#x3C;0.5</strong> 转入观察。</li>\n<li><strong>节奏</strong>：定投 <strong>每周 1 份</strong>；回撤加仓阈值 <strong>15%</strong>。</li>\n</ul>\n<h2 id=\"三一张表速查\">三、一张表速查</h2>\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n<table><thead><tr><th>类型</th><th>买入 / 加仓</th><th>卖出 / 减仓</th><th>关键数字</th></tr></thead><tbody><tr><td>行业基金</td><td>强势行业等回调：回踩 20 日线→加 1 倍；30 日线→1.5 倍；60 日线→2 倍</td><td>与 20 日线乖离 5%/8%/10% → 减 1/3 / 1/3 / 清仓</td><td>3 月不新低 + 量 >115% + 前 2 月涨幅 &#x3C;20%</td></tr><tr><td>指数基金</td><td>估值 &#x3C;30% 加倍定投；每跌 5% 加 1 份；回踩年线加 1 倍</td><td>估值 >70% 减 1/3；年化 +15% 止盈 1/3；破年线清仓</td><td>定投每周 1 份；网格步长 5%</td></tr><tr><td>债券基金</td><td>10Y 国债 >2.6% 加仓；回撤 >1.5% 加 1 份</td><td>10Y 国债 &#x3C;2.0% 减仓；年化 >4.5% 止盈；新高减 1/3</td><td>纯债年化 3%~4%；回撤 >2% 才加</td></tr><tr><td>主动积极</td><td>经理 α 稳 + 定投；回撤 >15% 加 1 份</td><td>新高减 10%；换经理减 1/3；夏普 &#x3C;0.5 观察</td><td>定投每周 1 份；回撤阈值 15%</td></tr></tbody></table>\n<h2 id=\"四怎么组合\">四、怎么组合</h2>\n<ul>\n<li><strong>压舱石</strong>：债券基金（低波动、与股市负相关）打底，目标组合不慌。</li>\n<li><strong>核心 β</strong>：指数基金长期定投，赚市场长期向上。</li>\n<li><strong>弹性 α</strong>：行业基金 + 主动积极做卫星，用本文的纪律高抛低吸，别一把梭。</li>\n<li>仓位比例参考《10 万怎么理财》的 <strong>5-3-2</strong>（5 防守 / 3 套利 / 2 定投），把”涨了敢卖、跌了敢买”做成例行动作。</li>\n</ul>\n<blockquote>\n<p>⚠️ 本文为方法框架示意，不构成任何投资或交易建议。市场有风险，决策需谨慎。</p>\n</blockquote>";

				const frontmatter = {"title":"四类基金的买卖策略对照：行业 / 主动 / 债券 / 指数","description":"定投与配置的核心标的有四类：行业基金、主动积极、债券基金、指数基金。本文讲清它们的区别，并各给一套带具体数字的买/卖纪律。","layout":"../../layouts/BlogPost.astro","series":"基金策略","free":true,"lang":"zh","altLang":"English","altHref":"/en/blog/ch24-fund-types","pubDate":"2026-08-11T00:00:00.000Z"};
				const file = "/Users/hangkai/WorkBuddy/Claw/stock-blog/src/pages/blog/ch24-fund-types.md";
				const url = "/stock-blog/blog/ch24-fund-types";
				function rawContent() {
					return "   \n                                      \n                                                                            \n                                    \n            \n          \n        \n                \n                                 \n                   \n   \n\n做定投、做配置，绕不开四类基金：**行业基金、主动积极、债券基金、指数基金**。它们看起来都是\"基金\"，但跟踪的东西、波动大小、赚的是什么钱，完全不同——买卖方法也必须分开。本文先把区别讲清，再各给一套带**具体数字**的买/卖纪律。\n\n> 本节为《基金策略》专栏第 24 节（免费），是对第 4 节\"行业基金震荡市策略\"的扩展与汇总。\n\n## 一、四类基金到底有什么区别\n\n| 类型 | 跟踪 / 赚什么钱 | 波动 | 适合场景 | 例子 |\n|---|---|---|---|---|\n| **行业基金**（赛道 ETF） | 某一行业/主题指数（半导体、新能源、医药…）；赚**行业景气 + 估值** | 高（最刺激） | 强势行业上\"顺大势逆小势\" | 半导体 ETF、机器人 ETF、创新药 ETF |\n| **指数基金**（宽基 ETF） | 宽基指数（沪深 300、科创 50、纳指 100…）；赚**市场 β + 估值** | 中 | 长期定投、估值网格 | 沪深 300ETF、科创 50ETF、标普 500ETF |\n| **主动积极**（主动偏股） | 基金经理主动选股；赚**超额收益 α** | 中~高（看经理） | 信赖经理、定投 + 回撤加仓 | 主动偏股基金 |\n| **债券基金**（纯债 / 国债 ETF） | 债券；赚**票息 + 利率下行资本利得** | 低（压舱石） | 组合防守、与股市负相关 | 纯债基金、国债 ETF |\n\n一句话记忆：**行业看景气、指数看估值、主动看经理、债券看利率**。\n\n## 二、各自的买卖策略（带具体数字）\n\n### 1. 行业基金 —— 均线三档买、乖离三档卖（详见第 4 节）\n\n- **买（三条件 + 分三笔）**：净值连续 3 个月不创新低、且近 3 月成交量 > 过去 3 月 **115%**；20/30/60 日线多头、60 日线走平；回调前 2 月涨幅 < **20%**。\n  - 回踩 **20 日线下方、60 日线上方** → 加 **1 倍**；\n  - 回踩 **30 日线下方** → 加 **1.5 倍**；\n  - 回踩 **60 日线下方、120 日线上方** → 加 **2 倍**。\n- **卖（乖离度纪律）**：与 20 日线乖离 **>5%** 减 **1/3**；**>8%** 再减 **1/3**；**>10%** 清仓。\n\n### 2. 指数基金 —— 估值百分位 + 网格 + 定投\n\n- **买**：PE/PB 历史百分位 **<30%** 时**加倍定投**；价格每下跌 **5%** 加 **1 份**（网格）；回踩 **250 日线（年线）** 加仓 1 倍。\n- **卖**：估值百分位 **>70%** 减仓 **1/3**；持有年化收益达 **+15%** 止盈 **1/3**；跌破年线且基本面恶化清仓。\n- **节奏**：定投基准 **每周 1 份**；网格步长 **5%**。\n\n### 3. 债券基金 —— 利率周期 + 回撤加仓\n\n- **买**：10 年国债收益率 **>2.6%**（利率高位）加仓；净值回撤 **>1.5%** 加 **1 份**；信用利差走阔时配置。\n- **卖**：10 年国债收益率 **<2.0%**（利率见底）减仓；纯债持有年化 **>4.5%** 止盈；净值创新高减仓 **1/3**。\n- **纪律**：纯债年化目标 **3%~4%**；回撤 **>2%** 才加（避免在信用风险上抄底）。\n\n### 4. 主动积极 —— 看经理 + 回撤 + 定投\n\n- **买**：经理 α 稳定（信息比率 **>0.5**）、最大回撤小于同类、每周定投；净值回撤 **>15%** 加 **1 份**。\n- **卖**：净值创新高减 **10%**；更换经理 / 风格漂移减仓 **1/3**；夏普比率 **<0.5** 转入观察。\n- **节奏**：定投 **每周 1 份**；回撤加仓阈值 **15%**。\n\n## 三、一张表速查\n\n| 类型 | 买入 / 加仓 | 卖出 / 减仓 | 关键数字 |\n|---|---|---|---|\n| 行业基金 | 强势行业等回调：回踩 20 日线→加 1 倍；30 日线→1.5 倍；60 日线→2 倍 | 与 20 日线乖离 5%/8%/10% → 减 1/3 / 1/3 / 清仓 | 3 月不新低 + 量 >115% + 前 2 月涨幅 <20% |\n| 指数基金 | 估值 <30% 加倍定投；每跌 5% 加 1 份；回踩年线加 1 倍 | 估值 >70% 减 1/3；年化 +15% 止盈 1/3；破年线清仓 | 定投每周 1 份；网格步长 5% |\n| 债券基金 | 10Y 国债 >2.6% 加仓；回撤 >1.5% 加 1 份 | 10Y 国债 <2.0% 减仓；年化 >4.5% 止盈；新高减 1/3 | 纯债年化 3%~4%；回撤 >2% 才加 |\n| 主动积极 | 经理 α 稳 + 定投；回撤 >15% 加 1 份 | 新高减 10%；换经理减 1/3；夏普 <0.5 观察 | 定投每周 1 份；回撤阈值 15% |\n\n## 四、怎么组合\n\n- **压舱石**：债券基金（低波动、与股市负相关）打底，目标组合不慌。\n- **核心 β**：指数基金长期定投，赚市场长期向上。\n- **弹性 α**：行业基金 + 主动积极做卫星，用本文的纪律高抛低吸，别一把梭。\n- 仓位比例参考《10 万怎么理财》的 **5-3-2**（5 防守 / 3 套利 / 2 定投），把\"涨了敢卖、跌了敢买\"做成例行动作。\n\n> ⚠️ 本文为方法框架示意，不构成任何投资或交易建议。市场有风险，决策需谨慎。\n";
				}
				async function compiledContent() {
					return await html();
				}
				function getHeadings() {
					return [{"depth":2,"slug":"一四类基金到底有什么区别","text":"一、四类基金到底有什么区别"},{"depth":2,"slug":"二各自的买卖策略带具体数字","text":"二、各自的买卖策略（带具体数字）"},{"depth":3,"slug":"1-行业基金--均线三档买乖离三档卖详见第-4-节","text":"1. 行业基金 —— 均线三档买、乖离三档卖（详见第 4 节）"},{"depth":3,"slug":"2-指数基金--估值百分位--网格--定投","text":"2. 指数基金 —— 估值百分位 + 网格 + 定投"},{"depth":3,"slug":"3-债券基金--利率周期--回撤加仓","text":"3. 债券基金 —— 利率周期 + 回撤加仓"},{"depth":3,"slug":"4-主动积极--看经理--回撤--定投","text":"4. 主动积极 —— 看经理 + 回撤 + 定投"},{"depth":2,"slug":"三一张表速查","text":"三、一张表速查"},{"depth":2,"slug":"四怎么组合","text":"四、怎么组合"}];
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
