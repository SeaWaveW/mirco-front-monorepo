<template>
	<div class="p-4 text-sm">
		统计查询---
		<button @click="goDetail">时间查询</button>

		<input type="file" @change="fileChange" />
	</div>
</template>
<script lang="ts" setup name="order-search">
console.log('search')
const $router = useRouter()
const goDetail = () => {
	$router.push(`/order/time-search`)
}

import { useQiankunStore } from '@/store/qiankun'
const qiankunStore = useQiankunStore()

interface FileHash_Result {
	boo: boolean
	hash?: string
	msg?: string
}
const fileHashIdentify = (res: FileHash_Result) => {
	console.error('回调', res)
}
interface FileUpload_Result {}
const fileUpload = (res: FileUpload_Result) => {
	console.error('回调', res)
}
const fileChange = (e: Event) => {
	const file = (e.target as HTMLInputElement)!.files![0]
	// qiankunStore.message.send('main', 'fileHash', file, fileHashIdentify)
	qiankunStore.message.send('main', 'fileUpload', file, fileUpload)
}
</script>
