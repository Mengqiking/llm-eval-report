# LLM Eval Report · 模型接口评测报告

从十二条合成请求出发，核对一次模型接口评测的原始样本、指标、有效权重与综合分。[在线查看与比较报告](https://mengqiking.github.io/llm-eval-report/)

同一批合成请求，在常规报告里是 **72.4 分**，在快速报告里是 **78.9 分**。点「成本效率」可以看到原因：常规模式的三轮热请求合计读取 1,400 个缓存 token，可命中前缀合计 3,000 个 token，缓存效率为 46.7%。快速模式跳过这一步，其余四项按有效权重重新计分。这 6.5 分的差距来自评分覆盖范围。

## 这个公开版本包含什么

从原评测系统提取了五维评分、速度与吞吐锚点、能力分项评分和缺失项重归一化。另写了固定样本回放、SQLite 运行历史和静态报告浏览器。网页包含三份由同一 Python 入口导出的报告，可以切换对照、查看逐请求证据、打印当前视图或保存为 PDF。原系统中的真实渠道、在线压测、生产任务调度与部署配置均未随公开版分发。

报告页提供中文和英文。选择场景后可以核对每个维度的有效权重和贡献分，点进速度可定位产生 P95 的请求，点进稳定性可单独查看限流和空流。当前报告、对照报告、维度和请求筛选条件会写入地址栏，复制链接即可复现视图。

| 样例 | 能验证的行为 |
| --- | --- |
| 常规评测 | 已上报的零缓存值进入统计。HTTP 429 与无有效输出的 HTTP 200 分别保留在请求表中。 |
| 快速评测 | 跳过缓存阶段，缓存权重降为零，其余四项重归一化。 |
| 网关缺少缓存字段 | 缓存轮次已执行，字段为缺失。报告能区分没有测量、没有上报、已上报但数值为零。 |

## 本地复现

Python 3.9+，仅使用标准库。下面的命令都在仓库根目录执行。每次回放会将完整报告作为新记录写入本机 SQLite，重复运行可以保留历史。

```sh
python3 report.py standard --out standard.json
python3 report.py quick --out quick.json
python3 report.py unreported
python3 report.py --history
python3 -m unittest discover -s tests -v
```

更改 [合成样本](samples.py) 后，运行以下命令重新生成三份报告，并在浏览器打开 `http://127.0.0.1:8000`。

```sh
python3 export_site.py
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

本地预览时可直接打开[英文的标准与快速对照](http://127.0.0.1:8000/?lang=en&report=standard&compare=quick&metric=cache)，或[只看未计入的请求](http://127.0.0.1:8000/?lang=en&report=standard&compare=none&metric=stability&filter=excluded)。

[评分核心](scoring.py) · [回放、聚合与归档](report.py) · [回归测试](tests/test_report.py)

需要调用模型 API 进行指标采集时，可以查看独立的 [LLM API Benchmark](https://github.com/Mengqiking/llm-api-benchmark)。两个仓库分别提供自己的输入与运行示例。
