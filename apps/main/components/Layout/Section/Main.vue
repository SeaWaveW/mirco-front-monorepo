<template>
	<div
		class="main-component relative flex-1 overflow-hidden rounded bg-white p-page theme-dark:bg-transparent"
	>
		<KeepAlive>
			<RouterView :key="cacheKey" />
		</KeepAlive>

		<App />
	</div>
</template>

<script lang="ts" setup>
import App from '../../App/index.vue'
const $route = useRoute()
const cacheKey = computed(() => $route.meta!.cache)
</script>
