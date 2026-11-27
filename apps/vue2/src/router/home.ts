import type { RouteConfig } from 'vue-router'

const routes: RouteConfig = {
	path: '/home',
	name: 'home',
	component: () =>
		import(/* webpackChunkName: "home" */ '@/views/home/index.vue'),
	meta: {
		keepAlive: true,
	},
}

export default routes
