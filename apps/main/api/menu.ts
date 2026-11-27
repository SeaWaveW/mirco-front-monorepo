import { t } from '../i18n'
import type { MenuItem } from '@/store/menu'

/**
 * 获取路由权限
 */
export const getLayoutMenus = () => {
	return new Promise<{
		code: number
		data: MenuItem[]
	}>((resolve) => {
		resolve({
			code: 200,
			data: [
				{
					uuid: 201,
					name: 'vue2',
					alias: t('menu_setting'),
					icon: 'mfe mfe-order',
					path: '/setting',
				},
				{
					uuid: 202,
					name: 'vue2',
					alias: t('menu_user'),
					icon: 'mfe mfe-order',
					path: '/user',
				},
				{
					uuid: 271,
					name: 'vue27',
					alias: t('menu_user_manage'),
					icon: 'mfe mfe-order',
					path: '/user',
				},
				{
					uuid: 2711,
					name: 'vue27',
					alias: t('menu_user_query'),
					parent: 271,
					path: '/list',
				},
				{
					uuid: 272,
					name: 'vue27',
					alias: t('menu_project'),
					path: '/setting',
				},
				{
					uuid: 2721,
					name: 'vue27',
					alias: t('menu_menu'),
					parent: 272,
					path: '/menu',
				},
				{
					uuid: 31,
					name: 'vue3',
					alias: t('menu_order'),
					icon: 'mfe mfe-statistics',
					path: '/order',
				},
				{
					uuid: 311,
					name: 'vue3',
					alias: t('menu_order_search'),
					parent: 31,
					path: '/search',
					icon: 'mfe mfe-tableware',
				},
				{
					uuid: 312,
					name: 'vue3',
					alias: t('menu_time_search'),
					parent: 31,
					path: '/time-search',
					icon: 'mfe mfe-time',
				},
			],
		})
	})
}
