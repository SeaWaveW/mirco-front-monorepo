import { createAxios, isCancel } from '@saco/axios'
import { t } from '../i18n'

interface RequestConfig {
	/** 拿到取消函数，调用方可以自己中断这一次请求 */
	cancel?: (cancel: () => void) => void
}

const pending = new Map<string, AbortController>()

const request = createAxios<RequestConfig>({
	baseURL: process.env.VUE_APP_PREFIX,
	timeout: 1000 * 120,
	requestHandler(config) {
		const url = config.url || ''
		const prev = pending.get(url)
		// 同一个地址只留最后一次，避免慢请求后返回盖住新结果。
		if (prev) {
			prev.abort()
			pending.delete(url)
		}
		const controller = new AbortController()
		pending.set(url, controller)
		config.signal = controller.signal
		if (typeof config.cancel === 'function') {
			config.cancel(() => controller.abort())
		}
		return config
	},
	successHandler(response, resolve, reject) {
		const url = response.config.url || ''
		pending.delete(url)
		const data = response.data
		if (data?.code === 200) {
			resolve(data)
		} else {
			reject(data)
		}
	},
	errorHandler(error) {
		const url = error.config?.url
		if (url) {
			pending.delete(url)
		}
		if (isCancel(error)) {
			return error
		}
		if (!error.response) {
			error.message = t('network_anomaly_message')
		}
		return error
	},
})

export default request
