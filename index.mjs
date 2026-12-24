import { readFileSync } from 'node:fs'

/**
 * Bloom 主题皮肤 —— 服务端行。
 *
 * 皮肤是纯数据：15 份 OKLCH 色板样式表与语义 token 覆盖。宿主对单个
 * client descriptor 的 contributes.skins 上限是 8 条，因此 package.json 用
 * agnes.clientDescriptors 把 15 套拆成两行：ext:bloom/theme-a（8 套）与
 * ext:bloom/theme-b（7 套），分别指向 extensions/theme-a 与 extensions/theme-b
 * 下的 agnes.client.json。这里注册两份说明 Skill，让模型能按源色板的色相与
 * 对比度约束回答选色、排障与验收问题。
 */
const GUIDE = new URL('./skills/bloom-palette-guide/SKILL.md', import.meta.url)
const OPS = new URL('./skills/bloom-theme-ops/SKILL.md', import.meta.url)

export const main = {
  inject: ['skills'],
  apply(ctx) {
    ctx.skills.register({
      name: 'bloom-palette-guide',
      description:
        'Pick, compare or explain one of the fifteen Bloom Morandi OKLCH palettes in the Agnes workbench, including light/dark behaviour, WCAG AA contrast constraints, glass regions and wallpaper availability.',
      body: readFileSync(GUIDE, 'utf8'),
    })
    ctx.skills.register({
      name: 'bloom-theme-ops',
      description:
        'Operate and troubleshoot the Bloom theme skins in the Agnes workbench: select a skin, verify it applied, check contrast and glass fallbacks, and diagnose a skin that does not paint.',
      body: readFileSync(OPS, 'utf8'),
    })
  },
}

/**
 * 第二组皮肤描述行：只声明 ext:bloom/theme-b 的剩余 7 套皮肤，
 * 不注册任何工具或 Skill，apply 保持为空，避免重复注册。
 */
export const themeBSkins = {
  apply() {},
}

