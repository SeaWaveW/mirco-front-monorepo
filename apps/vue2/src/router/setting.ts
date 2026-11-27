import type { RouteConfig } from 'vue-router'

const routes: RouteConfig = {
	path: '/setting',
	name: 'setting',
	component: () =>
		import(/* webpackChunkName: "setting" */ '@/views/setting/index.vue'),
	meta: {
		keepAlive: true,
	},
}

export default routes
