import { RouteRecordRaw } from 'vue-router'
import { h } from 'vue'

// 定义路由
const routes: Array<RouteRecordRaw> = []
// 路由生成函数
const deepRouterTree = (
	list: Array<RouteRecordRaw> = [],
	parent?: RouteRecordRaw,
) => {
	list.forEach((item) => {
		if (parent) {
			item.path = parent.path + item.path
		}
		routes.push(item)
		// 存在子项
		if (Array.isArray(item.children)) {
			// 递归
			deepRouterTree(item.children, item)
		}
	})
}
// 获取文件集合
const files: AnyObj = import.meta.glob('@/router/*.ts', {
	eager: true,
})
// 循环文件
Object.keys(files).forEach((paths) => {
	// 文件导出为对象或数组
	const value = files[paths].default
	// 转成数组
	const values = Array.isArray(value) ? value : [value]
	// 递归
	deepRouterTree(values)
})

import { createWebHistory, createRouter } from 'vue-router'

export default (basePath: string = '/') => {
	const history = createWebHistory(basePath)
	const router = createRouter({
		history,
		routes,
	})
	router.addRoute({
		name: 'router-refresh',
		path: '/router-refresh',
		component: { render: () => h('div') },
		meta: { keepAlive: true },
		beforeEnter(_to, from) {
			setTimeout(() => {
				router.replace({ path: from.path, query: from.query })
			}, 50)
		},
	})

	return {
		history,
		router,
	}
}
