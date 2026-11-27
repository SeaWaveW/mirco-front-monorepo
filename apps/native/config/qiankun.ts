let msgIndex = 0
let createdFunctionList: Function[] = []
let updatedFunctionList: Function[] = []
let unmountedFunctionList: Function[] = []
window.created = (...agrs: Function[]) => {
	createdFunctionList.push(...agrs)
}
window.updated = (...agrs: Function[]) => {
	updatedFunctionList.push(...agrs)
}
window.unmounted = (...agrs: Function[]) => {
	unmountedFunctionList.push(...agrs)
}
const listenMsg = (e: MessageEvent<any>) => {
	const { data: mesData } = e
	if (mesData.type === 'qiankun') {
		$store.state.store = mesData.data.state.store
		const forNames = ['actions', 'message'] as (keyof typeof $store.state)[]
		forNames.forEach((alias) => {
			$store.state[alias] = mesData.data.state[alias].reduce(
				(data: AnyObj, key: string) => {
					data[key] = (...agrs: any[]) => {
						window.parent.postMessage(
							{
								type: `qiankun-${alias}`,
								data: {
									name: key,
									params: agrs,
								},
							},
							'*',
						)
					}
					return data
				},
				{},
			)
		})
		if (!msgIndex) {
			createdFunctionList.forEach((fnc) => {
				fnc()
			})
		} else {
			updatedFunctionList.forEach((fnc) => {
				fnc()
			})
		}
		msgIndex++
	}
}

let isInIframe = false
try {
	isInIframe = window.self !== window.top || !!window.frameElement
} catch (e) {
	isInIframe = true
}

if (isInIframe) {
	window.addEventListener('message', listenMsg)
} else {
	createdFunctionList.forEach((fnc) => {
		fnc()
	})
}

window.onbeforeunload = () => {
	if (isInIframe) {
		window.removeEventListener('message', listenMsg)
	}
	msgIndex = null as any
	createdFunctionList.length = 0
	window.created = null as any
	updatedFunctionList.length = 0
	window.updated = null as any
	unmountedFunctionList.forEach((fn) => fn())
	unmountedFunctionList.length = 0
	window.unmounted = null as any
}
