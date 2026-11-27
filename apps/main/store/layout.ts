import { createStore } from '@/config/store'
export const useLayoutStore = createStore(
	'layout',
	{
		state() {
			return {
				expand: false, // 左侧是否展开
				module: '', // 展开对应的应用
			}
		},
		actions: {
			setExpand(flag: boolean) {
				this.expand = flag
			},
			setModule(name?: string) {
				this.module = name as string
			},
			clear() {
				this.expand = false
				this.module = ''
			},
		},
	},
	['expand', 'module'],
)
