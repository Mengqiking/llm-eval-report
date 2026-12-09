"""回放合成样本，保留评分所依据的请求、缓存轮次和探测结果。"""
import argparse
import json
import math
import sqlite3
from dataclasses import asdict
from datetime import datetime, timezone
from pathlib import Path

from samples import SCENARIOS, replay
from scoring import FEATURE_WEIGHTS, CoreMetrics, Probe, compute_dimensions, disable_thinking_measured


def evaluate(scenario):
    evidence = replay(scenario)
    rows = evidence["requests"]
    valid = [row for row in rows if row["status"] == 200 and row["ttft_ms"] is not None]
    by_latency = sorted(valid, key=lambda row: row["ttft_ms"])
    p95_rank = math.ceil(len(by_latency) * .95)
    p95_sample = by_latency[p95_rank - 1] if p95_rank else None
    throughput_tokens = sum(row["input"] + row["output"] for row in valid)
    metrics = CoreMetrics(
        ttft_p95_ms=p95_sample["ttft_ms"] if p95_sample else None,
        tpm=throughput_tokens * 60 / evidence["window_s"],
        success_rate=100 * len(valid) / len(rows),
    )
    for key, result in evidence["probes"].items():
        if result is not None:
            setattr(metrics, key, Probe(result))
    warm = evidence["cache"][1:]
    if warm:
        metrics.cache_fixed_reported = all(row["cached"] is not None for row in warm)
        if metrics.cache_fixed_reported:
            hits = sum(row["cached"] for row in warm)
            metrics.cache_fixed_efficiency = 100 * hits / sum(row["prefix"] for row in warm)
            metrics.cache_fixed_hit_rate = 100 * hits / sum(row["prompt"] for row in warm)
            metrics.cache_fixed_req_hit_rate = 100 * sum(row["cached"] > 0 for row in warm) / len(warm)
    measured_features = [
        key for key in FEATURE_WEIGHTS if key != "disable_thinking" and getattr(metrics, key) is not None
    ]
    if disable_thinking_measured(metrics):
        measured_features.append("disable_thinking")
    evidence["scoring_basis"] = {
        "accepted_requests": [row["id"] for row in valid],
        "p95_request": p95_sample["id"] if p95_sample else None,
        "p95_rank": p95_rank or None,
        "throughput_tokens": throughput_tokens,
        "feature_weights": FEATURE_WEIGHTS.copy(),
        "measured_features": measured_features,
    }
    dimensions = compute_dimensions(metrics, quick_mode=scenario == "quick")
    total = round(sum(d.score * d.weight for d in dimensions if d.score is not None), 1)
    return {"scenario": scenario, "label": SCENARIOS[scenario], "total": total,
            "grade": next(g for threshold, g in [(85,"A"),(70,"B"),(55,"C"),(0,"D")] if total >= threshold),
            "valid": len(valid), "dimensions": [asdict(d) for d in dimensions], "evidence": evidence}


def store_run(db, scenario):
    db.execute("CREATE TABLE IF NOT EXISTS runs (id INTEGER PRIMARY KEY, created TEXT, scenario TEXT, report TEXT)")
    with db:
        result = evaluate(scenario)
        stamp = datetime.now(timezone.utc).isoformat(timespec="seconds")
        cur = db.execute("INSERT INTO runs(created,scenario,report) VALUES(?,?,?)",
                         (stamp, scenario, json.dumps(result, ensure_ascii=False)))
    return cur.lastrowid, result


def main():
    parser = argparse.ArgumentParser(description="合成样本评测与报告归档")
    parser.add_argument("scenario", choices=SCENARIOS, nargs="?", default="standard")
    parser.add_argument("--db", default="runs.sqlite3")
    parser.add_argument("--history", action="store_true", help="查看本地运行记录")
    parser.add_argument("--out", type=Path, help="导出本次报告 JSON")
    args = parser.parse_args()
    with sqlite3.connect(args.db) as db:
        if args.history:
            exists = db.execute("SELECT 1 FROM sqlite_master WHERE type='table' AND name='runs'").fetchone()
            if exists:
                for row in db.execute("SELECT id,created,scenario FROM runs ORDER BY id DESC"):
                    print(*row, sep="  ")
            else:
                print("尚无运行记录")
            return
        run_id, report = store_run(db, args.scenario)
    if args.out:
        args.out.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf8")
    print(f"任务 {run_id} · {report['label']} · {report['total']} 分 · {report['grade']}")

if __name__ == "__main__":
    main()
