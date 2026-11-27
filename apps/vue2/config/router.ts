import Vue from 'vue'
import VueRouter, { RouteConfig, Route } from 'vue-router'
Vue.use(VueRouter)

// 定义路由
const routes: Array<RouteConfig> = []
// 生成路由树
const deepRouterTree = (list: Array<RouteConfig>, parent?: RouteConfig) => {
	list.forEach((item: RouteConfig) => {
		if (parent) {
			item.path = `${parent.path}${item.path}`
		}
		routes.push(item)
		// 存在子项
		if (Array.isArray(item.children)) {
			// 递归
			deepRouterTree(item.children, item)
			// 防止链路
			delete item.children
		}
	})
}
// 获取文件
const injectionRoute: __WebpackModuleApi.RequireContext = require.context(
	'../src/',
	true,
	/\/(.*)router\/(.*)\.ts$/,
)
// 遍历文件
injectionRoute.keys().forEach((paths: string) => {
	// 获取导出
	const values: Array<RouteConfig> | RouteConfig =
		injectionRoute(paths).default
	// 递归
	deepRouterTree(Array.isArray(values) ? values : [values])
})

// 组件钩子函数
import { Component } from 'vue-property-decorator'
Component.registerHooks([
	'beforeRouteEnter',
	'beforeRouteLeave',
	'beforeRouteUpdate',
])

export default (basePath: string = '/') => {
	const router = new VueRouter({
		mode: 'history',
		base: basePath,
		routes,
		// 页面滚动行为
		scrollBehavior(
			to: Route,
			from: Route,
			savedPosition: void | { x: number; y: number },
		) {
			if (savedPosition) {
				return savedPosition
			} else {
				return { x: 0, y: 0 }
			}
		},
	})
	router.addRoute({
		name: 'router-refresh',
		path: '/router-refresh',
		component: {
			render(h) {
				return h('div')
			},
		},
		meta: { keepAlive: true },
		beforeEnter(_to, from, next) {
			setTimeout(() => {
				router.replace({ path: from.path, query: from.query })
			}, 50)
			next()
		},
	})

	return {
		router,
	}
}
