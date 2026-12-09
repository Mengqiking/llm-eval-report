'use strict';

const copy = {
  zh: {
    skip: '跳到报告', brand: '模型评测', source: '查看源码 ↗', actions: '报告选项',
    title: '模型 API 评测报告',
    intro: '三份报告复用同一批合成请求。对比分数、权重与逐条证据，追踪一个指标怎样改变综合分。',
    print: '打印 / 保存 PDF', scenarios: '演示场景', reportControls: '比较设置', summary: '评测结果',
    standard: '常规评测', quick: '快速评测', unreported: '网关缺少缓存字段', none: '不比较',
    guides: [
      ['跳过缓存阶段', '核对其余维度怎样重新分配权重。'],
      ['网关漏报字段', '对照已上报的零值与缺失值。'],
      ['HTTP 200 空流', '找出没有进入评分的请求。']
    ],
    current: '当前报告', compare: '对照报告', grade: '综合等级', valid: '有效输出', requests: '合成请求',
    totalDelta: '对照减当前', points: '分',
    coverage: '两份报告的评分覆盖不同，综合分差包含权重重分配。',
    scores: '五维评分', scoreLead: '每项贡献等于得分乘以有效权重。选择一项展开计算依据。',
    dimension: '维度', score: '得分', weight: '有效权重', contribution: '当前贡献',
    otherContribution: '对照贡献', delta: '贡献差', rawWeight: '原始权重', rawFeatureWeight: '原始占比',
    metric: {speed: '响应速度', throughput: '吞吐能力', cache: '前缀缓存效率', stability: '稳定性', features: '功能完整性'},
    method: {
      speed: '对有效请求的首 token 延迟排序，取 P95 对应样本，再按速度锚点插值。',
      throughput: '将观测窗内有效请求的输入与输出 token 总数折算为每分钟，再按吞吐锚点插值。',
      cache: '第一轮只做预热。缓存效率等于热轮次的缓存 token 总数除以可命中前缀 token 总数。',
      stability: 'HTTP 200 并且取得首 token 才计为有效请求。成功率低于 50% 时，稳定性得分再乘 0.7。',
      features: '只对取得有效结果的探测项按权重加权平均。未测项从分母中排除。'
    },
    p95: '首 token 延迟 P95', nearestRank: '按延迟升序的百分位秩', tokens: 'token', perMinute: '每分钟 token',
    result: '结果', sample: '样本', ttft: '首 token / ms', input: '输入 token', output: '输出 token',
    all: '全部', accepted: '有效', excluded: '未计入', rateLimit: '限流', emptyStream: '空流', httpError: 'HTTP 失败',
    p95Sample: 'P95 样本', successRate: '有效请求率', reported: '已上报', notReported: '未上报', skipped: '未执行',
    notMeasured: '未测', warm: '热请求', warmup: '预热', cacheUnknown: '网关未提供缓存 token，无法计算缓存效率。',
    cacheSkipped: '快速模式跳过了这一步。选择常规报告可查看缓存轮次。',
    round: '轮次', prefix: '可命中前缀', cacheTokens: '缓存 token', cacheEfficiency: '固定前缀效率',
    features: {tool_call: '工具调用', video_input: '视频输入', multi_turn: '多轮对话', long_context: '长上下文', stream_support: '流式输出', disable_thinking: '关闭独立思考'},
    feature: '探测项', featureBase: '参与计分的原始权重', featureWeighted: '加权得分'
  },
  en: {
    skip: 'Skip to report', brand: 'Model evaluation', source: 'View source ↗', actions: 'Report options',
    title: 'LLM API evaluation report',
    intro: 'Three reports replay the same synthetic requests. Compare scores, weights, and individual records to see what changes the total.',
    print: 'Print / save PDF', scenarios: 'Demo scenarios', reportControls: 'Comparison settings', summary: 'Evaluation results',
    standard: 'Standard evaluation', quick: 'Quick evaluation', unreported: 'Gateway omits cache field', none: 'No comparison',
    guides: [
      ['Cache stage skipped', 'See how the remaining dimensions are reweighted.'],
      ['Cache field missing', 'Compare a reported zero with a missing value.'],
      ['HTTP 200 with no output', 'Find the requests excluded from scoring.']
    ],
    current: 'Current report', compare: 'Compare with', grade: 'Overall grade', valid: 'Valid outputs', requests: 'Synthetic requests',
    totalDelta: 'Comparison minus current', points: 'pts',
    coverage: 'The reports score different sets of metrics. The difference includes weight redistribution.',
    scores: 'Five scoring dimensions', scoreLead: 'Each contribution is the score multiplied by its effective weight. Select a dimension to see how it was scored.',
    dimension: 'Dimension', score: 'Score', weight: 'Effective weight', contribution: 'Current points',
    otherContribution: 'Comparison points', delta: 'Point change', rawWeight: 'Raw weight', rawFeatureWeight: 'Raw share',
    metric: {speed: 'Response speed', throughput: 'Throughput', cache: 'Prefix cache efficiency', stability: 'Stability', features: 'Feature coverage'},
    method: {
      speed: 'Sort valid requests by time to first token, select the P95 request, and interpolate the score between the latency anchors.',
      throughput: 'Convert the input and output tokens from valid requests to a per-minute rate, then interpolate the score between the throughput anchors.',
      cache: 'The first round warms the cache. Prefix efficiency divides cached tokens by cacheable prefix tokens across the warm rounds.',
      stability: 'A request counts as valid when it has HTTP 200 and a measured time to first token. Below a 50% success rate, the stability score is multiplied by 0.7.',
      features: 'The score is a weighted average of probes with valid results. Unmeasured probes are excluded from the denominator.'
    },
    p95: 'Time to first token, P95', nearestRank: 'Rank in ascending latency order', tokens: 'tokens', perMinute: 'Tokens per minute',
    result: 'Result', sample: 'Sample', ttft: 'First token / ms', input: 'Input tokens', output: 'Output tokens',
    all: 'All', accepted: 'Valid', excluded: 'Excluded', rateLimit: 'Rate limited', emptyStream: 'Empty stream', httpError: 'HTTP failure',
    p95Sample: 'P95 sample', successRate: 'Valid request rate', reported: 'Reported', notReported: 'Unreported', skipped: 'Skipped',
    notMeasured: 'Unmeasured', warm: 'Warm request', warmup: 'Warm-up', cacheUnknown: 'The gateway omitted cached token usage, so the report could not calculate prefix efficiency.',
    cacheSkipped: 'Quick mode skipped this stage. Select the standard report to see the cache rounds.',
    round: 'Round', prefix: 'Cacheable prefix', cacheTokens: 'Cached tokens', cacheEfficiency: 'Prefix efficiency',
    features: {tool_call: 'Tool calling', video_input: 'Video input', multi_turn: 'Multi-turn chat', long_context: 'Long context', stream_support: 'Streaming', disable_thinking: 'Disable separate reasoning'},
    feature: 'Probe', featureBase: 'Raw weight measured', featureWeighted: 'Weighted score'
  }
};

