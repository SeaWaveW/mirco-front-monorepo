<template>
	<div class="select-none px-page pt-page">
		<div class="flex rounded px-1 py-1 theme-dark:glass">
			<div
				v-for="(item, index) in tabStore.routes"
				:key="index"
				class="group relative mx-1 cursor-pointer overflow-hidden rounded border border-solid border-info px-1 py-1 transition-all duration-300 hover:pr-4 hover:text-main"
				:class="isActive(item) ? 'border-main pl-4 text-main' : ''"
				@click="toTab(item)"
				@contextmenu.prevent="openContextmenu(item, $event)"
			>
				<div class="relative text-sm">
					<span
						v-if="isActive(item)"
						class="mr-1 inline-block h-2 w-2 rounded-full bg-success"
					/>
					{{ item.title }}
					<i
						class="absolute right-0 top-0 hidden text-xs text-danger group-hover:inline"
						:title="t('close')"
						@click="closeTab(item)"
					>
						×
					</i>
				</div>
			</div>
		</div>
		<ul
			class="fixed z-50 list-none overflow-hidden rounded bg-white text-sm font-normal text-info shadow"
			:class="tabTightClass"
			ref="tabRightRef"
			:style="tabRightStyle"
		>
			<li
				v-show="showRefresh"
				class="cursor-pointer px-4 py-1 hover:text-main"
				@click="refreshTab(currentTab)"
			>
				{{ t('refresh') }}
			</li>
			<li
				class="cursor-pointer px-4 py-1 hover:text-main"
				@click="closeTab(currentTab)"
			>
				{{ t('close') }}
			</li>
			<li
				class="cursor-pointer px-4 py-1 hover:text-main"
				@click="closeOtherTab(currentTab)"
			>
				{{ t('close_other') }}
			</li>
		</ul>
	</div>
</template>

<script lang="ts" setup>
import { t } from '../../../i18n'
import { useTabStore, TabItem } from '@/store/tab'
const tabStore = useTabStore()
const toTab = (item: TabItem) => tabStore.go(item)
const refreshTab = (item: TabItem) => tabStore.refresh(item)
const closeTab = (item: TabItem) => tabStore.delete(item)
const closeOtherTab = (item: TabItem) => tabStore.other(item)

const isActive = computed(() => {
	return (item: TabItem) => {
		return item.fullPath === tabStore.active
	}
})

const showRight = ref(false)
const tabTightClass = computed(() => (showRight.value ? '' : 'invisible'))
const tabRightRef = ref()
const currentTab = ref({} as TabItem)
interface SiteInfo {
	left: Number
	top: Number
}
const siteInfo = ref({
	left: 0,
	top: 0,
} as SiteInfo)
const tabRightStyle = computed(() => {
	return {
		left: `${siteInfo.value.left}px`,
		top: `${siteInfo.value.top}px`,
	}
})

// 右键菜单时
const openContextmenu = (item: TabItem, e: MouseEvent) => {
	siteInfo.value.top = e.pageY
	const rightMenuWidth = tabRightRef.value.offsetWidth + e.pageX // 菜单宽度
	const bodyWidht = document.body.offsetWidth // 视窗宽度
	let rightResidueWidth = bodyWidht - rightMenuWidth // 剩余宽度
	if (rightResidueWidth >= 0) {
		siteInfo.value.left = e.pageX
	} else {
		siteInfo.value.left = e.pageX - (rightMenuWidth - bodyWidht)
	}
	showRight.value = true
	currentTab.value = item
}
// 关闭菜单
const closeContextmenu = () => {
	showRight.value = false
}
watch(
	() => showRight.value,
	(newBoo: boolean) => {
		document.body.removeEventListener('click', closeContextmenu)
		if (newBoo) {
			document.body.addEventListener('click', closeContextmenu)
		}
	},
)

// 刷新显示
const showRefresh = computed(
	() => currentTab.value.fullPath === tabStore.active,
)
</script>
