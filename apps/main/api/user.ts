import type { UserInfo } from '@/store/user'

/**
 * 获取用户信息
 */
export const getUserInfo = () => {
	return new Promise<{
		code: number
		data: UserInfo
	}>((resolve) => {
		resolve({
			code: 200,
			data: {
				uuid: 'seawave',
				name: 'saco',
				gender: 'man',
				identityCard: '97',
				birthDate: '1230',
				mobileNumber: '18172266043',
				roles: ['system'],
			},
		})
	})
}
