<template>
	<div class="h-full w-menu select-none">
		<Recursion
			v-for="(item, index) in menuStore.menus"
			:key="index"
			v-bind="vBind(item)"
		/>
	</div>
</template>
<script lang="ts" setup name="MainMenu">
import Recursion from './Recursion.vue'
import type { MenuProvide } from './types'

import { useMenuStore, MenuItem } from '@/store/menu'
import { useAppStore } from '@/store/app'
import { useTabStore } from '@/store/tab'

const menuStore = useMenuStore()
const appStore = useAppStore()
const tabStore = useTabStore()

const $router = useRouter()
const $route = useRoute()

const vBind = computed(() => {
	return (item: MenuItem) => {
		const prefixPath = item.name ? `/${item.name}` : ''
		return {
			data: item,
			expands: menuStore.expands,
			actives: menuStore.actives,
			level: 1,
		}
	}
})

provide('menu', {
	subClick: (path: string, item: MenuItem) => {
		if (menuStore.expands.indexOf(path) === 0) {
			const paths = menuStore.expands
				.split(item.path)
				.filter(Boolean)
				.join('')
			menuStore.setExpands(paths)
		} else {
			menuStore.setExpands(path)
		}
	},
	itemClick: (path: string, item: MenuItem) => {
		if (path !== menuStore.actives) {
			menuStore.setExpands(path)
			menuStore.setActives(path)
			tabStore.add(
				item.name as string,
				item.path.split(item.name as string)[1],
				item.alias,
			) // 解决子应用加载失败时问题
			$router.push(path)
		}
	},
} as MenuProvide)

watchEffect(() => {
	const isBackPath = $route.path === appStore.redirect.backPath
	const paths = isBackPath ? '' : $route.path
	menuStore.setExpands(paths)
	menuStore.setActives(paths)
})
</script>
