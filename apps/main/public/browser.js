;(function () {
	// 根据css flex 兼容性进行浏览器拦截
	var LowerUserAgent = navigator.userAgent.toLowerCase()
	var userAgent = navigator.userAgent
	var webName = ''
	var webVersion = ''

	// 判断是否为IE浏览器
	if (
		LowerUserAgent.indexOf('msie') > -1 ||
		LowerUserAgent.indexOf('trident') > -1
	) {
		// IE浏览器
		webName = 'IE'
		webVersion =
			LowerUserAgent.match(/msie ([\d.]+)/) ||
			LowerUserAgent.match(/rv:([\d.]+)/)
	}
	// 判断是否为Edge浏览器
	else if (LowerUserAgent.indexOf('edge') > -1) {
		// Edge浏览器
		webName = 'Edge'
		webVersion = LowerUserAgent.match(/edge\/([\d.]+)/)
	}
	// 判断是否为Firefox浏览器
	else if (LowerUserAgent.indexOf('firefox') > -1) {
		// Firefox浏览器
		webName = 'Firefox'
		webVersion = LowerUserAgent.match(/firefox\/([\d.]+)/)
	}
	// 判断是否为Chrome浏览器
	else if (LowerUserAgent.indexOf('chrome') > -1) {
		// Chrome浏览器
		webName = 'Chrome'
		webVersion = LowerUserAgent.match(/chrome\/([\d.]+)/)
	}
	// 判断是否为Safari浏览器
	else if (LowerUserAgent.indexOf('safari') > -1) {
		// Safari浏览器
		webName = 'Safari'
		webVersion = LowerUserAgent.match(/version\/([\d.]+)/)
	}
	// 判断是否为Opera
	else if (/OPR\/|Opera/.test(userAgent)) {
		webName = 'Opera'
		webVersion = userAgent.match(/(?:OPR\/|Opera\s)(\d+)/)[1]
	}
	// 判断iOS Safari
	else if (/Version\/[\d\.]+.*Safari/.test(userAgent)) {
		webName = 'iOS Safari'
		webVersion = userAgent.match(/Version\/([\d\.]+)/)[1]
	}
	// 判断 Opera Mini
	else if (userAgent.indexOf('Opera Mini') !== -1) {
		webName = 'Opera Mini'
	}
	// 判断Android Browser
	else if (/Android.*Mobile\sSafari/.test(userAgent)) {
		webName = 'Android Browser'
		webVersion = userAgent.match(/Android.*Mobile\sSafari\/([\d\.]+)/)[1]
	}
	// 判断Opera Mobile
	else if (/Opera Mobi/.test(userAgent)) {
		webName = 'Opera Mobile'
		webVersion =
			/Version\/([0-9]+)\.([0-9]+)\.([0-9]+)/.test(userAgent) &&
			/Version\/([0-9]+)\.([0-9]+)\.([0-9]+)/.exec(userAgent)
	}
	// 判断Chrome for Android
	else if (/Chrome\/[\d\.]+.*Mobile\sSafari/.test(userAgent)) {
		webName = 'Chrome for Android'
		webVersion = userAgent.match(/Chrome\/([\d\.]+).*Mobile\sSafari/)[1]
	}
	// 判断Firefox for Android
	else if (/Firefox\/([0-9]+)\.([0-9]+)\.([0-9]+)/.test(userAgent)) {
		webName = 'Firefox for Android'
		webVersion =
			/Firefox\/([0-9]+)\.([0-9]+)\.([0-9]+)/.test(userAgent) &&
			/Firefox\/([0-9]+)\.([0-9]+)\.([0-9]+)/.exec(userAgent)
	}
	// 判断UC Browser for Android
	else if (/UCBrowser/i.test(userAgent)) {
		webName = 'UC Browser for Android'
		webVersion =
			/UCBrowser/i.test(userAgent) &&
			/UCBrowser\/([0-9]+)\.([0-9]+)\.([0-9]+)/.exec(userAgent)
	}
	// 判断Samsung Internet
	else if (/Samsung\s+Browser/.test(userAgent)) {
		webName = 'Samsung Internet'
		webVersion =
			/Samsung\s+Browser/.test(userAgent) &&
			/Samsung\s+Browser\/([0-9]+)\.([0-9]+)\.([0-9]+)/.exec(userAgent)
	}
	// 判断QQ Browser
	else if (/QQBrowser/.test(userAgent)) {
		webName = 'QQ Browser'
		webVersion =
			/QQBrowser/.test(userAgent) &&
			/QQBrowser\/([0-9]+)\.([0-9]+)\.([0-9]+)/.exec(userAgent)
	}
	// 判断Baidu Browser
	else if (/BaiduBrowser/.test(userAgent)) {
		webName = 'Baidu Browser'
		webVersion =
			/BaiduBrowser/.test(userAgent) &&
			/BaiduBrowser\/([0-9]+)\.([0-9]+)\.([0-9]+)/.exec(userAgent)
	}
	// 判断KaiOS Browser
	else if (/KaiOS/.test(userAgent)) {
		webName = 'KaiOS Browser'
		webVersion =
			/KaiOS/.test(userAgent) &&
			/KaiOS\/([0-9]+)\.([0-9]+)\.([0-9]+)/.exec(userAgent)
	}
	// 判断Chrome Android
	else if (userAgent.match(/Android.*Chrome/)) {
		webName = 'Chrome Android'
		webVersion = userAgent.match(/Chrome\/(\d+)/)
	}
	// 判断Opera Android
	else if (userAgent.match(/Android.*Opera/)) {
		webName = 'Chrome Android'
		webVersion = userAgent.match(/Opera\/(\d+)/)
	}
	// 判断Safari on iOS
	else if (userAgent.match(/Mobile\/Safari/)) {
		webName = 'Safari on iOS'
		webVersion = userAgent.match(/Safari\/(\d+)/)
	}
	// 判断WebView Android
	else if (userAgent.match(/WebView/)) {
		webName = 'WebView Android'
		webVersion = userAgent.match(/WebView\/(\d+)/)
	}

	webName = webName || 'other'
	webVersion = webVersion ? webVersion[1] : ''
	var numWebVersion = parseFloat(webVersion, 10)
	window.$browser = {
		name: webName,
		version: webVersion,
		numWebVersion: numWebVersion,
	}

	// 判断浏览器版本是否支持flex
	var isFlexWeb =
		(webName === 'IE' && numWebVersion >= 10) ||
		(webName === 'Edge' && numWebVersion >= 13) ||
		(webName === 'Firefox' && numWebVersion >= 6) ||
		(webName === 'Chrome' && numWebVersion >= 31) ||
		(webName === 'Safari' && numWebVersion >= 10) ||
		(webName === 'Opera' && numWebVersion >= 39) ||
		(webName === 'iOS Safari' && numWebVersion >= 9.3) ||
		webName === 'Opera Mini' ||
		(webName === 'Android Browser' && numWebVersion >= 4.3) ||
		(webName === 'Chrome for Android' && numWebVersion >= 51)

	if (!isFlexWeb) {
		console.log('版本过低啦！')
		document.execCommand('Stop')
	}

	// 判断浏览器是否支持backdrop-filter
	window.isBackdropFilter =
		// (webName === 'IE' && numWebVersion >= 10) || // IE不支持
		(webName === 'Edge' && numWebVersion >= 17) ||
		// (webName === 'Firefox' && numWebVersion >= 6) || // 火狐不支持
		(webName === 'Chrome' && numWebVersion >= 76) ||
		(webName === 'Safari' && numWebVersion >= 9) ||
		(webName === 'Opera' && numWebVersion >= 64) ||
		(webName === 'iOS Safari' && numWebVersion >= 9) ||
		// webName === 'Opera Mini' // 移动端不支持
		(webName === 'Opera Mobile' && numWebVersion >= 64) ||
		(webName === 'Android Browser' && numWebVersion >= 98) ||
		(webName === 'Chrome for Android' && numWebVersion >= 98) ||
		// webName === 'Firefox for Android' // 移动端不支持
		// webName === 'UC Browser for Android' // 移动端不支持
		(webName === 'Samsung Internet' && numWebVersion >= 12)
	// webName === 'QQ Browser' // 移动端不支持
	// webName === 'Baidu Browser' // 移动端不支持
	// webName === 'KaiOS Browser' // 移动端不支持

	// 判断浏览器是否支持matchMedia
	window.isMatchMedia =
		(webName === 'Chrome' && numWebVersion >= 76) ||
		(webName === 'Edge' && numWebVersion >= 79) ||
		(webName === 'Firefox' && numWebVersion >= 67) ||
		(webName === 'Opera' && numWebVersion >= 62) ||
		(webName === 'Safari' && numWebVersion >= 12.1) ||
		(webName === 'Chrome Android' && numWebVersion >= 76) ||
		(webName === 'Firefox for Android' && numWebVersion >= 67) ||
		(webName === 'Opera Android' && numWebVersion >= 54) ||
		(webName === 'Safari on iOS' && numWebVersion >= 13) ||
		(webName === 'Samsung Internet' && numWebVersion >= 14.2) ||
		(webName === 'WebView Android' && numWebVersion >= 76)

	// 判断浏览器是否支持css-var
	window.isCssVar =
		(webName === 'Chrome' && numWebVersion >= 69) ||
		(webName === 'Edge' && numWebVersion >= 79) ||
		(webName === 'Safari' && numWebVersion >= 11) ||
		(webName === 'Firefox' && numWebVersion >= 65) ||
		(webName === 'Opera' && numWebVersion >= 56) ||
		(webName === 'Chrome for Android' && numWebVersion >= 123) ||
		(webName === 'Safari on iOS' && numWebVersion >= 11.2) ||
		(webName === 'Samsung Internet' && numWebVersion >= 10.1) ||
		(webName === 'Opera Mobile' && numWebVersion >= 80) ||
		(webName === 'UC Browser for Android' && numWebVersion >= 15.5) ||
		(webName === 'Android Browser' && numWebVersion >= 123) ||
		(webName === 'Firefox for Android' && numWebVersion >= 124) ||
		(webName === 'QQ Browser' && numWebVersion >= 14.9) ||
		(webName === 'Baidu Browser' && numWebVersion >= 13.52) ||
		(webName === 'KaiOS Browser' && numWebVersion >= 3.1)
})()
