<template>
	<div class="h-full w-full" :id="id">
		<KeepAlive>
			<RouterView :key="cacheKey" />
		</KeepAlive>
	</div>
</template>
<script setup lang="ts">
const id = PROJECT_NAME
const $route = useRoute()
const cacheKey = computed(() => $route.meta!.cache)
</script>
