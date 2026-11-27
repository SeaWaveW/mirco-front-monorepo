<template>
	<Sub v-if="isSub" v-bind="$props" />
	<Item v-else v-bind="$props" />
</template>

<script lang="ts" setup>
import Sub from './Sub.vue'
import Item from './Item.vue'

const $props = defineProps({
	// 数据源
	data: {
		type: Object,
		default() {
			return {}
		},
	},
	// 展开路径列表
	expands: String,
	// 激活路径
	actives: String,
	// 层级
	level: Number,
})
const isSub = computed(() => {
	return $props.data.children && $props.data.children.length
})
</script>
