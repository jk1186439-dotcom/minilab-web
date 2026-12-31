# 中文文本可读性诊断台 · Readability Lab

纯本地中文文本分析工具（单文件 `index.html`，无外部依赖、无网络请求）。粘贴或导入中文文本，一键得到句长分布、长句定位、字频、二字词组、常用字覆盖与可读性估算评分，并可导出 JSON / CSV / PNG 报告。

> 状态：暂存开发版，尚未发布。默认预填文本为自写示例（页面已标注「示例文本」），非真实文章。

## 功能

- **基础计数**：总字符（码点）、汉字、标点、数字字符、英文词、句子数、段落数。
- **句长统计**：按汉字数计平均 / 中位 / 最长 / 最短；长句（>40 字）逐条定位（第几句、第几段、原文片段，页面最多列 100 条，完整明细在 CSV）。
- **句长分布直方图**：Canvas 绘制 0–10 / 11–20 / 21–30 / 31–40 / 41–60 / 61+ 六档，长句区间橙色。
- **字频 Top20 与字种比**：汉字字频条形图、字种数、TTR = 字种数 ÷ 汉字总数。
- **二字词组 Top15**：文本中相邻两汉字组合（bigram，跨标点不计），是统计组合，不等同于分词。
- **常用字覆盖**：内置自建常用字表（952 字，见下），算覆盖率、非常用字占比并列出非常用字及字次。
- **可读性综合评分**：公开公式（见下），含四个分项得分。**本工具自建估算模型，不是官方标准。**
- **修改建议**：针对长句（定位到第几句）、非常用字占比、平均句长、标点密度给出可操作提示。
- **导入**：`.txt` 文件（UTF-8，≤5 MB）；非 txt / 空文件 / 疑似非 UTF-8 乱码 / 超大文件均报错不中断。文本超 200,000 字符截断分析并提示。空文本报错；纯英文 / 纯标点给出基础计数并提示评分不适用。
- **导出**：分析报告 JSON、句长明细 CSV（带 BOM，Excel 可直接打开）、报告卡 PNG（Canvas 绘制 960×600）。
- **本机保存**：上次文本与结果摘要存 `localStorage` 键 `ml_readability_lab_v1`，刷新自动恢复并重新分析。文本不上传。

## 原理

### 句子切分规则（公开、可复现）

- 句末标点 `。！？；` 与半角 `! ? ;` 在引号外出现即切分；连续句末标点与紧跟的闭合符号（`）】》` 等）合并到前句。
- 引号内（`“”「」『』` 及成对半角双引号）标点不切分；但引号以句末标点收尾（如 `…？”`）时在闭引号处切分，下一句从引号后开始。例：`他说：“走吧。快点！”然后出发了。` → 2 句。
- 省略号（`…` 或 `...`）不切分；小数点（数字`.`数字）不切分，如 `3.14是圆周率。好。` → 2 句。半角句点 `.` 仅在非小数、且前一字符为字母/汉字时作句末（英文句）。
- 换行：当前缓冲含汉字/字母/数字时换行即切分（无句号的行尾也成句）；段落按换行计，非空行即一段。
- 纯标点/空白片段不计为句子。

### 评分公式（估算模型，非官方标准）

```
总分 = 0.35×句长分 + 0.25×长句分 + 0.25×常用字分 + 0.15×标点分（各分项 0–100）
句长分   = clamp(100 − max(0, 平均句长−22)×3 − max(0, 8−平均句长)×4)
长句分   = clamp(100 − 长句占比×250)              长句 = 汉字数 > 40
常用字分 = clamp(100 − 非常用字占比×400)
标点分   = clamp(100 − max(0, 5−标点密度)×8 − max(0, 标点密度−15)×4)
           标点密度 = 每百汉字标点数，理想区间 5–15
等级：≥85 易读 / ≥70 较易读 / ≥55 中等 / ≥40 偏难 / <40 很难
```

中文没有统一的官方可读性公式；本分数只适合同一文本改前/改后对比，不代表考试或出版等级。

### 常用字表口径

自建常用字表：按现代汉语高频字常识手工整理，去重后 952 字（覆盖最常用约 800 字量级）。**非官方字表**（不是《通用规范汉字表》一级字表），覆盖率与非常用字判定仅供参考；人名、地名、专业术语中的字可能被判为非常用字。

## 启动 / 测试

- 启动：浏览器直接打开 `index.html` 即可（`file://` 或任意静态服务器）。默认浅色、手机优先（320px 无横向溢出验证见 test-notes），触控目标 ≥44px，支持 `prefers-reduced-motion`。
- 页面自检：打开页面自动运行 20 条已知答案断言（页面底部「页面自检」），也可点「重新运行自检」。
- Node 独立验证：核心纯函数位于 `index.html` 的 `/*CORE_START*/ … /*CORE_END*/` 之间、无 DOM 依赖，可抽取后在 Node 中运行同一套断言。验证脚本与结果见 `test-notes.md`。

## 示例

输入示例文本（页面默认预填，自写样例）分析结果：汉字 135、7 句、3 段、平均句长 19.3 字、中位 20 字、最长 42 字、长句 1 句、标点密度每百字 16.3、字种 91、TTR 0.674、常用字覆盖率 94.1%、综合评分 84.4（较易读；句长分 100.0 / 长句分 64.3 / 常用字分 76.3 / 标点分 94.8）。

## 限制

