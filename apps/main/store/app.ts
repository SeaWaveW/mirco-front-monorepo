import { createStore } from '@/config/store'
import { AppConfig } from '@/config/qiankun'
export interface Redirect {
	frontPath: string
	backPath: string
}
export interface AppItemInfo extends AppConfig {
	loadingShow: Boolean
	loadingType: String
	loadingError: String
}
export const useAppStore = createStore(
	'app',
	{
		state() {
			return {
				redirect: {
					frontPath: '',
					backPath: '',
				},
				apps: [] as AppItemInfo[],
			}
		},
		actions: {
			saveInfos(list: AppConfig[], redirect?: Redirect) {
				this.apps = list.reduce((arr, item) => {
					arr.push({
						...item,
						loadingShow: false,
						loadingType: '',
						loadingError: '',
					})
					return arr
				}, [] as AppItemInfo[])
				if (redirect) {
					this.redirect = Object.assign(this.redirect, redirect)
				}
			},
			isMicro(name: AppConfig['name'], routeName?: any): Boolean {
				return (
					this.nameList.includes(name) &&
					(routeName ? name === routeName : true)
				)
			},
			getEntry(name: AppConfig['name']) {
				return (
					this.apps.find((item: AppConfig) => item.name === name)
						?.entry || ''
				)
			},
			setLoading(
				name: AppItemInfo['name'],
				loadingShow: AppItemInfo['loadingShow'],
				loadingType: AppItemInfo['loadingType'],
				loadingError: AppItemInfo['loadingError'],
			) {
				const index = this.apps.findIndex(
					(item: AppConfig) => item.name === name,
				)
				if (index !== -1) {
					this.apps[index].loadingShow = loadingShow
					this.apps[index].loadingType = loadingType
					this.apps[index].loadingError = loadingError
				}
			},
		},
		getters: {
			nameList() {
				return this.apps.map((item: AppConfig) => item.name)
			},
			frontList() {
				return this.apps.filter((item: AppConfig) => !item.isLayout)
			},
			backList() {
				return this.apps.filter((item: AppConfig) => item.isLayout)
			},
		},
	},
	['redirect', 'apps'],
)
