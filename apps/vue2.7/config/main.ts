import './public-path'
import './tailwind.css'
import Vue from 'vue'
Vue.config.productionTip = process.env.NODE_ENV !== 'production'
import App from './App.vue'
import { createPinia, PiniaVuePlugin } from 'pinia'
const pinia = createPinia()
Vue.use(PiniaVuePlugin)
import piniaPluginPersist from 'pinia-plugin-persist'
pinia.use(piniaPluginPersist)
Vue.use(pinia as any)
import ElementUI from 'element-ui'
Vue.use(ElementUI)
import type VueRouter from 'vue-router'
import createdRouter from './router'
import { useQiankunStore } from '@store/qiankun'
let vue: Vue
let router: VueRouter
const render = (props: QiankunProps) => {
	const routerPath = props?.activeRule || `/${props?.name || ''}`
	const Router = createdRouter(routerPath)
	router = Router.router
	const qiankunStore = useQiankunStore()
	qiankunStore.SAVE(props || {})
	vue = new Vue({
		pinia,
		router,
		render: (h) => h(App),
	})
	const container =
		props?.container?.querySelector?.(`#${PROJECT_NAME}`) ||
		`#${PROJECT_NAME}`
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
