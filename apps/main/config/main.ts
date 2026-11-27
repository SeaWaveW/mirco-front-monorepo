import 'whatwg-fetch'
import 'custom-event-polyfill'

import './tailwind.css'
import '../theme'
import '../i18n'

import Vue from 'vue'
Vue.config.productionTip = process.env.NODE_ENV !== 'production'

import App from './App.vue'

import { pinia, PiniaVuePlugin } from './store'
Vue.use(PiniaVuePlugin)

import router, { getMicroApps } from './router'
const render = async () => {
	await getMicroApps()
	new Vue({
		pinia,
		router,
		render: (h) => h(App),
	}).$mount(`#${PROJECT_NAME}`)
}
render()
