"""计算模型接口评测指标。"""
from dataclasses import dataclass
from typing import List, Optional, Tuple

WEIGHTS = {
    'speed': 0.30,       # 响应速度（TTFT，以 P95 为主）
    'throughput': 0.25,  # 吞吐能力（TPM）
    'cache': 0.20,       # 成本效率（前缀缓存效率）
    'stability': 0.15,   # 稳定性（成功率）
    'features': 0.10,    # 功能完整性
}

@dataclass
class Probe:
    score: float

@dataclass
class CoreMetrics:
    ttft_p95_ms: Optional[float] = None
    tpm: Optional[float] = None
    success_rate: Optional[float] = None
    cache_efficiency: Optional[float] = None
    cache_fixed_efficiency: Optional[float] = None
    cache_fixed_req_hit_rate: Optional[float] = None
    cache_fixed_hit_rate: Optional[float] = None
    cache_fixed_reported: Optional[bool] = None
    tool_call: Optional[Probe] = None
    video_input: Optional[Probe] = None
    multi_turn: Optional[Probe] = None
    long_context: Optional[Probe] = None
    stream_support: Optional[Probe] = None
    disable_thinking: Optional[Probe] = None
    disable_thinking_applicable: Optional[bool] = None

@dataclass
class DimensionScore:
    key: str
    name: str
    score: Optional[float]
    weight: float
    raw_weight: float
    detail: str

def anchor_score(value: float, anchors: List[Tuple[float, float]]) -> float:
    if value <= anchors[0][0]:
        return anchors[0][1]
    if value >= anchors[-1][0]:
        return anchors[-1][1]
    for i in range(len(anchors) - 1):
        v0, s0 = anchors[i]
        v1, s1 = anchors[i + 1]
        if v0 <= value <= v1:
            if v1 == v0:
                return s1
            ratio = (value - v0) / (v1 - v0)
            return s0 + ratio * (s1 - s0)
    return 0.0


# TTFT P95（秒）→ 得分：0.3s 满分，30s 归零
TTFT_P95_ANCHORS = [
    (0.3, 100), (1.0, 90), (2.0, 80), (3.0, 70), (5.0, 55),
    (8.0, 40), (12.0, 20), (20.0, 8), (30.0, 0),
]

# TPM（tokens/min，输入+输出）→ 得分
TPM_ANCHORS = [
    (1000, 5), (5000, 25), (20000, 55), (50000, 75),
    (100000, 88), (300000, 96), (600000, 100),
]


def clamp(v: float, lo: float = 0.0, hi: float = 100.0) -> float:
    return max(lo, min(hi, v))


def round1(v: Optional[float]) -> Optional[float]:
    return round(v, 1) if v is not None else None


# ---------------------------------------------------------------------------
# 各维度得分
# ---------------------------------------------------------------------------
def score_speed(metrics: CoreMetrics) -> Optional[float]:
    """响应速度：以 TTFT P95 为主评分依据。"""
    p95 = metrics.ttft_p95_ms
    if p95 is None:
        return None
    return round(clamp(anchor_score(p95 / 1000.0, TTFT_P95_ANCHORS)), 1)


def score_throughput(metrics: CoreMetrics) -> Optional[float]:
    """吞吐能力：TPM。"""
    tpm = metrics.tpm
    if tpm is None:
        return None
    return round(clamp(anchor_score(tpm, TPM_ANCHORS)), 1)


def combine_cache_efficiency(multi_turn: Optional[float],
                            fixed_prefix: Optional[float]) -> Optional[float]:
    """两套缓存效率综合：都有值取均值、单套取单值、都无返回 None（未测）。

    自多轮对话缓存测试移除后仅固定前缀一套，此函数为兼容旧报告保留：
    传入 (None, fixed) 时直接返回 fixed。
    """
    vals = [v for v in (multi_turn, fixed_prefix) if v is not None]
    if not vals:
        return None
    return round(sum(vals) / len(vals), 1)


def score_cache(metrics: CoreMetrics) -> Optional[float]:
    """成本效率：固定前缀缓存效率（0-100 直接映射）。

    缓存命中数只采用网关上报值，不估算。网关未上报 cached_tokens
    或无有效样本时为 None：语义是未测而非零命中，跳过该维度并重归一化权重，
    绝不用估算值代替。
    """
    eff = combine_cache_efficiency(metrics.cache_efficiency, metrics.cache_fixed_efficiency)
    if eff is None:
        return None
    return round(clamp(eff), 1)


def score_stability(metrics: CoreMetrics) -> Optional[float]:
    """稳定性：请求成功率。"""
    rate = metrics.success_rate
    if rate is None:
        return None
    # 成功率低于 50% 时按 0.7 折算
    score = rate if rate >= 50 else rate * 0.7
    return round(clamp(score), 1)


# 功能完整性分项权重（合计 100）
FEATURE_WEIGHTS = {
    'tool_call': 30.0,
    'video_input': 15.0,
    'multi_turn': 15.0,
    'long_context': 15.0,
    'stream_support': 15.0,
    'disable_thinking': 10.0,
}

