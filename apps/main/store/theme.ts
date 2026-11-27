import { createStore } from '@/config/store'
import qiankun from '@/config/qiankun'
import type { ThemeType } from '@saco/theme'
import { theme } from '../theme'
import type { Theme } from '../theme'

export type { Theme, ThemeType }

const syncMicro = () => {
	qiankun.send('all', 'theme-update', {
		type: theme.themeType,
		value: theme.colors,
	})
}

let listened = false

export const useThemeStore = createStore('theme', {
	state() {
		return {
			/** 是否跟随系统 */
			isSystem: theme.followSystemTheme,
			/** 主题类型 */
			type: theme.themeType,
			/** 主题色 */
			theme: theme.colors as Theme,
		}
	},
	actions: {
		init() {
			// 色表是异步灌进来的，订阅后子应用才能拿到完整颜色。
			if (listened) {
				return
			}
			listened = true
			theme.subscribe(() => {
				this.type = theme.themeType
				this.isSystem = theme.followSystemTheme
				this.theme = theme.colors as Theme
				syncMicro()
			})
			syncMicro()
		},
		setSystem(flag: boolean) {
			theme.followSystemTheme = flag
		},
		setType(value: ThemeType) {
			theme.themeType = value
		},
	},
})
