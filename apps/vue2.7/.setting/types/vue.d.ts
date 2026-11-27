// 处理: 让ts识别.vue 文件
declare module '*.vue' {
	import Vue from 'vue'
	export default Vue
}

declare module '*.mp4' {
	const src: string
	export default src
}
