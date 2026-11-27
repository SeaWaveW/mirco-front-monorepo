<template>
	<div>
		<div
			class="cursor-pointer py-2 text-white-90 hover:bg-white-10"
			:class="[
				isActive ? 'bg-main-soft text-white' : '',
				level === 1 ? 'px-3' : 'pl-4 pr-3',
			]"
			@click="handlerClick"
		>
			<i
				class="inline-block w-8 text-center"
				:class="[
					$props.data.icon,
					level === 1 ? 'text-lg' : 'text-base',
					$props.data.icon === 'mfe mfe-order' ? '-ml-2' : '',
				]"
			/>
			<span :class="level === 1 ? 'text-base' : 'text-sm'">
				{{ $props.data.alias }}
			</span>
		</div>
	</div>
</template>

<script lang="ts" setup>
import type { MenuProvide } from './types'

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
const isActive = computed(() => {
	return $props.actives?.includes($props.data.path)
})
const $inject = inject('menu', {} as MenuProvide)
const handlerClick = () => {
	$inject?.itemClick?.($props.data.path, $props.data as any)
}
</script>
