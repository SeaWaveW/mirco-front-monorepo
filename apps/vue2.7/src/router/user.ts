import type { RouteConfig } from 'vue-router'
const User = () =>
	import(/* webpackChunkName: "user" */ '@/views/user/index.vue')
const UserDetail = () =>
	import(/* webpackChunkName: "user" */ '@/views/user/detail.vue')

const routes: RouteConfig = {
	path: '/user',
	redirect: '/user/list',
	children: [
		{
			path: '/list',
			name: 'user-list',
			component: User,
			meta: {
				keepAlive: true,
			},
		},
		{
			path: '/detail',
			name: 'user-detail',
			component: UserDetail,
			meta: {
				title: '用户详情',
			},
		},
	],
}

export default routes