const el = id => document.getElementById(id);
const query = new URLSearchParams(location.search);
const defaults = {report: 'standard', compare: 'quick', metric: 'cache', filter: 'all'};
const demos = [
  {report: 'standard', compare: 'quick', metric: 'cache', filter: 'all'},
  {report: 'standard', compare: 'unreported', metric: 'cache', filter: 'all'},
  {report: 'standard', compare: 'none', metric: 'stability', filter: 'excluded'}
];
const byScenario = new Map(reports.map(report => [report.scenario, report]));
const metricKeys = reports[0].dimensions.map(dim => dim.key);
const filters = ['all', 'accepted', 'excluded'];
const state = {
  lang: query.get('lang') === 'en' ? 'en' : 'zh',
  report: byScenario.has(query.get('report')) ? query.get('report') : defaults.report,
  compare: query.get('compare') === 'none' || byScenario.has(query.get('compare')) ? query.get('compare') : defaults.compare,
  metric: metricKeys.includes(query.get('metric')) ? query.get('metric') : defaults.metric,
  filter: filters.includes(query.get('filter')) ? query.get('filter') : defaults.filter
};

let t = copy[state.lang];
let locale = state.lang === 'en' ? 'en' : 'zh-CN';
const number = (n, decimals = 0) => new Intl.NumberFormat(locale, {
  minimumFractionDigits: decimals, maximumFractionDigits: decimals
}).format(n);
const percent = share => new Intl.NumberFormat(locale, {style: 'percent', maximumFractionDigits: 2}).format(share);
const signed = value => new Intl.NumberFormat(locale, {
  minimumFractionDigits: 1, maximumFractionDigits: 1, signDisplay: 'exceptZero'
}).format(value);
const points = dim => dim.score === null ? 0 : dim.score * dim.weight;
const reportName = report => t[report.scenario] || report.label;
const scoreValue = dim => dim.score === null ? t.notMeasured : number(dim.score, 1);
const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);

