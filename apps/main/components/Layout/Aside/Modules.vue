<template>
	<ul class="h-full">
		<li
			v-for="(item, index) in modules"
			:key="index"
			class="flex cursor-pointer items-center justify-center"
			:class="{ 'bg-main': layoutStore.module === item.name }"
			@click="handlerClick(item)"
		>
			<div
				class="flex flex-col items-center justify-center py-2 pr-2 text-white"
			>
				<i class="mb-1 text-base" :class="item.icon" />
				<span class="text-xs">{{ item.alias }}</span>
			</div>
		</li>
	</ul>
</template>

<script lang="ts" setup>
import { t } from '../../../i18n'
import { refreshPath } from '@/config/router'

import { useAppStore } from '@/store/app'
import { useLayoutStore } from '@/store/layout'

const appStore = useAppStore()
const layoutStore = useLayoutStore()

const $router = useRouter()
const $route = useRoute()

interface Modules {
	alias: string
	path?: string
	icon: string
	name?: string
}

const modules = computed(() => {
	const homePath = appStore.redirect.backPath
	const moduleList = [
		{
			alias: t('home'),
			path: homePath,
			icon: 'mfe mfe-home',
			name: homePath,
		},
	]
	return [...moduleList, ...appStore.backList] as Modules[]
})

const $emit = defineEmits(['nameChange'])
const handlerClick = (item: Modules) => {
	const isExpand = Boolean(!item.path)
	if (isExpand) {
		// 先变更菜单-作用于动画
		const isMicro = appStore.isMicro(item.name as string)
		$emit('nameChange', isMicro ? item.name : 'main')
		layoutStore.setExpand(isExpand)
	} else {
		// 否则先关闭
		layoutStore.setExpand(isExpand)
		$emit('nameChange', item.name)
		$router.push(item.path as string)
	}
	layoutStore.setModule(item.name)
}
watchEffect(() => {
	let routeName = $route.name as string
	let isExpand = false
	// 若是首页
	if ([appStore.redirect.backPath, refreshPath].includes($route.path)) {
		routeName = $route.path
	}
	// 否则为其他模块
	else {
		const isMicro = appStore.isMicro($route.name as string)
		if (!isMicro) {
			routeName = 'main'
		}
		isExpand = true
	}
	$emit('nameChange', routeName)
	layoutStore.setExpand(isExpand)
	layoutStore.setModule(routeName)
})
</script>
