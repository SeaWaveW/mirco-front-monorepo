import { t } from '../i18n'
import Vue from 'vue'
import VueRouter from 'vue-router'
import type {
	RouteConfig,
	Route,
	NavigationGuardNext,
	RawLocation,
} from 'vue-router'

type RouterSkipFun = (route: RawLocation) => Promise<Route> // 类型定义
const routerReplace: RouterSkipFun = VueRouter.prototype.replace
VueRouter.prototype.replace = function (this: any, route: RawLocation) {
	return routerReplace.call(this, route).catch((err: any) => err)
}
const routerPush: RouterSkipFun = VueRouter.prototype.push
VueRouter.prototype.push = function (this: any, route: RawLocation) {
	return routerPush.call(this, route).catch((err: any) => err)
}
const routerResolve = VueRouter.prototype.resolve
;(VueRouter.prototype as any).open = (route: RawLocation | Route) => {
	const params = typeof route === 'string' ? { path: route } : route
	const url = routerResolve(params as RawLocation)
	window.open(url.href, '_blank')
}
Vue.use(VueRouter)
let router: VueRouter // vue实例
export const refreshPath = '/router-refresh'
// 定义路由
let routes: Array<RouteConfig> = [
	{
		path: '/',
		name: 'layout',
		component: () =>
			import(
				/* webpackChunkName: "layout-component" */ '../components/Layout/index.vue'
			),
		children: [
			{
				path: '/home',
				name: 'home',
				component: () =>
					import(/* webpackChunkName: "home" */ '../views/home.vue'),
				meta: {
					layout: true,
					title: t('home'),
				},
			},
		],
	},
	{
		path: '*',
		name: 'not-found',
		component: () =>
			import(/* webpackChunkName: "not-found" */ '../views/404.vue'),
		meta: {
			title: t('not_found'),
		},
	},
]

// 实例方法
const initRouter = () => {
	const instance = new VueRouter({
		mode: 'history',
		base: '/',
		routes,
		// 页面滚动行为
		scrollBehavior(
			_to: Route,
			_from: Route,
			savedPosition: void | { x: number; y: number },
		) {
			if (savedPosition) {
				return savedPosition
			} else {
				return { x: 0, y: 0 }
			}
		},
	})
	routes = null as any
	return instance
}
// 创建实例
router = initRouter()

// 添加子应用
import type { AppConfig } from './qiankun'
export const addMicroApps = (list: Array<AppConfig>) => {
	list.forEach(({ name, entry, isLayout }) => {
		const route = {
			name,
			path: `/${name}/*`,
			component: () =>
				import(
					/* webpackChunkName: "children-component" */ '../components/Children'
				),
			meta: {
				entry,
				layout: isLayout,
			},
		}
		if (isLayout) {
			router.addRoute('layout', route)
		} else {
			router.addRoute(route)
		}
	})
}

// 获取子应用
import { getBaseMicroApps } from '../api/app'
import { useAppStore } from '../store/app'
export const getMicroApps = async () => {
	const res = await getBaseMicroApps()
	const { redirect, apps } = res.data
	const appStore = useAppStore()
	appStore.saveInfos(apps, redirect)
	addMicroApps(apps)
}

import { useUserStore } from '../store/user'
import { useTabStore, matchPath, TabItem } from '../store/tab'
import { useMenuStore } from '../store/menu'

// 路由是否需要更新
const keepRouter = (name: string, to: Route) => {
	const tabStore = useTabStore()
	let refresh = true
	if (to.meta!.keepAlive) {
		const mPath = matchPath(to.path)
		const fullPath = `/${name}${to.path}`
		const tabItem = tabStore.routes.find(
			(item: TabItem) => item.app === name && item.path === mPath,
		)
		if (tabItem) {
			const isQuery =
				JSON.stringify(to.query) !== JSON.stringify(tabItem.query)
			const isFull = fullPath !== tabItem.fullPath
			refresh = isQuery || isFull
		} else {
			// 不是tab页直接刷新
			refresh = true
		}
	}
	return refresh
}

// 路由刷新
const refreshRoute = (to: Route) => {
	to.meta!.cache = new Date().getTime()
}

// 路由操作
router.beforeEach((to: Route, from: Route, next: NavigationGuardNext) => {
	const appStore = useAppStore()
	const userStore = useUserStore()
	const tabStore = useTabStore()
	const menuStore = useMenuStore()
	// 当为根路径时
	if (to.path === '/') {
		// 根据是否登录决定重定向
		if (userStore.info.uuid) {
			next(appStore.redirect.backPath)
		} else {
			next(appStore.redirect.frontPath)
		}
	} else {
		// 当为后台页面时
		if (to.meta?.layout) {
			// 若未登录
			if (!userStore.info.uuid) {
				// 去登录页
				next(appStore.redirect.frontPath)
			}
			// 否则已登录
			else {
				// 若是前往空白页
				if (to.path === refreshPath) {
					refreshRoute(from)
					next()
				}
				// 否则为正常页面
				else {
					const isMicro = appStore.isMicro(to.name as string)
					// 若是子应用
					if (isMicro) {
						// 获取路径值
						const microPaths = to.path
							?.split(to.name as string)
							.filter((str) => str && str !== '/')
						// 若存在页面路径
						if (microPaths?.length) {
							// 放行
							next()
						}
						// 否则
						else {
							// 重定向至首页
							next(appStore.redirect.backPath)
						}
					}
					// 即为本应用
					else {
						// 新旧路由比较
						const refresh = keepRouter('main', to)
						if (refresh) {
							refreshRoute(to)
						}
						tabStore.add(
							'main',
							to.path,
							menuStore.title[to.path] || to.meta!.title,
							to.query,
						)
						// 放行
						next()
					}
				}
			}
		}
		// 否则为前台页
		else {
			const isMicro = appStore.isMicro(to.name as string)
			// 若是子应用
			if (isMicro) {
				// 获取路径值
				const microPaths = to.path
					?.split(to.name as string)
					.filter((str) => str && str !== '/')
				// 若存在页面路径
				if (microPaths?.length) {
					// 放行
					next()
				}
				// 否则
				else {
					// 重定向
					next(appStore.redirect.frontPath)
				}
			} else {
				if (!to.name) {
					// 重定向
					next(appStore.redirect.frontPath)
				} else {
					// 放行
					next()
				}
			}
		}
	}
})

export default router
