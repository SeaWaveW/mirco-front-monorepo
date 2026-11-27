import { openFileHashWorker } from 'packages/worker/file-worker'

export interface HashIdentify_Result {
	boo: boolean
	hash?: string
	msg?: string
}
type HashIdentify_Callbak = (params: HashIdentify_Result) => void
export type FileHash = (
	file: File | Blob,
	callback?: HashIdentify_Callbak,
) => void

/**
 * 鉴定文件。回调里的 hash 是整文件 SHA-256。
 * @param file 文件
 * @param callback 鉴定结束
 */
export const fileHash: FileHash = (file, callback) => {
	if (!(file instanceof File)) {
		callback?.({ boo: false, msg: '需要选择文件' })
		return
	}
	const worker = openFileHashWorker()
	worker.onerror = () => {
		worker.terminate()
		callback?.({ boo: false, msg: '文件哈希鉴定失败' })
	}
	worker.onmessage = (event) => {
		const message = event.data
		if (message.type === 'progress') return
		worker.terminate()
		if (message.type === 'done') {
			callback?.({ boo: true, hash: message.fileId })
			return
		}
		if (message.type === 'error') {
			callback?.({ boo: false, msg: message.message })
			return
		}
		callback?.({ boo: false, msg: '鉴定已取消' })
	}
	worker.postMessage({ type: 'hash', file })
}

type FileUpload_Callback_Params = {
	hash?: boolean
	progress?: number
	success?: boolean
	error?: boolean
	msg?: string
	fileId?: string
}

type FileUpload_Callback = (params: FileUpload_Callback_Params) => void
export type FileUpload = (file: File, callback?: FileUpload_Callback) => void

/**
 * 鉴定文件并带回进度。fileId 是整文件 SHA-256。
 * @param file 文件
 * @param callback 阶段回调
 */
export const fileUpload: FileUpload = (file, callback) => {
	callback?.({ hash: true })
	const worker = openFileHashWorker()
	worker.onerror = () => {
		worker.terminate()
		callback?.({ hash: false, error: true, msg: '文件哈希鉴定失败' })
	}
	worker.onmessage = (event) => {
		const message = event.data
		if (message.type === 'progress') {
			callback?.({ progress: message.loaded })
			return
		}
		worker.terminate()
		if (message.type === 'done') {
			callback?.({
				hash: false,
				success: true,
				progress: message.fileSize,
				fileId: message.fileId,
			})
			return
		}
		const msg = message.type === 'error' ? message.message : '鉴定已取消'
		callback?.({ hash: false, error: true, msg })
	}
	worker.postMessage({ type: 'hash', file })
}