function table(headers, rows, className = '') {
  const scoreTable = className === 'score-scroll';
  const label = scoreTable ? t.scores : t.metric[state.metric];
  const scoreStyle = headers.length > 4 ? 'score-table has-comparison' : 'score-table';
  return `<div class="scroll ${className}" role="region" aria-label="${escape(label)}" tabindex="0"><table class="${scoreTable ? scoreStyle : ''}">
    <thead><tr>${headers.map((header, index) => `<th scope="col" class="${scoreTable && index ? 'numeric' : ''}">${escape(header)}</th>`).join('')}</tr></thead>
    <tbody>${rows.join('')}</tbody>
  </table></div>`;
}

function metricRow(heading, cells) {
  return `<tr><th scope="row">${heading}</th>${cells.map(cell => `<td>${cell}</td>`).join('')}</tr>`;
}

function calculation(label, result, context = '') {
  return `<div class="calculation"><span>${escape(label)}</span><b>${escape(result)}</b>${context ? `<small>${escape(context)}</small>` : ''}</div>`;
}

function summaryItem(label, result, context) {
  return `<div><span>${escape(label)}</span><strong>${escape(result)}</strong><small>${escape(context)}</small></div>`;
}

function renderScores(report, other) {
  const headers = [t.dimension, t.score, t.weight, t.contribution];
  if (other) headers.push(t.otherContribution, t.delta);
  const rows = report.dimensions.map(dim => {
    const active = dim.key === state.metric;
    const currentPoints = points(dim);
    const weight = escape(percent(dim.weight));
    const raw = escape(percent(dim.raw_weight));
    const comparison = other?.dimensions.find(candidate => candidate.key === dim.key);
    const comparisonPoints = comparison ? points(comparison) : 0;
    const delta = comparisonPoints - currentPoints;
    const comparisonCells = comparison ? `<td class="numeric">
      ${number(comparisonPoints, 1)} <small class="raw-weight">${escape(scoreValue(comparison))} × ${escape(percent(comparison.weight))}</small></td>
      <td class="numeric ${delta >= 0.05 ? 'delta-up' : delta <= -0.05 ? 'delta-down' : ''}">${signed(delta)}</td>` : '';
    return `<tr class="${active ? 'active' : ''}"><th scope="row">
        <button type="button" data-metric="${escape(dim.key)}" aria-pressed="${active}">${escape(t.metric[dim.key])}</button>
      </th>
      <td class="numeric ${dim.score === null ? 'empty' : ''}">${escape(scoreValue(dim))}</td>
      <td class="numeric" title="${escape(t.rawWeight)} ${raw}">${weight}${weight === raw ? '' : ` <small class="raw-weight">${escape(t.rawWeight)} ${raw}</small>`}</td>
      <td class="numeric">${number(currentPoints, 1)}</td>${comparisonCells}</tr>`;
  });
  el('score-table').innerHTML = table(headers, rows, 'score-scroll');
}

