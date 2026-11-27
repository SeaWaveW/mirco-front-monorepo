<template>
	<div class="relative h-full w-full" :id="id">
		<ElConfigProvider size="small">
			<RouterView v-slot="{ Component, route }">
				<KeepAlive>
					<Component :is="Component" :key="route.meta?.cache" />
				</KeepAlive>
			</RouterView>
		</ElConfigProvider>
	</div>
</template>
<script lang="ts" setup>
import { ElConfigProvider } from 'element-plus'
const id = process.env.NAME
</script>
