<template>
	<el-card class="w-chart">
		<div slot="header" class="flex items-center justify-between">
			待办事项
			<el-button type="text" v-if="todoList.length" @click="goTodo">
				全部
				<i class="el-icon-arrow-right" />
			</el-button>
		</div>
		<el-empty
			v-show="!todoList.length"
			:description="todoLoading ? '获取中' : '暂无待办'"
		/>
		<div class="todo-item" v-for="(item, index) in todoList" :key="index">
			<div class="flex items-center">
				<el-tag size="mini" :type="item.type" class="type">
					{{ item.classify }}
				</el-tag>
				<el-link
					class="block flex-1 px-1 text-left"
					@click="goTodoDetail(item)"
				>
					{{ item.title }}
				</el-link>
				<span class="text-xs text-info">{{ timeText(item.time) }}</span>
			</div>
			<el-divider v-if="todoList[index + 1]" />
		</div>
	</el-card>
</template>

<script lang="ts" setup>
import type { TodoItem } from '../types'
import dayjs from 'dayjs'

const $router = useRouter()
const todoLoading = ref(false)
const todoList = ref<TodoItem[]>([
	{
		app: 'vue27',
		path: '/user/detail',
		title: '信息修改',
		type: 'warning',
		classify: '用户',
		time: 1735111219537,
	},
])
const timeText = computed(() => {
	return (value: TodoItem['time']) =>
		dayjs(value).format('YYYY-MM-DD HH:mm:ss')
})

const goTodo = () => {
	$router.push({
		path: '/todo/list',
	})
}
const goTodoDetail = (item: TodoItem) => {
	$router.push({
		name: item.app,
		path: item.path,
		query: item.query || {},
	})
}
</script>
