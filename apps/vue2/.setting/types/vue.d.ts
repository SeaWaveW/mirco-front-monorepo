// 处理: 让ts识别.vue 文件
declare module '*.vue' {
	import Vue from 'vue'
	export default Vue
}
