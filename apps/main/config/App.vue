<template>
	<div class="h-full w-full bg-app">
		<router-view />
		<App type="front" />
	</div>
</template>
<script setup lang="ts">
import App from '../components/App/index.vue'
import { useThemeStore } from '@/store/theme'
const themeStore = useThemeStore()
themeStore.init()
import { useListenMsg } from './base'
useListenMsg()
</script>
