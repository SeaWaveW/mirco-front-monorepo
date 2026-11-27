import { t } from '../i18n'
import { createStore } from '@/config/store'
import qiankun from '@/config/qiankun'
import router, { refreshPath } from '@/config/router'
import { useAppStore } from './app'
export interface TabItem {
	app: string
	path: string
	title: string
	fullPath: string
	query: AnyObj
}

export const matchPath = (path: string) =>
	path
		.split('/')
		.map((str) => (/\d/g.test(str) ? `*` : str))
		.join('/')

export const useTabStore = createStore(
	'tab',
	{
		state() {
			return {
				active: '',
				routes: [] as TabItem[],
			}
		},
		actions: {
			go(item: TabItem) {
				const path = item.app === 'main' ? item.path : item.fullPath
				router.push({
					path,
					query: item.query,
				})
			},
			add(app: string, path: string, title: string, query: Object = {}) {
				const prefix = app === 'main' ? '' : `/${app}`
				const fullPath = prefix + path
				const appStore = useAppStore()
				if (fullPath === appStore.redirect.backPath) return
				const mPath = matchPath(path)
				const item: TabItem = {
					app,
					path: mPath,
					title: title || t('untitled'),
					fullPath,
					query,
				}
				const index = this.routes.findIndex(
					(tItem: TabItem) =>
						tItem.app === item.app && tItem.path === item.path,
				)
				if (index === -1) {
					this.routes.push(item)
				} else {
					this.routes.splice(index, 1, {
						...this.routes[index],
						...item,
					})
				}
				this.active = item.fullPath
			},
			delete(item) {
				// 若长度为1，则视为关闭所有
				if (this.routes.length === 1) {
					this.clear()
					const appStore = useAppStore()
					router.push(appStore.redirect.backPath)
				}
				// 否则
				else {
					// 寻找下标
					const index =
						typeof item === 'string'
							? this.routes.findIndex(
									(tItem: TabItem) => tItem.fullPath === item,
								)
							: this.routes.findIndex(
									(tItem: TabItem) =>
										tItem.app === item.app &&
										tItem.path === item.path,
								)
					if (index === -1) return
					// 获取应用名
					const appName = this.routes[index].app
					// 若当前删除是激活项
					if (item.fullPath === this.active) {
						// 下一激活项
						const nextActiveItem =
							this.routes[index - 1] || this.routes[index + 1]
						this.active = nextActiveItem.fullPath
					}
					// 删除
					this.routes.splice(index, 1)

					// 子应用关闭
					const appStore = useAppStore()
					const isMicro = appStore.isMicro(appName)
					if (isMicro) {
						const isHaveTab = this.routes.some(
							(tItem: TabItem) => tItem.app === appName,
						)
						if (!isHaveTab) {
							qiankun.unmount(appName)
						}
					}
				}
			},
			refresh(item: TabItem) {
				if (item.app === 'main') {
					router.replace(refreshPath)
				} else {
					qiankun.send(item.app, 'router-refresh', null)
				}
			},
			other(item: TabItem) {
				this.routes = [item]
				this.active = item.fullPath
			},
			setTitle(app: string, path: string, title: string) {
				const mPath = matchPath(path)
				const index = this.routes.findIndex(
					(tItem: TabItem) =>
						tItem.app === app && tItem.path === mPath,
				)
				if (index !== -1 && title) {
					this.routes[index].title = title
				}
			},
			setActive(fullPath: string) {
				this.active = fullPath
			},
			clear() {
				this.active = ''
				this.routes = []
			},
		},
	},
	['active', 'routes'],
)
