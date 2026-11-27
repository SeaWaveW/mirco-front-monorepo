// 作为子应用时渲染
let origin: string
let container: Element
let iframe: HTMLIFrameElement
// 发送消息
const postQiankun = () => {
	iframe.contentWindow!.postMessage!(
		{
			type: 'qiankun',
			data: {
				state: {
					store: $store.state.store,
					actions: Object.keys($store.state.actions),
					message: Object.keys($store.state.message),
				},
			},
		},
		'*',
	)
}
// 接收消息
window.addEventListener('message', (e) => {
	const { data: mesData } = e
	if (mesData.type?.includes?.('qiankun')) {
		const alias = mesData.type.split(
			'qiankun-',
		)[1] as keyof typeof $store.state
		if (['actions', 'message'].includes(alias)) {
			;($store.state[alias] as any)[mesData.data.name](
				...mesData.data.params,
			)
		}
	}
})
// 更换区域内容
const replaceMicroHTML = (name: string) => {
	const realPath = $route.fullPath.split(PROJECT_NAME)[1]
	const iframePath = origin + realPath + $route.search
	iframe = container.querySelector(`#${PROJECT_NAME}`) as HTMLIFrameElement
	if (!iframe) {
		iframe = document.createElement('iframe')
		iframe.id = PROJECT_NAME
		iframe.width = '100%'
		iframe.height = '100%'
		container.appendChild(iframe)
	}
	iframe.onload = () => {
		postQiankun()
	}
	iframe.src = iframePath
}
// 子应用加载逻辑
const microRender = (props: QiankunProps) => {
	// 保存数据/函数/通信
	$store.actions.SAVE(props)
	// 保存参数
	origin = props.origin
	container = props.container
	// 加载对应html页面
	replaceMicroHTML($route.name)
}
// 监听页面更新
const listenUrlChange = () => {
	// 存储当前URL，用于比较变化
	let prevURL = window.location.href
	// 存储当前路由名
	let prevName = $route.name

	const detection = () => {
		const currentURL = window.location.href
		window.updateRoute()
		const currentName = $route.name
		if (prevURL !== currentURL && prevName !== currentName) {
			// 加载对应html页面
			replaceMicroHTML(currentName)
		}
		prevURL = currentURL
		prevName = currentName
	}

	// 监听hashchange事件（兼容IE8+）
	if ('onhashchange' in window) {
		window.addEventListener('hashchange', detection)
	}

	// 监听popstate事件（兼容IE10+）
	window.addEventListener('popstate', detection)

	// 重写pushState和replaceState以触发回调
	const historyMethods = ['pushState', 'replaceState']
	historyMethods.forEach((method) => {
		const original = (history as any)[method]
		;(history as any)[method] = function () {
			original.apply(history, arguments)
			detection() // 手动触发回调
		}
	})
}

export async function bootstrap() {}
export async function mount(props: QiankunProps) {
	microRender(props)
}
export async function unmount() {}
listenUrlChange()
