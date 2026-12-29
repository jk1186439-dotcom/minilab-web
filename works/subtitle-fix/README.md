# 字幕重叠一键修 · Subtitle Overlap Fixer

把 SRT 字幕贴进来，立刻看清哪几条重叠，一键修好并导出可用的 .srt。Paste an SRT file, see exactly which cues overlap, fix them in one tap, and export a usable .srt. Everything runs locally; nothing is uploaded.

- 在线体验 Live: https://jk1186439-dotcom.github.io/minilab-web/works/subtitle-fix/
- 玩法 How: 首屏是示例字幕（6 条、2 处重叠，红色标出）。点「一键修好」，或直接拖动红色重叠段让两条字幕让路；两种修法可切换（前一条让路 / 后一条顺延），可撤销。下方粘贴自己的 SRT 或上传 .srt 文件（≤2MB，本地读取）实时解析。
- 带走 Take away: 下载修正版 `subtitle-fixed.srt`（按开始时间排序、重新编号、多行文本保留）、复制修正文本、分享工具链接（只编码修复方式，不含你的字幕）。
- 口径 Notes: 重叠毫秒数为两条字幕时间交集长度，完全重合单独标出；修复后相邻留 80 毫秒间隔、单条最短 300 毫秒，均为本工具默认值而非 SRT 标准；只修重叠与结束早于开始，紧贴但不重叠的不改。时间轴最多画前 60 条，修复与导出包含全部（上限 5000 条）。
- 本地运行 Run locally: 直接打开 `index.html`，或在仓库根目录 `python3 -m http.server 8127` 后访问 `/works/subtitle-fix/`。
- 技术 Tech: 原生 HTML/CSS/JavaScript，无外部数据、无登录；用户字幕不保存、不上传，刷新即回到示例。
