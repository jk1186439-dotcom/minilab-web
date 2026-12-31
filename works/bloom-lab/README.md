# 布隆过滤器诊断台 · Bloom Lab

单文件、自包含、无外部依赖的布隆过滤器参数计算与真实模拟工具。
A single-file, self-contained Bloom filter sizing and real-simulation tool with no external dependencies.

在线体验 / Live: https://jk1186439-dotcom.github.io/minilab-web/works/bloom-lab/

## 原理 / How it works

- 理论公式 / Theory: `m = ⌈−n·ln p / (ln 2)²⌉`，`k = round((m/n)·ln 2)`，
  实际理论误判率 `(1−e^(−kn/m))^k`，位占用率 `1−e^(−kn/m)`。
  手动覆盖 m/k 时按覆盖值代回公式，不再声称最优。
- 双哈希 / Double hashing (Kirsch–Mitzenmacher): 位置 `g_i = (h1 + i·h2) mod m`。
  h1、h2 为两个不同初始值的 FNV-1a 32 位哈希（混入用户种子），再经 splitmix 风格雪崩混合，h2 强制为奇数。
- 真实模拟 / Real simulation: 构建真实位数组（`Uint8Array`），插入模拟生成键
  （`member-种子-序号`，明确标注为模拟）或用户粘贴/导入的键列表，再用非成员探针键实测误判数，
  给出 Wilson 95% 置信区间并判断理论值是否落在区间内。同种子结果可复现（校验和一致）。
- 反算 / Reverse sizing: 给定内存预算 + n，在整数 k=1…128 中逐个代入取最低误判率；
  给定预算 + p，用解析式 `n = ⌊−m(ln2)²/ln p⌋` 求最大 n 并代回 m 公式验证不超预算。
- 计数模式 / Counting mode: 每位换成 8 位计数器（内存 ×8）实现删除；计数器上限 255，
  饱和或键不在已插入集合中时拒绝删除，避免破坏其他键。
- 三类数字分开标注：理论公式值 / 模拟实测值 / 用户数据，互不冒充。

## 启动 / Run

直接用浏览器打开 `index.html` 即可（file:// 也可），或任意静态服务器：

```bash
python3 -m http.server 8000
# 打开 http://127.0.0.1:8000/works/bloom-lab/
```

Open `index.html` in any modern browser, or serve the folder with any static server.

## 测试 / Test

页面内含「已知答案自检」15 项（打开即跑，逐项 ✓/✗），期望值按公式手算写死。
另有 Playwright 验收脚本（独立公式复算、导出内容校验、10 个视口无横向溢出、控制台错误为 0），
位于仓库外的轮次记录目录，运行两遍须全过。

The page ships a 15-case known-answer self-check that runs on load. A Playwright
acceptance script (independent formula recomputation, export content checks,
10 viewports, zero console errors) is run twice and must pass fully.

## 示例 / Example

默认样例：n=10000、p=1% → m=95851 bits（≈11.70 KiB）、k=7、
实际理论误判率 ≈1.0039%、理论占用率 ≈51.82%、每元素 9.5851 bits，
与精确集合（假设 16 字节/元素）相比节省 ≈13.35×。
种子 42、非成员测试 20000 个时实测误判 183 个（0.915%），落在 95% 置信区间判断内。

## 限制 / Limitations

- 理论值假设哈希均匀独立；双哈希是近似，真实误判率以实测为准。
- 超载（实际元素数 > 设计 n）误判率快速上升且不报错，只会悄悄变差。
- 标准模式不可删除、不可枚举成员；无假阴性，「可能存在」需回源确认。
- 页面模拟上限：插入 ≤200,000、非成员测试 ≤200,000、标准模式 m ≤50,000,000 bits、
  计数模式 m ≤20,000,000；超出只给理论值并明说未模拟。
- 计数器为 8 位（上限 255），高碰撞场景可能饱和并拒绝删除。
- Theory assumes uniform independent hashes; overload degrades silently;
  standard mode cannot delete or enumerate; simulation caps are listed above.

## 来源 / Sources

- Bloom, B. H. (1970). Space/Time Trade-offs in Hash Coding with Allowable Errors. CACM 13(7).
- Kirsch, A. & Mitzenmacher, M. (2006). Less Hashing, Same Performance: Building a Better Bloom Filter.
- FNV hash: Fowler–Noll–Vo hash (FNV-1a variant).
- Wilson score interval for binomial proportions.
