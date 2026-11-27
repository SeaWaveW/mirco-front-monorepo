import './public-path'
import './tailwind.css'
import Vue from 'vue'
Vue.config.productionTip = process.env.NODE_ENV !== 'production'

import App from './App.vue'
import type VueRouter from 'vue-router'
import createdRouter from './router'
import store from './store'
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'
Vue.use(ElementUI)

let vue: Vue
let router: VueRouter

const render = (props: QiankunProps) => {
	const routerPath = props?.activeRule || `/${props?.name || ''}`
	const Router = createdRouter(routerPath)
	router = Router.router
	store.dispatch('qiankun/SAVE', props)
	vue = new Vue({
		router,
		store,
		render: (h) => h(App),
	})
	const container =
		props?.container?.querySelector?.(`#${NAME}`) || `#${NAME}`
	vue.$mount(container)
}

export async function bootstrap() {}
export async function mount(props: any) {
	render(props)
}
export async function unmount() {
	vue.$destroy()
	vue.$el.innerHTML = ''
	vue = null as any
	router = null as any
}
if (!window.__POWERED_BY_QIANKUN__) {
	render({} as any)
}