_FEATURE_DETAIL_ORDER = (
    ('video_input', '视频'),
    ('tool_call', '工具'),
    ('multi_turn', '多轮'),
    ('long_context', '长上下文'),
    ('stream_support', '流式'),
    ('disable_thinking', '关闭独立思考'),
)


def disable_thinking_measured(metrics: CoreMetrics) -> bool:
    """是否属于官方适用能力且本次实际取得探测结果。"""
    return (metrics.disable_thinking_applicable is True
            and metrics.disable_thinking is not None)


def features_detail(metrics: CoreMetrics) -> str:
    """功能完整性实际参与评分的探测项（未启用/未测项不写入说明）。"""
    labels = []
    for key, label in _FEATURE_DETAIL_ORDER:
        if key == 'disable_thinking':
            if disable_thinking_measured(metrics):
                labels.append(label)
        elif getattr(metrics, key) is not None:
            labels.append(label)
    return ' / '.join(labels)


def score_features(metrics: CoreMetrics) -> Optional[float]:
    """功能完整性：视频输入、工具调用、多轮、长上下文、流式、关闭独立思考。

    未启用或未执行的探测项不参与分母（权重按已测项重归一化），
    因此关闭该项不会变相扣分。
    """
    probes = {
        'tool_call': metrics.tool_call,
        'video_input': metrics.video_input,
        'multi_turn': metrics.multi_turn,
        'long_context': metrics.long_context,
        'stream_support': metrics.stream_support,
        'disable_thinking': metrics.disable_thinking,
    }
    got = 0.0
    measured = 0.0  # 已测分项的权重（用于部分未测时的重归一化）
    for key, probe in probes.items():
        w = FEATURE_WEIGHTS[key]
        if key == 'disable_thinking' and not disable_thinking_measured(metrics):
            continue
        if probe is None:
            continue
        measured += w
        got += w * clamp(probe.score) / 100.0
    if measured <= 0:
        return None
    return round(got / measured * 100, 1)


def cache_detail(metrics: CoreMetrics, quick_mode: bool = False) -> str:
    """缓存维度明细文案：有效率时给数值，否则说明未测原因。"""
    if metrics.cache_fixed_efficiency is not None:
        text = f'固定前缀效率 = {metrics.cache_fixed_efficiency:.1f}%'
        if metrics.cache_fixed_req_hit_rate is not None:
            text += f'（请求命中率 {metrics.cache_fixed_req_hit_rate:.1f}%）'
        if metrics.cache_fixed_hit_rate is not None:
            text += f'（Token 命中率 {metrics.cache_fixed_hit_rate:.1f}%）'
        return text
    if quick_mode:
        return '未测（快速模式）'
    if metrics.cache_fixed_reported is False:
        return '未测（网关未上报 usage.prompt_tokens_details.cached_tokens）'
    return '未测（缓存阶段无有效样本）'


DIMENSION_NAMES = {
    'speed': '响应速度',
    'throughput': '吞吐能力',
    'cache': '成本效率（前缀缓存效率）',
    'stability': '稳定性',
    'features': '功能完整性',
}


def compute_dimensions(metrics: CoreMetrics, quick_mode: bool = False,
                      cache_only: bool = False) -> List[DimensionScore]:
    """计算常规模式各维度得分；缺失维度重归一化权重。

    缓存维度缺失分三种：快速模式未跑该阶段；已跑但网关不上报
    usage.prompt_tokens_details.cached_tokens；已跑但无第 2 轮起的有效样本。
    三种都不能当作 0 分计入。
    只测缓存模式下，其他维度未跑同样重归一化（只按缓存维度计分）。
    """
    scores = {
        'speed': score_speed(metrics),
        'throughput': score_throughput(metrics),
        'cache': score_cache(metrics),
        'stability': score_stability(metrics),
        'features': score_features(metrics),
    }
    if cache_only:
        unmeasured = '未测（只测缓存模式）'
    elif quick_mode:
        unmeasured = '未测（快速模式）'
    else:
        unmeasured = '未测'
    details = {
        'speed': f'TTFT P95 = {metrics.ttft_p95_ms:.0f} ms' if metrics.ttft_p95_ms is not None else unmeasured,
        'throughput': f'TPM = {metrics.tpm:.0f}' if metrics.tpm is not None else unmeasured,
        'cache': cache_detail(metrics, quick_mode),
        'stability': f'成功率 = {metrics.success_rate:.1f}%' if metrics.success_rate is not None else unmeasured,
        'features': (f'{features_detail(metrics)}探测'
                     if scores['features'] is not None else unmeasured),
    }

    available = {k: v for k, v in scores.items() if v is not None}
    total_weight = sum(WEIGHTS[k] for k in available) or 1.0

    dimensions: List[DimensionScore] = []
    for key in ('speed', 'throughput', 'cache', 'stability', 'features'):
        dimensions.append(DimensionScore(
            key=key,
            name=DIMENSION_NAMES[key],
            score=scores[key],
            weight=round(WEIGHTS[key] / total_weight, 4) if key in available else 0.0,
            raw_weight=WEIGHTS[key],
            detail=details[key],
        ))
    return dimensions
