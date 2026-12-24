# Bloom theme skins

Agnes 工作台的「玻璃 + 莫兰迪」主题皮肤包。把 Bloom 0.35.0 的十五套中国风 OKLCH 配色带进工作台，每套同时提供浅色与深色两档，主色与底色的对比度沿用源仓库按 WCAG AA（≥ 4.5:1）反推校准的结果。

## 里面有什么

- `extensions/theme-a/agnes.client.json`、`extensions/theme-b/agnes.client.json`：8 + 7 条皮肤条目，每条声明 id、显示名、样式表路径，以及 `--agnes-*` 语义 token 的浅色 / 深色值。宿主对单个 client descriptor 的 `contributes.skins` 上限是 8 条，因此 15 套按 `PALETTE_GROUPS` 顺序拆成两行（`ext:bloom/theme-a`、`ext:bloom/theme-b`）。
- `extensions/theme-a/skins/bloom-<variant>/skin.css`、`extensions/theme-b/skins/bloom-<variant>/skin.css`：该配色的玻璃、氛围渐变与区域背景规则，只使用宿主公开 token 与 `[data-agnes-region]` 锚点。
- 同目录的 `assets/`：朱砂、桃夭、天青、黛蓝四套配色各带一张壁纸，其余配色使用纯渐变。
- `skills/bloom-palette-guide`、`skills/bloom-theme-ops`：选色建议与安装、验收、排障说明，由模型的 Skill 列表加载。

## 安装

在插件管理里从本地路径或已发布版本安装本包，确认状态为「已启用」。随后打开「设置 → 外观 → 皮肤」，列表会出现 15 项 `Bloom · <色名>`；选中即生效，浅色与深色跟随外观设置。

装包或启用包不会自动套用皮肤，必须显式选择一次。

## 配色

| 变体 | 中文名 | 色相 | 壁纸 |
| --- | --- | --- | --- |
| cinnabar | 朱砂 Cinnabar | 25 | 有 |
| dawn | 粉霞 Dawn | 8 | 无 |
| tangerine | 橙黄 Tangerine | 47 | 无 |
| aurora | 落霞 Afterglow | 72 | 无 |
| stone | 赭石 Stone | 29 | 无 |
| amber | 琥珀 Amber | 70 | 无 |
| osmanthus | 轻黄 Osmanthus | 98 | 无 |
| mint | 草色 Mint | 160 | 无 |
| sage | 竹青 Sage | 115 | 无 |
| ripple | 天青 Ripple | 195 | 有 |
| mist | 黛蓝 Mist | 240 | 有 |
| lapis | 青金 Lapis | 258 | 无 |
| lavender | 青莲 Lavender | 295 | 无 |
| silverrose | 银红 Silver Rose | 320 | 无 |
| petal | 桃夭 Petal | 350 | 有 |

## 边界

- 皮肤是纯数据：不含可执行脚本、不读取用户文件、不访问网络、不修改宿主 DOM 结构。
- 不覆盖成功 / 警告 / 危险 / 信息状态色，保证语义稳定。
- 玻璃只作用于结构性区域，正文与代码保持纯色；系统要求降低透明度或强制颜色时退回纯色。
- 零运行时依赖。

## 许可证

MIT，见 `LICENSE`。
