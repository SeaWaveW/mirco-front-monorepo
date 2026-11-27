export {}
declare global {
	interface Window {
		$browser: {
			name:
				| 'IE'
				| 'Edge'
				| 'Firefox'
				| 'Chrome'
				| 'Safari'
				| 'Opera'
				| 'iOS Safari'
				| 'Opera Mini'
				| 'Android Browser'
				| 'Chrome for Android'
				| undefined
			version: string
			numVersion: number
		}
		__POWERED_BY_QIANKUN__: string
		__INJECTED_PUBLIC_PATH_BY_QIANKUN__: string
	}
}
