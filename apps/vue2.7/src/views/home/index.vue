<template>
	<div class="p-4">
		<Todo />
		<OrderChart />

		<ElUpload :action="``" :http-request="httpRequest">
			<el-button size="small" type="primary">点击上传</el-button>
		</ElUpload>
	</div>
</template>

<script lang="ts" setup>
import Todo from './components/Todo.vue'
import OrderChart from './components/OrderChart.vue'

import { useQiankunStore } from '@/store/qiankun'
const qiankunStore = useQiankunStore()
const httpRequest = ({ file }: { file: File }) => {
	qiankunStore.message.sendMsg('main', 'upload-file', file)
}
</script>
