# 硬件资料目录

本目录收录**开源版**（NV3007 屏）的硬件资料。量产版（GC9B72 / 12pin 焊接）资料不在本仓库。

## 已上传

| 文件 | 内容 | 来源 / 版本 |
|---|---|---|
| `schematic.pdf` | 原理图 PDF，6 页 | EDA 导出 SVG（Schematic5 / V1.0 / 2026-12-07）转换，标题栏 `IntRadio_GOLDEN_restore` |
| `schematic/` | 原理图 SVG 源文件，6 页 | `D:\PCB\SCH_Schematic.tar` 解包，嘉立创EDA 原生导出 |
| `BOM.csv` | 物料清单 | EDA 导出 `BOM_New Design_Schematic5_2026-11-30.xlsx` 转 CSV（2026-11-30 版，比原理图旧，最终请以最新 PCB 导出为准） |

## 待补充

| 文件 | 说明 |
|---|---|
| `gerber/` | Gerber 打板文件——旧版 `Gerber_PCB2_2026-12-07.zip` 已失效，新版待 PCB 定稿后重新生成上传 |
| `assembly/` | 位号图 / 装配图 |

## 明确不上传

- **历史三板方案**：`CW.epro` / `Radio.epro` / `MergedPanel*` / `ReuseBlock*` / `Gerber_RadioAll.zip`
- **旧版工程**：工作区 `IntRadio_GOLDEN_beforePowerRework_2026-12-05.epro`（电源重构前）
- **内部成本表**：`BOM_成本估算_*.csv`（含单价/成本/价格来源，非公开资料）
- **量产版资料**：GC9B72 12pin 焊接封装（`ZJY283-2064KIWPG02-H12.kicad_mod` / `.lib`）、背光限流/双版本工程组织文档——均为不开源部分
