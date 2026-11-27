import type { RouteConfig } from 'vue-router'

const routes: Array<RouteConfig> = [
	{
		path: '/login',
		name: 'login',
		component: () => import(/* webpackChunkName: "login" */ 'packages/views/login/index.vue'),
		meta: {
			title: '登录',
		},
	},
]

export default routes