---
name: bloom-theme-ops
description: Operate and troubleshoot the Bloom theme skins in the Agnes workbench: select a skin, verify it applied, check contrast and glass fallbacks, and diagnose a skin that does not paint.
---

# Bloom 皮肤操作与排障

## 安装与启用

1. 在插件管理里从本地路径或发布版本安装本包，确认包状态为「已启用」。
2. 打开「设置 → 外观 → 皮肤」，列表里应出现 15 项 `Bloom · <色名>`，每项同时提供浅色与深色两档。
3. 任选一项后，界面主色、底色与玻璃质感立即变化；切换浅色 / 深色应保持同一套色板，而不是换回内置主题。

## 验收要点

- 主色与底色的对比度不低于 4.5:1；检查应覆盖 15 套 × 明暗共 30 组。
- 玻璃只出现在结构性区域；消息正文、代码块与终端保持纯色，滚动时不应出现模糊拖影。
- 四张壁纸各自只随对应配色出现；其余配色不得引用不存在的图片。
- 皮肤不改变状态色、不隐藏任何原生控件、不接收键盘焦点、不注入可执行脚本。

## 常见问题

- **列表里没有 Bloom**：先确认包已启用，再确认 `extensions/theme-a/agnes.client.json`、`extensions/theme-b/agnes.client.json` 与包内 `skins/` 目录都在发布文件清单里；皮肤条目缺少 `skins` 数组时宿主整包跳过。单个描述最多 8 套，15 套必须像本包一样拆成两行。
- **选中后没有任何变化**：检查样式表是否只覆盖了未知选择器。有效的锚点是宿主语义 token（`--agnes-bg-*`、`--agnes-text-*`、`--agnes-brand-*`、`--agnes-line-*`）与 `[data-agnes-region]` 区域；`.dark` 下才生效的规则必须用 `.dark` 前缀。
- **浅色正常、深色没变**：深色档写在同一张样式表的 `.dark` 作用域里，而不是单独文件。
- **壁纸 404**：壁纸必须放在该皮肤的 `assets/` 目录并使用相对路径 `assets/<name>.jpg`，由宿主改写为皮肤路由；不要写成绝对路径或远程 URL。
- **文字发灰、可读性差**：说明把气质轨（morandi RGB）当成了文字色。文字与按钮只能用可读轨，气质轨只配 `rgba(..., 0.05~0.2)` 氛围层。

## 卸载

在插件管理里禁用本包后，皮肤条目从列表消失，界面回到内置主题；已选中的皮肤不会残留自定义属性。
