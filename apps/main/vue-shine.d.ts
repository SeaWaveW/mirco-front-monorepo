declare module '*.vue' {
	import Vue from 'vue'
	export default Vue
}

declare module '*.svg' {
	const src: string
	export default src
}

declare module '*.png' {
	const src: string
	export default src
}

/** webpack DefinePlugin 注入的项目名 */
declare const PROJECT_NAME: string