- 评分与常用字覆盖均为估算/参考口径（见上），不是官方标准。
- 二字词组是相邻字统计组合，不是分词结果；无词义、无语法分析。
- TTR 随文本变长自然下降，跨文本比较需谨慎；短文本（<100 字）各项比率波动大。
- 句子切分是规则式：嵌套引号、破折号、书名号内句号等复杂排版可能与人工判断不同。
- 单次分析上限 200,000 字符（超出截断）；页面句长明细最多显示 200 句、长句列表最多 100 条，完整数据在导出文件中。
- 真机 / WebKit 未验证（见 test-notes.md）。

---

# Readability Lab (English)

A fully local Chinese-text analyzer in a single `index.html` (no dependencies, no network requests). Paste or import Chinese text to get sentence-length distribution, long-sentence locations, character frequency, character bigrams, common-character coverage, and an estimated readability score, with JSON / CSV / PNG export.

> Status: staged development build, not yet published. The prefilled text is a self-written sample (labelled as such in the UI).

## Features

- **Basic counts**: total characters (code points), Han characters, punctuation, digit characters, English words, sentences, paragraphs.
- **Sentence lengths** (in Han characters): mean / median / max / min; long sentences (>40 Han chars) listed with sentence & paragraph numbers and original text (up to 100 shown; full detail in CSV).
- **Histogram**: Canvas bar chart in six buckets (0–10 / 11–20 / 21–30 / 31–40 / 41–60 / 61+), long-sentence buckets in orange.
- **Character frequency Top 20**, unique-character count, and TTR (type–token ratio).
- **Character bigrams Top 15**: adjacent Han-character pairs (not across punctuation); a statistical pairing, not word segmentation.
- **Common-character coverage** against a built-in self-made common-character table (952 characters, see below), listing uncommon characters with counts.
- **Readability score** with a published formula and four sub-scores. **An in-house estimation model, not an official standard.**
- **Revision suggestions** pointing at specific long sentences, uncommon-character ratio, mean sentence length, and punctuation density.
- **Import**: `.txt` files (UTF-8, ≤5 MB) with error handling for wrong type / empty / likely non-UTF-8 / oversized files. Text over 200,000 characters is truncated with a notice. Empty input errors; pure-English or pure-punctuation input returns basic counts with the score marked not applicable.
- **Export**: JSON report, per-sentence CSV (with BOM for Excel), and a 960×600 PNG report card drawn on Canvas.
- **Persistence**: last text + result summary in `localStorage` under `ml_readability_lab_v1`, restored on reload. Nothing is uploaded.

## How it works

### Sentence splitting (published, reproducible rules)

- Sentence-final punctuation `。！？；` and half-width `! ? ;` split outside quotes; consecutive finals and trailing closers (`）】》`, etc.) stay with the preceding sentence.
- Punctuation inside quotes (`“”「」『』` and paired ASCII double quotes) does not split; but when a quote ends with final punctuation (e.g. `…？”`), the split happens right after the closing quote.
- Ellipses (`…` or `...`) never split; decimal points (digit`.`digit) never split (`3.14是圆周率。好。` = 2 sentences). A half-width `.` ends a sentence only when not decimal and preceded by a letter/Han character.
- A newline ends the current sentence if it contains Han/letter/digit content; paragraphs are non-empty lines.
- Punctuation-only fragments are not sentences.

### Scoring formula (estimation model, not an official standard)

```
Total = 0.35·Length + 0.25·LongSentence + 0.25·CommonChars + 0.15·Punctuation (each 0–100)
Length       = clamp(100 − max(0, meanLen−22)·3 − max(0, 8−meanLen)·4)
LongSentence = clamp(100 − longRatio·250)                 long = >40 Han chars
CommonChars  = clamp(100 − uncommonRatio·400)
Punctuation  = clamp(100 − max(0, 5−density)·8 − max(0, density−15)·4)
               density = punctuation marks per 100 Han chars, ideal 5–15
Grades: ≥85 easy / ≥70 fairly easy / ≥55 medium / ≥40 hard / <40 very hard
```

There is no single official readability formula for Chinese; use the score only to compare revisions of the same text.

### Common-character table

Self-made table hand-compiled from common modern-Chinese high-frequency characters: 952 unique characters (covering roughly the 800 most common). **Not an official character list**; coverage figures are for reference only, and names/technical terms may be flagged as uncommon.

## Run / test

- Open `index.html` in any browser (`file://` or any static server). Light theme by default, mobile-first (320px no-horizontal-overflow checked, see test-notes), ≥44px touch targets, `prefers-reduced-motion` supported.
- The page runs 20 known-answer self-tests on load (bottom card), re-runnable via button.
- The pure core functions sit between `/*CORE_START*/ … /*CORE_END*/` markers with no DOM dependency and can be extracted and asserted under Node; see `test-notes.md` for the verification script and results.

## Example

The prefilled sample analyzes as: 135 Han characters, 7 sentences, 3 paragraphs, mean sentence length 19.3, median 20, max 42, 1 long sentence, punctuation density 16.3/100 chars, 91 unique characters, TTR 0.674, common-character coverage 94.1%, score 84.4 (fairly easy; sub-scores 100.0 / 64.3 / 76.3 / 94.8).

## Limitations

- Score and coverage are estimation/reference figures, not official standards.
- Bigrams are adjacent-character statistics, not segmentation; no semantics or grammar analysis.
- TTR naturally drops as text lengthens; ratios on very short texts (<100 chars) are noisy.
- Rule-based splitting may differ from human judgment on complex typography (nested quotes, dashes, book-title marks).
- Analysis cap 200,000 characters (truncated with notice); UI shows at most 200 sentence rows and 100 long sentences — full data is in the exports.
- Not verified on real devices / WebKit (see test-notes.md).
