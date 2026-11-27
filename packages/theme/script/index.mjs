import fs from 'node:fs'
import path from 'node:path'

const appDir = path.resolve(process.argv[2] || process.cwd())
process.chdir(appDir)

const { convertStyleXlsx } = await import('./convert.mjs')

const filePath = path.join(appDir, 'theme', 'style.xlsx')
const moduleDir = path.join(appDir, 'theme', 'module')

/** 各应用的 index 都一样，只接自己生成的色表 */
const appIndex = `import './vars.scss'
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
`

convertStyleXlsx(filePath, moduleDir)
	.then(() => {
		fs.writeFileSync(
			path.join(appDir, 'theme', 'index.ts'),
			appIndex,
			'utf8',
		)
		console.log('theme/index.ts 写入成功')
	})
	.catch((err) => {
		console.error('theme 脚本执行失败:', err)
		process.exit(1)
	})
