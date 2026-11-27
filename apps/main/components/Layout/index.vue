<template>
	<div class="flex h-full w-full flex-col">
		<Header />
		<div class="flex flex-1 overflow-hidden">
			<Aside />
			<Section />
		</div>
	</div>
</template>
<script lang="ts" setup>
import Header from './Header/index.vue'
import Aside from './Aside/index.vue'
import Section from './Section/index.vue'

// import { useAppStore } from '@/store/app'
import { useTabStore } from '@/store/tab'

// const appStore = useAppStore()
const tabStore = useTabStore()

const $route = useRoute()

watch(
	() => $route.path,
	(newPath) => {
		// const isMicro = appStore.isMicro($route.name as string)
		// const fullPath = isMicro ? newPath : `/${$route.name}${newPath}`
		tabStore.setActive(newPath)
	},
	{
		immediate: true,
	},
)
</script>
