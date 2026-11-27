import VuexAlong from 'vuex-along'
import Vue from 'vue'
import Vuex from 'vuex'
Vue.use(Vuex)
// 获取文件
const injectionStore: __WebpackModuleApi.RequireContext = require.context(
	'../src/',
	true,
	/\/(.*)store\/(.*)\.ts$/,
)
// 获取内容
const store = injectionStore.keys().reduce((prev: AnyObj, paths): AnyObj => {
	const name = paths.substring(
		paths.lastIndexOf('/') + 1,
		paths.lastIndexOf('.ts'),
	)
	const value = injectionStore(paths).default
	value.namespaced = true
	prev[name] = value
	return prev
}, {})

// 初始化数据
const stateList = Object.keys(store).map((key: string) => {
	return {
		key,
		value: JSON.parse(JSON.stringify(store[key] ? store[key].state : {})),
	}
})
// 定义方法
const mutations = {
	// 重置state
	resetState(state: AnyObj) {
		stateList.forEach((item) => {
			state[item.key] = JSON.parse(JSON.stringify(item ? item.value : {}))
		})
	},
}

// 定义插件
const plugins = [
	VuexAlong({
		name: process.env.PROJECT_TITLE,
		// local: {
		// 	list: ['ma'],
		// 	isFilter: true,
		// },
		// session: {
		// 	list: ['ma.a1'],
		// },
	}),
]

// 默认
export default new Vuex.Store({
	modules: store,
	mutations,
	plugins,
})

export type StoreState = {
	[key: string]: any
}