function requestEvidence(report) {
  const evidence = report.evidence;
  const basis = evidence.scoring_basis;
  const accepted = new Set(basis.accepted_requests);
  const cases = evidence.requests.length;
  const counts = {all: cases, accepted: accepted.size, excluded: cases - accepted.size};
  const compact = state.metric === 'stability';
  let calculations;
  if (state.metric === 'speed') {
    const p95 = evidence.requests.find(row => row.id === basis.p95_request);
    calculations = calculation(t.p95, p95 ? `${number(p95.ttft_ms)} ms · ${p95.id}` : t.notMeasured,
      p95 ? `${t.nearestRank} ${basis.p95_rank} / ${accepted.size}` : '');
  } else if (state.metric === 'throughput') {
    const tpm = basis.throughput_tokens * 60 / evidence.window_s;
    calculations = calculation(t.perMinute, number(tpm),
      `${number(basis.throughput_tokens)} ${t.tokens} ÷ ${evidence.window_s} s × 60`);
  } else {
    calculations = calculation(t.successRate, percent(accepted.size / cases), `${accepted.size} / ${cases}`);
  }

  const getResult = row => {
    if (accepted.has(row.id)) return row.id === basis.p95_request && state.metric === 'speed' ? ['ok', t.p95Sample] : ['ok', t.accepted];
    if (row.status === 429) return ['warn', t.rateLimit];
    return ['warn', row.status === 200 ? t.emptyStream : t.httpError];
  };
  const rows = evidence.requests
    .filter(row => state.filter === 'all' || accepted.has(row.id) === (state.filter === 'accepted'))
    .map(row => {
      const [kind, result] = getResult(row);
      const cells = [row.status, resultTag(kind, result), row.ttft_ms ?? '—'];
      if (!compact) cells.push(number(row.input), number(row.output));
      return metricRow(`<code>${escape(row.id)}</code>`, cells);
    });
  const buttons = filters.map(filter =>
    `<button type="button" data-filter="${filter}" aria-pressed="${state.filter === filter}">${escape(t[filter])} · ${counts[filter]}</button>`);
  const headers = [t.sample, 'HTTP', t.result, t.ttft];
  if (!compact) headers.push(t.input, t.output);
  return `<div class="calculations">${calculations}</div><div class="request-filters">${buttons.join('')}</div>
    ${table(headers, rows, compact ? 'evidence-data compact-evidence' : 'evidence-data')}`;
}

function resultTag(kind, label) {
  return `<span class="state ${kind}">${escape(label)}</span>`;
}

function cacheSummary(report) {
  const records = report.evidence.cache;
  const dim = report.dimensions.find(candidate => candidate.key === 'cache');
  if (!records.length) return calculation(reportName(report), t.skipped, t.cacheSkipped);
  if (dim.score === null) return calculation(reportName(report), t.notReported, t.cacheUnknown);
  const warm = records.slice(1);
  const hits = warm.reduce((sum, row) => sum + row.cached, 0);
  const prefix = warm.reduce((sum, row) => sum + row.prefix, 0);
  return calculation(reportName(report), `${t.cacheEfficiency} ${number(dim.score, 1)}%`,
    `${number(hits)} / ${number(prefix)} ${t.tokens}`);
}

function cacheEvidence(report, other) {
  const records = report.evidence.cache;
  const comparisons = other?.evidence.cache || [];
  const rounds = records.length ? records : comparisons;
  const headline = `<div class="calculations">${cacheSummary(report)}${other ? cacheSummary(other) : ''}</div>`;
  if (!rounds.length) return headline;

  const cacheValue = (rows, round) => {
    const row = rows.find(candidate => candidate.round === round);
    if (!row) return resultTag('dim', t.skipped);
    return row.cached === null ? resultTag('warn', t.notReported) : number(row.cached);
  };
  const headers = [t.round, t.prefix, t.input, other ? `${t.cacheTokens} · ${reportName(report)}` : t.cacheTokens];
  if (other) headers.push(`${t.cacheTokens} · ${reportName(other)}`);
  const body = rounds.map(row => {
    const label = `${row.round} · ${escape(row.round === 1 ? t.warmup : t.warm)}`;
    const cells = [number(row.prefix), number(row.prompt), cacheValue(records, row.round)];
    if (other) cells.push(cacheValue(comparisons, row.round));
    return metricRow(label, cells);
  });
  return headline + table(headers, body, 'evidence-data');
}

function featureEvidence(report) {
  const evidence = report.evidence;
  const basis = evidence.scoring_basis;
  const measured = new Set(basis.measured_features);
  const base = [...measured].reduce((sum, key) => sum + basis.feature_weights[key], 0);
  const dim = report.dimensions.find(candidate => candidate.key === 'features');
  const headline = `<div class="calculations">${calculation(t.featureWeighted, scoreValue(dim), `${t.featureBase} ${base}%`)}</div>`;
  const rows = Object.entries(basis.feature_weights).map(([key, weight]) => {
    const scored = measured.has(key);
    const probe = evidence.probes[key];
    return metricRow(escape(t.features[key]), [
      scored ? number(probe, 1) : resultTag('dim', t.notMeasured),
      percent(weight / 100),
      scored ? percent(weight / base) : '0%'
    ]);
  });
  return headline + table([t.feature, t.score, t.rawFeatureWeight, t.weight], rows, 'evidence-data');
}

