<template>
	<div
		class="relative h-full transition-all duration-300"
		:class="layoutStore.expand ? 'w-aside' : 'w-modules'"
	>
		<div class="h-full w-modules bg-black">
			<Modules @nameChange="menuStore.setMenus" />
		</div>
		<div
			class="absolute top-0 left-modules h-full overflow-hidden bg-panel transition-all duration-300"
			:class="layoutStore.expand ? 'w-menu' : 'w-0'"
		>
			<Menu />
		</div>
	</div>
</template>

<script lang="ts" setup>
import Modules from './Modules.vue'
import Menu from './Menu/index.vue'

import { useLayoutStore } from '@/store/layout'
import { useMenuStore } from '@/store/menu'

const layoutStore = useLayoutStore()
const menuStore = useMenuStore()
</script>
