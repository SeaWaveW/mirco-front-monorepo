import type { Router, RouteLocationRaw, RouteRecordRaw } from 'vue-router'
// 任意键值的对象
export interface AnyObj {
	[propname: string]: any
}

// 单项route
export interface RouterRaw extends RouteLocationRaw {
	name?: string
	path?: string
	component?: any
	children?: Array<RouterRaw>
	redirect?: string
	meta?: {
		layout?: boolean
		cache?: number
		title?: string
	}
	replace?: boolean
	query?: AnyObj
	params?: AnyObj
}

// 后台
export interface RouterRawCache extends RouterRaw {
	meta: {
		cache: number
	}
}

// 子项一定存在
export interface RouterRawChildren extends RouteRecordRaw {
	children: Array<RouterRawChildren>
}

// 实例
export interface RouterInstance extends Router {
	push: (route: RouterRaw, iteration?: boolean) => Promise<any>
	replace: (route: RouterRaw, iteration?: boolean) => Promise<any>
	delete: (route: RouterRaw) => void
	open: (route: string) => void
}

// 刷新方法
export type RouterRenovate = (route: RouterRaw, iteration?: boolean) => void

// 历史记录
export type RouterHistory = (
	route: RouterRaw,
	iteration?: boolean,
	currentRoute: RouterRaw,
) => void
