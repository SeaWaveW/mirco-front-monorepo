<template>
	<div class="flex h-header w-full glass">
		<div class="h-full w-modules"></div>
		<div
			class="h-full overflow-hidden whitespace-nowrap transition-all duration-300"
			:class="layoutStore.expand ? 'w-menu' : 'w-0'"
		>
			{{ projectName }}
		</div>
		<div class="flex-1 text-right">
			<Theme />
		</div>
	</div>
</template>

<script lang="ts" setup>
const projectName = PROJECT_NAME

import Theme from './Theme.vue'

import { useLayoutStore } from '@/store/layout'
const layoutStore = useLayoutStore()
</script>
