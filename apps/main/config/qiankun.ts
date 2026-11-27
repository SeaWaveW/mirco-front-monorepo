import Qiankun, { QiankunOptions } from '@saco/qiankun'

export type AppConfig = Pick<QiankunOptions, 'name' | 'entry'> & {
	/**
	 * 别名：中文名
	 */
	alias: string
	/**
	 * 是否为后台应用：默认为false
	 */
	isLayout?: Boolean
	/**
	 * 图标
	 */
	icon?: string
}

const qiankun = new Qiankun({
	addGlobalUncaughtErrorHandler: () => {},
})
export default qiankun
