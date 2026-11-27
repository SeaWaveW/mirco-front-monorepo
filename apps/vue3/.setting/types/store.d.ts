// 任意键值的对象
export interface AnyObj {
	[propname: string]: any
}
// 创建时入参
export interface CreateOptions {
	id: string
	key: string
	paths?: Array<string>
	state?: () => AnyObj
	getters?: AnyObj
	actions?: AnyObj
}
// 创建中期实例
export interface CreateStore extends AnyObj {
	id: string
	persist: {
		enabled: true
		strategies: {
			storage: Storage
			key?: string
			paths?: Array<paths>
		}[]
	}
}
// 创建方法
export type CreateMethod = (options: CreateOptions) => any
