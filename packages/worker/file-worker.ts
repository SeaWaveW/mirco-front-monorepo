import { createFileHashWorker } from '@saco/file-worker/dist/index.js'

declare function require(id: '@saco/file-worker/dist/worker.js'): {
	default: new () => Worker
}

/**
 * 打开一份鉴定 Worker。
 * Webpack 4 不认 `new URL(..., import.meta.url)`，脚本由 worker-loader 从 `@saco/file-worker` 打出来。
 */
export const openFileHashWorker = () => {
	const workerModule = require('@saco/file-worker/dist/worker.js')
	return createFileHashWorker(new workerModule.default())
}
