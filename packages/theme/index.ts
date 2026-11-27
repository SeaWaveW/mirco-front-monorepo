import { createTheme } from '@saco/theme'
import type { ColorsConfig } from '@saco/theme'

/**
 * 各应用共用的主题入口。色表由该应用的 style.xlsx 生成。
 * 属性名是 theme-type，和 Tailwind、变量选择器一致。
 * 壳应用是 Vue 2.7，这里用无框架入口。`@saco/theme/vue` 只接 Vue 3。
 * @param colors light / dark 色表
 */
export const createAppTheme = <Colors extends Record<string, string>>(
	colors: ColorsConfig<Colors>,
) =>
	createTheme<Colors>({
		themeAttrName: 'theme-type',
		colors,
	})
