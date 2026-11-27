import type { RouteConfig } from 'vue-router'
const Menus = () =>
	import(/* webpackChunkName: "setting" */ '@/views/setting/menus.vue')

const routes: RouteConfig = {
	path: '/setting',
	redirect: '/setting/menu',
	children: [
		{
			path: '/menu',
			name: 'setting-menu',
			component: Menus,
			meta: {
				keepAlive: true,
			},
		},
	],
}

export default routes
