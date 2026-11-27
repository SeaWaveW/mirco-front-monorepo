<template>
	<div>
		<div
			class="relative cursor-pointer py-1 pl-1 pr-4 text-base text-white-90 hover:bg-white-10"
			:class="isCheck ? 'bg-main text-white' : ''"
			@click="handlerClick"
		>
			<i
				class="inline-block w-8 text-center text-lg"
				:class="$props.data.icon"
			/>
			<span class="text-base">{{ $props.data.alias }}</span>
			<span
				class="menu-arrow"
				:class="isCheck ? 'menu-arrow-open' : ''"
			/>
		</div>
		<div class="overflow-hidden" :class="isCheck ? 'h-auto' : 'h-0'">
			<Recursion
				v-for="(item, index) in $props.data.children"
				:key="index"
				v-bind="vBind(item)"
			/>
		</div>
	</div>
</template>

<script lang="ts" setup>
import Recursion from './Recursion.vue'
import type { MenuProvide } from './types'
import type { MenuItem } from '@/store/menu'

const $props = defineProps({
	// 数据源
	data: {
		type: Object,
		default() {
			return {}
		},
	},
	// 展开路径
	expands: String,
	// 激活路径
	actives: String,
	// 层级
	level: Number,
})
const isCheck = computed(() => {
	return $props.expands?.includes?.($props.data.path)
})
const vBind = computed(() => {
	return (item: MenuItem) => {
		return {
			data: item,
			expands: $props.expands,
			actives: $props.actives,
			level: Number($props.level) + 1,
		}
	}
})
const $inject = inject('menu', {} as MenuProvide)
const handlerClick = () => {
	$inject?.subClick?.($props.data.path, $props.data as MenuItem)
}
</script>
