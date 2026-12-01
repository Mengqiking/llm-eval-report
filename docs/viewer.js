'use strict';
const el = id => document.getElementById(id);
const options = reports.map((r,i) => '<option value="' + i + '">' + r.label + '</option>').join('');
el('current').innerHTML = options;
el('compare').innerHTML = '<option value="">不对照</option>' + options;
el('compare').value = '1';
let selected = 'speed';
const pct = weight => Number((100*weight).toFixed(2)) + '%';
const value = n => n == null ? '未测' : n.toFixed(1);
const methods = {
  speed:'对含有效输出的成功请求取首 token 延迟，按最近秩法取 P95，再按速度锚点线性插值。',
  throughput:'成功请求的输入与输出 token 总数 ÷ 12 秒观测窗 × 60，再按吞吐锚点线性插值。',
  stability:'成功需要 HTTP 200 且有有效输出。用成功数除以请求总数，低于 50% 时再乘 0.7。',
  cache:'第 1 轮预热。从第 2 轮起，已缓存 token 总数除以可命中前缀 token 总数。已上报的零值参与统计。',
  features:'将已测能力按分项权重加权，未测项从分母中排除。'
};
function table(headers, rows) {
  return '<table><thead><tr>' + headers.map(h=>'<th>'+h+'</th>').join('') + '</tr></thead><tbody>' +
    rows.map(row=>'<tr>'+row.map(cell=>'<td>'+cell+'</td>').join('')+'</tr>').join('') + '</tbody></table>';
}
function evidence(report) {
  const data = report.evidence;
  const dim = report.dimensions.find(d=>d.key===selected);
  el('metric').textContent = dim.name;
  el('method').textContent = dim.detail + '。' + methods[selected];
  if (selected === 'cache') {
    el('records').innerHTML = data.cache.length ? table(['轮次','可命中前缀','输入 token','缓存 token'],
      data.cache.map(r=>[r.round,r.prefix,r.prompt,r.cached ?? '未上报'])) : '<p>快速模式跳过缓存阶段。</p>';
  } else if (selected === 'features') {
    const names = {tool_call:'工具调用',multi_turn:'多轮对话',stream_support:'流式输出',long_context:'长上下文',video_input:'视频输入'};
    el('records').innerHTML = table(['能力','合成探测得分'],Object.entries(data.probes).map(([k,v])=>[names[k],value(v)]));
  } else {
    el('records').innerHTML = table(['样本','HTTP','首 token / ms','输入 token','输出 token'],
      data.requests.map(r=>[r.id,r.status,r.ttft_ms ?? '无输出',r.input,r.output]));
  }
}
function render() {
  const report = reports[Number(el('current').value)];
  const other = el('compare').value === '' ? null : reports[Number(el('compare').value)];
  const row = (label,stat,note) => '<div><span>'+label+'</span><strong>'+stat+'</strong><small>'+note+'</small></div>';
  const delta = other ? report.total-other.total : null;
  el('summary').innerHTML = row(report.label, report.total.toFixed(1)+' / 100','综合等级 '+report.grade) +
    row('有效输出', report.valid+' / '+report.evidence.requests.length,'合成请求') +
    row('综合分差',delta == null ? '—' : (delta>0?'+':'')+delta.toFixed(1),other ? '对照：'+other.label : '未选择比较报告');
  el('scores').innerHTML = report.dimensions.map((d,i)=>'<tr class="'+(selected===d.key?'active':'')+'"><td><button type="button" data-key="'+d.key+'">'+d.name+'</button></td><td>'+value(d.score)+'</td><td>'+pct(d.raw_weight)+'</td><td>'+pct(d.weight)+'</td><td>'+(other?value(other.dimensions[i].score):'—')+'</td></tr>').join('');
  const missing = other && report.dimensions.some((d,i) => (d.score === null) !== (other.dimensions[i].score === null));
  el('comparison-note').textContent = missing ? '两份报告的已测维度不同，分差包含权重变化。' : '';
  evidence(report);
}
el('current').addEventListener('change',render);
el('compare').addEventListener('change',render);
el('scores').addEventListener('click',event=>{
  const button=event.target.closest('button[data-key]');
  if(!button)return;
  selected=button.dataset.key;
  render();
  el('evidence').focus();
});
el('print').addEventListener('click',()=>window.print());
render();
