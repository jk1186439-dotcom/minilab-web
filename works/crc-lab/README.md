# CRC 校验与纠错诊断台 · CRC & Hamming Lab

参数化 CRC 计算与误码诊断：文本（UTF-8）/十六进制双输入，五种常用预设
（CRC-8、CRC-16/MODBUS、CRC-16/CCITT-FALSE、CRC-16/XMODEM、CRC-32/ISO-HDLC）
与自定义 width/poly/init/refin/refout/xorout，逐字节寄存器轨迹，单比特/突发
误码注入与余式检出判定，Hamming(7,4) 编码/伴随式纠错（含双错误纠演示），
简单校验和/Fletcher-16/Adler-32 对照，已知答案自检。
Parametric CRC computation and error-injection diagnosis: text (UTF-8) / hex
input, five presets plus custom parameters, per-byte register trace,
single-bit/burst error injection with syndrome detection, Hamming(7,4)
encode/syndrome correction (including double-error miscorrection), checksum
comparison, and known-answer self-tests.

在线体验 / Live demo: https://jk1186439-dotcom.github.io/minilab-web/works/crc-lab/

> 口径 / Scope：CRC 是检错码不是加密，任何人都能为篡改数据重算合法 CRC，
> 不能防伪造；Hamming(7,4) 为 SEC（纠 1 位），双错会误纠（非 SECDED）。
> CRC detects errors, it does not correct them and is not cryptography;
> Hamming(7,4) is SEC, double errors miscorrect.

## 原理 / Method

- 通用参数化实现（口径同 CRC RevEng catalogue）：寄存器初值 `init`，
  `refin` 时每字节先 8 位反射再送入寄存器高位；每字节做 8 次移位——
  最高位为 1 时左移后异或 `poly`（不含最高位的生成多项式），否则只左移；
  结束时按 `refout` 反射、异或 `xorout`。逐位移位实现不用查表，
  页面轨迹表即算法本身。width 支持 8–32。
- 检出判定：接收方重算 CRC 与附带值比较，异或称余式（syndrome），
  非零即检出。CRC 为线性码：同长度下余式只取决于错误图案
  （init/xorout 在异或中抵消）。突发长度 ≤ width 必被检出
  （错误多项式次数 < 生成多项式且常数项非零，不可能被整除）；
  错误图案恰为生成多项式倍数时漏检（如 CRC-8 的 9 位图案 `100000111`、
  XMODEM 的 17 位图案 `10001000000100001`），自检中锁定演示。
- 附加 CRC 后整体余式：XMODEM（大端附）、CRC-8、MODBUS（小端附）为 0；
  CRC-32（小端附）为常数 `0x2144DF1C`。
- Hamming(7,4) 偶校验：p1 覆盖位置 1,3,5,7，p2 覆盖 2,3,6,7，
  p4 覆盖 4,5,6,7，数据位在 3,5,6,7。伴随式 `s=s1+2·s2+4·s4`，
  单错时 s 恰为出错位置；最小距离 3。双错时 s 指向第三位置，
  「纠正」得到另一个合法码字、数据误纠且不可察觉。
- 对照校验和：字节和 mod 256（与顺序无关，交换/补偿误差不检出）、
  Fletcher-16（a,b 模 255，结果 `(b<<8)|a`）、Adler-32
  （a 初值 1、模 65521，结果 `(b<<16)|a`）。

## 启动 / Run

单文件 `index.html`，无外部依赖，双击或任意静态服务器打开即可：
`python3 -m http.server` 后访问本目录。输入与参数自动存 localStorage，
分享链接以 URL 参数编码（`m/i/p/em/eb/ei/bl/hd/he/h1/h2`）。
Single self-contained `index.html`; open directly or serve statically.

## 测试 / Test

```bash
node ../crc-verify.js   # 抽取 CORE 段独立断言 + 独立查表实现交叉核对 + 引擎桩 DOM 实跑
```

页面底部内置自检（同一核心 `selfTest()`，≥30 项）。已知答案示例
（ASCII `"123456789"` 的 check 值，CRC 领域通用校验串）：

| 预设 | 参数 | check |
|---|---|---|
| CRC-8 | poly 0x07，init 0x00 | 0xF4 |
| CRC-16/MODBUS | poly 0x8005 反射，init 0xFFFF | 0x4B37 |
| CRC-16/CCITT-FALSE | poly 0x1021，init 0xFFFF | 0x29B1 |
| CRC-16/XMODEM | poly 0x1021，init 0x0000 | 0x31C3 |
| CRC-32/ISO-HDLC | poly 0x04C11DB7 反射，init/xorout 0xFFFFFFFF | 0xCBF43926 |

另：空串 CRC-32 = 0x00000000，单字节 0x00 的 CRC-32 = 0xD202EF8D，
CRC-32 "abc" = 0x352441C2，Adler-32 "Wikipedia" = 0x11E60398。

## 示例 / Example

默认输入 `123456789`：五预设结果与上表 check 逐一吻合；展开轨迹可看
XMODEM 寄存器逐字节变化。在②把突发长度改为 16、任意起始位，余式恒非零
（全位置扫描 57/57 检出）；③默认数据 1011、位置 5 单错，伴随式 s=5
纠正成功，切到双错（位置 5、6）则 s=3 误纠、数据被改。
④中 `01 02` 与 `02 01` 字节和同为 3，CRC-32 分别为 0xB6CC4292 与
0x04E840EB。

## 限制 / Limitations

- CRC 只检错不纠错、不防伪造；突发 > width 或生成多项式倍数图案可漏检。
- Hamming(7,4) 仅 SEC；扩展 Hamming（SECDED）未实现，页面如实标注。
- 输入上限 16,384 字节；轨迹页面渲染前 256 行（导出含完整轨迹）；
  全位置扫描仅在输入 ≤128 字节时自动运行。
- 未做真机/WebKit 实测（见测试记录）；性能为本机量级估算。

## 来源 / Sources

方法为教科书/标准内容：CRC 参数模型与 check 值口径（CRC RevEng
catalogue 的 width/poly/init/refin/refout/xorout/check 定义）、
Hamming 码（Hamming, 1950）、Fletcher 校验和（Fletcher, 1982）、
Adler-32（RFC 1950）。实现为自研，未复制开源代码。MIT。
