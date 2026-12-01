import json
import sqlite3
import unittest
from pathlib import Path

from report import evaluate, store_run
from scoring import CoreMetrics, compute_dimensions


class ReportTests(unittest.TestCase):
    def test_measured_and_missing(self):
        full, quick, absent = (evaluate(s) for s in ("standard","quick","unreported"))
        self.assertEqual(full["total"], 72.4)
        self.assertEqual(full["valid"], 10)
        self.assertEqual(full["dimensions"][2]["score"], 46.7)
        self.assertIsNone(quick["dimensions"][2]["score"])
        self.assertEqual(quick["dimensions"][2]["weight"], 0)
        self.assertEqual(quick["total"], absent["total"])
        self.assertNotEqual(quick["dimensions"][2]["detail"], absent["dimensions"][2]["detail"])
        self.assertEqual(full["dimensions"][0]["detail"], "TTFT P95 = 1450 ms")

    def test_reported_zero(self):
        dims = compute_dimensions(CoreMetrics(cache_fixed_efficiency=0))
        self.assertEqual((dims[2].score,dims[2].weight), (0,1))

    def test_history(self):
        with sqlite3.connect(":memory:") as db:
            first, a = store_run(db, "standard")
            second, b = store_run(db, "quick")
            self.assertNotEqual(first,second)
            self.assertNotEqual(a["total"],b["total"])
            self.assertEqual(json.loads(db.execute("SELECT report FROM runs WHERE id=?",(first,)).fetchone()[0]),a)

    def test_site_matches_python(self):
        js = (Path(__file__).resolve().parents[1]/"docs/reports.js").read_text()
        for report in json.loads(js.removeprefix("const reports = ").removesuffix(";\n")):
            self.assertEqual(report,evaluate(report["scenario"]))
