export interface TodoItem {
	/** 应用 */
	app: string
	/** 路径 */
	path: string
	/** 参数 */
	query?: AnyObj
	/** 标题 */
	title: string
	/** 类型 */
	type: 'success' | 'warning' | 'danger' | 'info' | (string & {})
	/** 分类 */
	classify: string
	/** 时间 */
	time: number | string
}

export interface OrderItem {
	/** 日期 */
	date: string
	/** 订单总数(新增+退换) */
	total: number
	/** 新增订单数 */
	newly: number
	/** 退换订单数 */
	exReturn: number
}
