// 创建store
import { defineStore, StateTree, _GettersTree, Store } from 'pinia' // 为geter添加this
interface Getter<S extends StateTree = any> extends _GettersTree<S> {
	[propname: string]: (this: Store<string, S>, ...agr: any) => any
}
// 为actions添加this
interface Actions<S extends StateTree = any, G = any, A = any> extends AnyObj {
	[propname: string]: (this: Store<string, S, G, A>, ...agr: any) => any
}
export const createStore = <
	S extends StateTree,
	G extends Getter<S>,
	A extends Actions<S>,
>(
	id: string,
	options: {
		state?: () => S
		actions?: A
		getters?: G
	},
	keeps?: string[],
) => {
	return defineStore<string, S, G, A>({
		// 多余参数覆盖
		...options,
		// 唯一id
		id,
		// 缓存
		persist: {
			// 生效
			enabled: true,
			// 配置
			strategies: [
				{
					key: `${PROJECT_NAME}_${id}_store`,
					storage: localStorage,
					paths: keeps || [],
				},
			],
		},
	})
}