function renderEvidence() {
  const report = byScenario.get(state.report);
  const other = byScenario.get(state.compare);
  el('metric').textContent = t.metric[state.metric];
  el('method').textContent = t.method[state.metric];
  const renderMetric = {cache: cacheEvidence, features: featureEvidence};
  el('evidence').innerHTML = (renderMetric[state.metric] || requestEvidence)(report, other);
}

function render() {
  t = copy[state.lang];
  locale = state.lang === 'en' ? 'en' : 'zh-CN';
  document.title = t.title;
  document.documentElement.lang = locale;
  for (const node of document.querySelectorAll('[data-copy]')) node.textContent = t[node.dataset.copy];
  for (const node of document.querySelectorAll('[data-label]')) node.setAttribute('aria-label', t[node.dataset.label]);
  el('language').textContent = state.lang === 'en' ? '中文' : 'English';
  el('language').lang = state.lang === 'en' ? 'zh-CN' : 'en';
  el('scenarios').innerHTML = demos.map((demo, index) => {
    const active = Object.entries(demo).every(([key, value]) => state[key] === value);
    const [name, description] = t.guides[index];
    return `<button type="button" data-demo="${index}" aria-pressed="${active}"><strong>${escape(name)}</strong><span>${escape(description)}</span></button>`;
  }).join('');

  const options = reports.map(report => `<option value="${escape(report.scenario)}">${escape(reportName(report))}</option>`).join('');
  el('current').innerHTML = options;
  el('compare').innerHTML = `<option value="none">${escape(t.none)}</option>${options}`;
  el('current').value = state.report;
  el('compare').value = state.compare;

  const report = byScenario.get(state.report);
  const other = byScenario.get(state.compare);
  el('summary').innerHTML =
    summaryItem(reportName(report), `${number(report.total, 1)} / 100`, `${t.grade} ${report.grade}`) +
    summaryItem(t.valid, `${report.valid} / ${report.evidence.requests.length}`, t.requests) +
    summaryItem(t.totalDelta, other ? `${signed(other.total - report.total)} ${t.points}` : '—',
      other ? `${reportName(other)} · ${number(other.total, 1)} / 100` : t.none);
  const changedCoverage = other && report.dimensions.some((dim, index) =>
    (dim.score === null) !== (other.dimensions[index].score === null));
  el('comparison-note').textContent = changedCoverage ? t.coverage : '';
  renderScores(report, other);
  renderEvidence();
}

function syncUrl() {
  const url = new URL(location.href);
  for (const [key, value] of Object.entries(state)) url.searchParams.set(key, value);
  history.replaceState(null, '', url);
}

function setState(changes) {
  Object.assign(state, changes);
  syncUrl();
  render();
}

el('current').addEventListener('change', event => setState({report: event.target.value}));
el('compare').addEventListener('change', event => setState({compare: event.target.value}));
el('language').addEventListener('click', () => setState({lang: state.lang === 'en' ? 'zh' : 'en'}));
el('print').addEventListener('click', () => window.print());
el('scenarios').addEventListener('click', event => {
  const guide = event.target.closest('button[data-demo]');
  if (!guide) return;
  const index = guide.dataset.demo;
  setState(demos[index]);
  el('scenarios').querySelector(`[data-demo="${index}"]`).focus();
});
el('score-table').addEventListener('click', event => {
  const button = event.target.closest('button[data-metric]');
  if (!button) return;
  setState({metric: button.dataset.metric, filter: 'all'});
  el('metric').focus();
});
el('evidence').addEventListener('click', event => {
  const button = event.target.closest('button[data-filter]');
  if (!button) return;
  const filter = button.dataset.filter;
  setState({filter});
  el('evidence').querySelector(`[data-filter="${filter}"]`).focus();
});
render();
