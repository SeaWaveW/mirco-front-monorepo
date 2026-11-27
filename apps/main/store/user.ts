import { createStore } from '@/config/store'
export interface UserInfo {
	uuid: string
	name: string
	gender: string
	identityCard: string
	birthDate: string
	mobileNumber: string
	roles: string[]
}

export const useUserStore = createStore(
	'user',
	{
		state() {
			return {
				info: {} as UserInfo,
			}
		},
		actions: {
			saveInfos(data: UserInfo) {
				this.info = data
			},
			clear() {
				this.info = {} as UserInfo
			},
		},
	},
	['info'],
)
