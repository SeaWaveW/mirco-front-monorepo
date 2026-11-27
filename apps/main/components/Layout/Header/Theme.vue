<template>
	<div
		slot="reference"
		class="relative inline-block h-theme w-theme cursor-pointer select-none rounded-full transition-colors duration-300"
		:class="themeStore.type === 'dark' ? 'bg-black-50' : 'bg-info-soft'"
		@click="handleClick"
	>
		<i
			class="mfe mfe-sunny absolute left-1 top-1 z-10 text-base"
			:class="themeStore.type === 'dark' ? 'text-white' : 'text-main'"
		/>
		<i
			class="mfe mfe-moon absolute right-1 top-1 z-10 text-base"
			:class="themeStore.type === 'dark' ? 'text-main' : 'text-black'"
		/>
		<label
			class="absolute top-0 z-0 h-knob w-knob rounded-full bg-white transition-all duration-300"
			:class="themeStore.type === 'dark' ? 'left-knob-on' : 'left-knob'"
		/>
	</div>
</template>

<script lang="ts" setup name="Theme">
import { useThemeStore } from '@/store/theme'
const themeStore = useThemeStore()
const handleClick = () =>
	themeStore.setType(themeStore.type === 'light' ? 'dark' : 'light')
</script>
