interface Route {
	name: string
	query: AnyObj
	path: string
	fullPath: string
	params: AnyObj
	search: string
}
declare const $route: Route

interface Store {
	state: {
		store: QiankunProps['store']
		actions: QiankunProps['actions']
		message: Pick<QiankunProps, 'sendMsg' | 'listenMsg'>
	}
	actions: {
		SAVE: (props: QiankunProps) => void
	}
}
declare const $store: Store

declare interface Window {
	$route: Route
	$store: Store
	updateRoute: Function
}
