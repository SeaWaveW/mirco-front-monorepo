import { t } from '../i18n'
import type { AppConfig } from '@/config/qiankun'
import type { Redirect } from '@/store/app'

export interface AppResData {
	redirect?: Redirect
	apps: AppConfig[]
}

/**
 * 获取基础应用
 */
export const getBaseMicroApps = () => {
	return new Promise<{
		code: number
		data: AppResData
	}>((resolve) => {
		resolve({
			code: 200,
			data: {
				redirect: {
					frontPath: '/native/login',
					backPath: '/vue2/home',
				},
				apps: [
					{
						alias: t('app_intro'),
						name: 'native',
						entry: '//localhost:9010',
						isLayout: false,
						icon: 'mfe mfe-vue',
					},
					{
						alias: t('app_base'),
						name: 'vue2',
						entry: '//localhost:9020',
						isLayout: true,
						icon: 'mfe mfe-vue',
					},
					{
						alias: t('app_config'),
						name: 'vue27',
						entry: '//localhost:9027',
						isLayout: true,
						icon: 'mfe mfe-vue',
					},
					{
						alias: t('app_merchant'),
						name: 'vue3',
						entry: '//localhost:9030',
						isLayout: true,
						icon: 'mfe mfe-vite',
					},
				],
			},
		})
	})
}
