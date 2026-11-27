import { RouteRecordRaw } from 'vue-router'

const baseRouter: RouteRecordRaw = {
	path: '/order',
	children: [
		{
			path: '/search',
			name: 'order-search',
			component: () => import('@/views/order/search.vue'),
			meta: {
				keepAlive: true,
			},
		},
		{
			path: '/time-search',
			name: 'order-time-search',
			component: () => import('@/views/order/time-search.vue'),
		},
	],
}

export default baseRouter
