# price-list-generator

外贸报价单生成 Skill（Excel Quotation Builder）。

## 1) 安装（跨机器）

```bash
cd price-list-generator
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

## 2) 最小验证

```bash
python scripts/smoke_test.py
```

通过后会在 `output/` 生成 `smoke_test_quote.xlsx`。

## 3) 基础用法

```bash
# 搜索本地 CSV
python main.py --action search_csv --query "mouse"

# 生成报价单
python main.py --action generate_excel --output ./output/quote.xlsx
```

## 4) 配置文件

- 公司信息：`config/company.json`
- 产品库：`data/local_products.csv`

## 5) 1688 规则包

Python 导入推荐使用兼容路径（可移植）：

```python
from rules.dg_1688.build_quote_from_detail import build_quote
```

说明：真实实现位于 `rules/dg-1688/`，已提供 `rules/dg_1688` 兼容导入层。

也可以通过主入口动态执行规则（推荐用于多客户规则解耦）：

```bash
python main.py --action run_rule --rule dg-1688 --url "https://detail.1688.com/offer/xxx.html"
```

传入额外参数：

```bash
python main.py --action run_rule \
  --rule dg-1688 \
  --url "https://detail.1688.com/offer/xxx.html" \
  --rule-params '{"fx":7.2}'
```

## 6) 已知限制

- `scrape_1688` 依赖 `web_access_1688_scraper` 模块；若未安装，该 action 会返回明确错误，但不影响 `search_csv`/`generate_excel`。

