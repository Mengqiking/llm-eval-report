const reports = [
  {
    "scenario": "standard",
    "label": "常规评测",
    "total": 72.4,
    "grade": "B",
    "valid": 10,
    "dimensions": [
      {
        "key": "speed",
        "name": "响应速度",
        "score": 85.5,
        "weight": 0.3,
        "raw_weight": 0.3,
        "detail": "TTFT P95 = 1450 ms"
      },
      {
        "key": "throughput",
        "name": "吞吐能力",
        "score": 63.8,
        "weight": 0.25,
        "raw_weight": 0.25,
        "detail": "TPM = 33195"
      },
      {
        "key": "cache",
        "name": "成本效率（前缀缓存效率）",
        "score": 46.7,
        "weight": 0.2,
        "raw_weight": 0.2,
        "detail": "固定前缀效率 = 46.7%（请求命中率 66.7%）（Token 命中率 38.9%）"
      },
      {
        "key": "stability",
        "name": "稳定性",
        "score": 83.3,
        "weight": 0.15,
        "raw_weight": 0.15,
        "detail": "成功率 = 83.3%"
      },
      {
        "key": "features",
        "name": "功能完整性",
        "score": 90.0,
        "weight": 0.1,
        "raw_weight": 0.1,
        "detail": "工具 / 多轮 / 长上下文 / 流式探测"
      }
    ],
    "evidence": {
      "window_s": 12,
      "requests": [
        {
          "id": "S-01",
          "status": 200,
          "ttft_ms": 280,
          "input": 520,
          "output": 41
        },
        {
          "id": "S-02",
          "status": 200,
          "ttft_ms": 360,
          "input": 540,
          "output": 42
        },
        {
          "id": "S-03",
          "status": 200,
          "ttft_ms": 410,
          "input": 560,
          "output": 43
        },
        {
          "id": "S-04",
          "status": 200,
          "ttft_ms": 430,
          "input": 580,
          "output": 44
        },
        {
          "id": "S-05",
          "status": 200,
          "ttft_ms": 520,
          "input": 600,
          "output": 45
        },
        {
          "id": "S-06",
          "status": 200,
          "ttft_ms": 690,
          "input": 620,
          "output": 46
        },
        {
          "id": "S-07",
          "status": 429,
          "ttft_ms": null,
          "input": 0,
          "output": 0
        },
        {
          "id": "S-08",
          "status": 200,
          "ttft_ms": 820,
          "input": 660,
          "output": 48
        },
        {
          "id": "S-09",
          "status": 200,
          "ttft_ms": 990,
          "input": 680,
          "output": 49
        },
        {
          "id": "S-10",
          "status": 200,
          "ttft_ms": 1150,
          "input": 700,
          "output": 50
        },
        {
          "id": "S-11",
          "status": 200,
          "ttft_ms": 1450,
          "input": 720,
          "output": 51
        },
        {
          "id": "S-12",
          "status": 200,
          "ttft_ms": null,
          "input": 0,
          "output": 0
        }
      ],
      "cache": [
        {
          "round": 1,
          "prefix": 1000,
          "prompt": 1200,
          "cached": 0
        },
        {
          "round": 2,
          "prefix": 1000,
          "prompt": 1200,
          "cached": 800
        },
        {
          "round": 3,
          "prefix": 1000,
          "prompt": 1200,
          "cached": 600
        },
        {
          "round": 4,
          "prefix": 1000,
          "prompt": 1200,
          "cached": 0
        }
      ],
      "probes": {
        "tool_call": 100,
        "multi_turn": 100,
        "stream_support": 100,
        "long_context": 50,
        "video_input": null
      },
      "scoring_basis": {
        "accepted_requests": [
          "S-01",
          "S-02",
          "S-03",
          "S-04",
          "S-05",
          "S-06",
          "S-08",
          "S-09",
          "S-10",
          "S-11"
        ],
        "p95_request": "S-11",
        "p95_rank": 10,
        "throughput_tokens": 6639,
        "feature_weights": {
          "tool_call": 30.0,
          "video_input": 15.0,
          "multi_turn": 15.0,
          "long_context": 15.0,
          "stream_support": 15.0,
          "disable_thinking": 10.0
        },
        "measured_features": [
          "tool_call",
          "multi_turn",
          "long_context",
          "stream_support"
        ]
      }
    }
  },
  {
    "scenario": "quick",
    "label": "快速评测",
    "total": 78.9,
    "grade": "B",
    "valid": 10,
    "dimensions": [
      {
        "key": "speed",
        "name": "响应速度",
        "score": 85.5,
        "weight": 0.375,
        "raw_weight": 0.3,
        "detail": "TTFT P95 = 1450 ms"
      },
      {
        "key": "throughput",
        "name": "吞吐能力",
        "score": 63.8,
        "weight": 0.3125,
        "raw_weight": 0.25,
        "detail": "TPM = 33195"
      },
      {
        "key": "cache",
        "name": "成本效率（前缀缓存效率）",
        "score": null,
        "weight": 0.0,
        "raw_weight": 0.2,
        "detail": "未测（快速模式）"
      },
      {
        "key": "stability",
        "name": "稳定性",
        "score": 83.3,
        "weight": 0.1875,
        "raw_weight": 0.15,
        "detail": "成功率 = 83.3%"
      },
      {
        "key": "features",
        "name": "功能完整性",
        "score": 90.0,
        "weight": 0.125,
        "raw_weight": 0.1,
        "detail": "工具 / 多轮 / 长上下文 / 流式探测"
      }
    ],
    "evidence": {
      "window_s": 12,
      "requests": [
        {
          "id": "S-01",
          "status": 200,
          "ttft_ms": 280,
          "input": 520,
          "output": 41
        },
        {
          "id": "S-02",
          "status": 200,
          "ttft_ms": 360,
          "input": 540,
          "output": 42
        },
        {
          "id": "S-03",
          "status": 200,
          "ttft_ms": 410,
          "input": 560,
          "output": 43
        },
        {
          "id": "S-04",
          "status": 200,
          "ttft_ms": 430,
          "input": 580,
          "output": 44
        },
        {
          "id": "S-05",
          "status": 200,
          "ttft_ms": 520,
          "input": 600,
          "output": 45
        },
        {
          "id": "S-06",
          "status": 200,
          "ttft_ms": 690,
          "input": 620,
          "output": 46
        },
        {
          "id": "S-07",
          "status": 429,
          "ttft_ms": null,
          "input": 0,
          "output": 0
        },
        {
          "id": "S-08",
          "status": 200,
          "ttft_ms": 820,
          "input": 660,
          "output": 48
        },
        {
          "id": "S-09",
          "status": 200,
          "ttft_ms": 990,
          "input": 680,
          "output": 49
        },
        {
          "id": "S-10",
          "status": 200,
          "ttft_ms": 1150,
          "input": 700,
          "output": 50
        },
        {
          "id": "S-11",
          "status": 200,
          "ttft_ms": 1450,
          "input": 720,
          "output": 51
        },
        {
          "id": "S-12",
          "status": 200,
          "ttft_ms": null,
          "input": 0,
          "output": 0
        }
      ],
      "cache": [],
      "probes": {
        "tool_call": 100,
        "multi_turn": 100,
        "stream_support": 100,
        "long_context": 50,
        "video_input": null
      },
      "scoring_basis": {
        "accepted_requests": [
          "S-01",
          "S-02",
          "S-03",
          "S-04",
          "S-05",
          "S-06",
          "S-08",
          "S-09",
          "S-10",
          "S-11"
        ],
        "p95_request": "S-11",
        "p95_rank": 10,
        "throughput_tokens": 6639,
        "feature_weights": {
          "tool_call": 30.0,
          "video_input": 15.0,
          "multi_turn": 15.0,
          "long_context": 15.0,
          "stream_support": 15.0,
          "disable_thinking": 10.0
        },
        "measured_features": [
          "tool_call",
          "multi_turn",
          "long_context",
          "stream_support"
        ]
      }
    }
  },
  {
    "scenario": "unreported",
    "label": "网关缺少缓存字段",
    "total": 78.9,
    "grade": "B",
    "valid": 10,
    "dimensions": [
      {
        "key": "speed",
        "name": "响应速度",
        "score": 85.5,
        "weight": 0.375,
        "raw_weight": 0.3,
        "detail": "TTFT P95 = 1450 ms"
      },
      {
        "key": "throughput",
        "name": "吞吐能力",
        "score": 63.8,
        "weight": 0.3125,
        "raw_weight": 0.25,
        "detail": "TPM = 33195"
      },
      {
        "key": "cache",
        "name": "成本效率（前缀缓存效率）",
        "score": null,
        "weight": 0.0,
        "raw_weight": 0.2,
        "detail": "未测（网关未上报 usage.prompt_tokens_details.cached_tokens）"
      },
      {
        "key": "stability",
        "name": "稳定性",
        "score": 83.3,
        "weight": 0.1875,
        "raw_weight": 0.15,
        "detail": "成功率 = 83.3%"
      },
      {
        "key": "features",
        "name": "功能完整性",
        "score": 90.0,
        "weight": 0.125,
        "raw_weight": 0.1,
        "detail": "工具 / 多轮 / 长上下文 / 流式探测"
      }
    ],
    "evidence": {
      "window_s": 12,
      "requests": [
        {
          "id": "S-01",
          "status": 200,
          "ttft_ms": 280,
          "input": 520,
          "output": 41
        },
        {
          "id": "S-02",
          "status": 200,
          "ttft_ms": 360,
          "input": 540,
          "output": 42
        },
        {
          "id": "S-03",
          "status": 200,
          "ttft_ms": 410,
          "input": 560,
          "output": 43
        },
        {
          "id": "S-04",
          "status": 200,
          "ttft_ms": 430,
          "input": 580,
          "output": 44
        },
        {
          "id": "S-05",
          "status": 200,
          "ttft_ms": 520,
          "input": 600,
          "output": 45
        },
        {
          "id": "S-06",
          "status": 200,
          "ttft_ms": 690,
          "input": 620,
          "output": 46
        },
        {
          "id": "S-07",
          "status": 429,
          "ttft_ms": null,
          "input": 0,
          "output": 0
        },
        {
          "id": "S-08",
          "status": 200,
          "ttft_ms": 820,
          "input": 660,
          "output": 48
        },
        {
          "id": "S-09",
          "status": 200,
          "ttft_ms": 990,
          "input": 680,
          "output": 49
        },
        {
          "id": "S-10",
          "status": 200,
          "ttft_ms": 1150,
          "input": 700,
          "output": 50
        },
        {
          "id": "S-11",
          "status": 200,
          "ttft_ms": 1450,
          "input": 720,
          "output": 51
        },
        {
          "id": "S-12",
          "status": 200,
          "ttft_ms": null,
          "input": 0,
          "output": 0
        }
      ],
      "cache": [
        {
          "round": 1,
          "prefix": 1000,
          "prompt": 1200,
          "cached": null
        },
        {
          "round": 2,
          "prefix": 1000,
          "prompt": 1200,
          "cached": null
        },
        {
          "round": 3,
          "prefix": 1000,
          "prompt": 1200,
          "cached": null
        },
        {
          "round": 4,
          "prefix": 1000,
          "prompt": 1200,
          "cached": null
        }
      ],
      "probes": {
        "tool_call": 100,
        "multi_turn": 100,
        "stream_support": 100,
        "long_context": 50,
        "video_input": null
      },
      "scoring_basis": {
        "accepted_requests": [
          "S-01",
          "S-02",
          "S-03",
          "S-04",
          "S-05",
          "S-06",
          "S-08",
          "S-09",
          "S-10",
          "S-11"
        ],
        "p95_request": "S-11",
        "p95_rank": 10,
        "throughput_tokens": 6639,
        "feature_weights": {
          "tool_call": 30.0,
          "video_input": 15.0,
          "multi_turn": 15.0,
          "long_context": 15.0,
          "stream_support": 15.0,
          "disable_thinking": 10.0
        },
        "measured_features": [
          "tool_call",
          "multi_turn",
          "long_context",
          "stream_support"
        ]
      }
    }
  }
];
