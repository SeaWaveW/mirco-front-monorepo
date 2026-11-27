const routes = require('./setting.json')

window.updateRoute = () => {
	const pathname = location.pathname.split('/')
	const queryStr = location.search.substr(1)
	const routeName = window.__POWERED_BY_QIANKUN__
		? pathname[2]
		: pathname[1] === 'html'
			? pathname[2].replace('.html', '')
			: pathname[1]
	const routeInfo = routes[routeName] || {}
	const routeParams = routeInfo.params || []
	let paramsIndex = 0

	window.$route = {
		...routeInfo,
		path: location.pathname,
		fullPath: location.pathname,
		query: queryStr.split('&').reduce((obj, str) => {
			if (str) {
				const params = str.split('=')
				obj[params[0]] = unescape(params[1])
			}
			return obj
		}, {} as AnyObj),
		params: pathname.reduce((obj, str) => {
			if (/\d/g.test(str) && routeParams.length) {
				const key = routeParams[paramsIndex]
				if (key) {
					obj[key] = str
					paramsIndex += 1
				}
			}
			return obj
		}, {} as AnyObj),
		search: location.search,
	}
}

window.updateRoute()
