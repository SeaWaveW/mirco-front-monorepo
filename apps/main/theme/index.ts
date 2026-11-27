import './vars.scss'
import { createAppTheme } from 'packages/theme'
import type { ThemeColors } from './module/types'

type ThemeColorMap = ThemeColors & Record<string, string>

/** Webpack 没有 import.meta.glob，按 light / dark 文件名交给公共主题 */
const themeColors = {
	'./module/light.json': () => import('./module/light.json'),
	'./module/dark.json': () => import('./module/dark.json'),
}

/** 由 packages/theme 生成，不要手改 */
export const theme = createAppTheme<ThemeColorMap>(themeColors)

export type { ThemeColors as Theme }
