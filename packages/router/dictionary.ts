import type { RouteConfig } from 'vue-router'

const routes: Array<RouteConfig> = [
	{
		path: '/dictionary',
		name: 'dictionary',
		component: () => import(/* webpackChunkName: "dictionary" */ 'packages/views/dictionary/index.vue'),
		meta: {
			layout: true,
			title: '字典设置',
		},
	},
]

export default routes