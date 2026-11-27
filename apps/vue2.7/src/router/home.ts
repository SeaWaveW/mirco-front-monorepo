import type { RouteConfig } from 'vue-router'
const Home = () =>
	import(/* webpackChunkName: "home" */ '@/views/home/index.vue')

const routes: RouteConfig = {
	path: '/home',
	name: 'home',
	component: Home,
	meta: {
		keepAlive: true,
	},
}

export default routes
