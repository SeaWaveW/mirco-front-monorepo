import type { RouteConfig } from 'vue-router'
const Todo = () =>
	import(/* webpackChunkName: "todo" */ '@/views/todo/index.vue')

const routes: RouteConfig = {
	path: '/todo',
	redirect: '/todo/list',
	children: [
		{
			path: '/list',
			name: 'todo-list',
			component: Todo,
			meta: {
				keepAlive: true,
			},
		},
	],
}

export default routes
