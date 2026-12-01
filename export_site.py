"""从评分结果构建网页数据。重新导出后可以直接比较版本差异。"""
import json
from pathlib import Path

from report import evaluate
from samples import SCENARIOS

if __name__ == "__main__":
    reports = [evaluate(scenario) for scenario in SCENARIOS]
    target = Path(__file__).parent / "docs" / "reports.js"
    target.write_text("const reports = " + json.dumps(reports, ensure_ascii=False, indent=2) + ";\n", encoding="utf8")
