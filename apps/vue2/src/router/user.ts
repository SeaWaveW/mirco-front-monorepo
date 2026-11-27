import type { RouteConfig } from 'vue-router'

const routes: RouteConfig = {
	path: '/user',
	name: 'user',
	component: () =>
		import(/* webpackChunkName: "user" */ '@/views/user/index.vue'),
}

export default routes
