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
		BMap: BMap
	}
}
