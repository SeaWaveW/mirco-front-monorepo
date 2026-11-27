import './style.css'

import { createApp } from 'vue'
import type { App } from 'vue'
import AppCom from './App.vue'
import { createPinia } from 'pinia'
import piniaPluginPersist from 'pinia-plugin-persist'
import createdRouter from './router'
import type { Router, RouterHistory } from 'vue-router'
import { useQiankunStore } from '@/store/qiankun'

const pinia = createPinia()
pinia.use(piniaPluginPersist)

let vue: App<Element>
let router: Router
let history: RouterHistory
const render = (props?: any) => {
	// 创建应用
	vue = createApp(AppCom)
	// 使用通信插件
	vue.use(pinia)
	// 保存qiankun通信
	const qiankunStore = useQiankunStore()
	qiankunStore.SAVE(props)
	// 设置基础路径
	const routerPath = props?.activeRule || `/${props?.name || ''}`
	// 创建路由
	const Router = createdRouter(routerPath)
	// 保存变量
	router = Router.router
	history = Router.history
	// 使用路由插件
	vue.use(router)
	// 获取dom
	const container = (props?.container || `#${PACKAGE_NAME}`) as Element
	// 进行应用挂载
	vue.mount(container)
}

import {
	renderWithQiankun,
	qiankunWindow,
} from 'vite-plugin-qiankun/dist/helper'
window.__POWERED_BY_QIANKUN__ = qiankunWindow.__POWERED_BY_QIANKUN__ as any
renderWithQiankun({
	mount(props) {
		render(props)
	},
	bootstrap() {},
	update(props) {},
	unmount(props) {
		vue?.unmount?.()
		history?.destroy?.()
	},
})
// 独立运行时
if (!window.__POWERED_BY_QIANKUN__) {
	render({})
}
