"""公开演示用的固定样本。所有行都由下列常量构造。"""

SCENARIOS = {
    "standard": "常规评测",
    "quick": "快速评测",
    "unreported": "网关缺少缓存字段",
}


def replay(scenario):
    if scenario not in SCENARIOS:
        raise ValueError("未知样例")
    latencies = [280, 360, 410, 430, 520, 690, None, 820, 990, 1150, 1450, None]
    requests = []
    for index, latency in enumerate(latencies, start=1):
        # 一条限流，一条空流。HTTP 成功与生成有效内容分别记录。
        requests.append({
            "id": f"S-{index:02d}", "status": 429 if index == 7 else 200,
            "ttft_ms": latency, "input": 500 + index * 20 if latency else 0,
            "output": 40 + index if latency else 0,
        })
    cache = []
    if scenario != "quick":
        for index, cached in enumerate([0, 800, 600, 0], start=1):
            cache.append({"round": index, "prefix": 1000, "prompt": 1200,
                          "cached": None if scenario == "unreported" else cached})
    return {"window_s": 12, "requests": requests, "cache": cache,
            "probes": {"tool_call": 100, "multi_turn": 100, "stream_support": 100,
                       "long_context": 50, "video_input": None}}
