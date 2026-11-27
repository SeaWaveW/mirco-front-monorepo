<template>
	<div class="h-full w-full" v-show="appShow">
		<div
			class="relative h-full w-full"
			v-for="item in apps"
			:key="item.name"
			v-show="appStore.isMicro(item.name, $route.name)"
		>
			<div
				class="app-content relative z-10 h-full w-full overflow-auto"
				:id="item.name"
			/>

			<div
				class="absolute bottom-0 left-0 right-0 top-0 z-20 flex items-center justify-center"
				v-show="item.loadingShow"
			>
				<div class="text-center">
					<span class="text-main">{{ item.alias }}</span>
					{{ t('feature_module') }}
					<template v-if="item.loadingType === 'mount'">
						{{
							item.loadingError ? t('load_failed') : t('loading')
						}}
					</template>
					<template v-if="item.loadingType === 'unmount'">
						{{
							item.loadingError
								? t('unload_failed')
								: t('unloading')
						}}
					</template>
					<p class="text-xs text-danger">
						{{ item.loadingError }}
					</p>
				</div>
			</div>
		</div>
	</div>
</template>

<script lang="ts" setup>
import { t } from '../../i18n'
import qiankun from '@/config/qiankun'
import { AppStore, AppActions } from './types'
import { getUserInfo } from '@/api/user'
import { getLayoutMenus } from '@/api/menu'

import { useAppStore } from '@/store/app'
import { useUserStore } from '@/store/user'
import { useTabStore } from '@/store/tab'
import { useMenuStore } from '@/store/menu'
import { useThemeStore } from '@/store/theme'
import { useLayoutStore } from '@/store/layout'

const appStore = useAppStore()
const userStore = useUserStore()
const tabStore = useTabStore()
const menuStore = useMenuStore()
const themeStore = useThemeStore()
const layoutStore = useLayoutStore()

const $route = useRoute()
const $router = useRouter()

const $props = defineProps({
	type: String,
})
const appShow = computed(() => {
	return (
		appStore.isMicro($route.name as string) &&
		($props.type === 'front' ? !$route.meta?.layout : $route.meta?.layout)
	)
})
const apps = computed(() => {
	return $props.type === 'front' ? appStore.frontList : appStore.backList
})

watch(
	() => $route.name,
	(newName, oldName) => {
		const isIntercept =
			($props.type === 'front' && $route.meta!.layout) ||
			($props.type !== 'front' && !$route.meta!.layout)
		if (isIntercept) return
		const name = newName as string
		if (!name) return
		// 若新旧页面不同名
		if (oldName !== name && oldName) {
			// 判断是否是子应用
			const isOldMicro = appStore.isMicro(oldName)
			if (isOldMicro) {
				if ($route.meta!.layout) {
					// 判断是否存在页签
					const isHaveTab = tabStore.routes.some(
						(item) => item.app === oldName,
					)
					// 若不存在
					if (!isHaveTab) {
						// 卸载应用
						qiankun.unmount(oldName)
					}
				} else {
					qiankun.unmount(oldName)
				}
			}
		}
		// 判断是否是子应用
		const isMicro = appStore.isMicro(name)
		if (isMicro) {
			const entry = appStore.getEntry(name)
			qiankun.mount({
				origin:
					process.env.NODE_ENV === 'development'
						? entry
						: `${location.origin}/${name}`,
				name,
				entry,
				store: () => {
					return {
						user: userStore.info,
						theme: {
							type: themeStore.type,
							value: themeStore.theme,
						},
					} as AppStore
				},
				actions: () => {
					return {
						async loginIn() {
							const userRes = await getUserInfo()
							userStore.saveInfos(userRes.data)
							const menuRes = await getLayoutMenus()
							menuStore.saveMenus(menuRes.data)
							$router.replace(appStore.redirect.backPath)
							setTimeout(() => {
								qiankun.unmount(name)
							}, 997)
						},
						loginOut() {
							tabStore.clear()
							menuStore.clear()
							layoutStore.clear()
							userStore.clear()
							$router.replace(appStore.redirect.frontPath)
						},
						push: (route: any) => {
							const prefix = route.app || name
							const path = `/${prefix}${route.path}`
							$router.push(path)
						},
					} as AppActions
				},
				loading: (type, flag, err) => {
					appStore.setLoading(name, Boolean(err) || flag, type, err)
					if (err) {
						tabStore.add(
							name,
							$route.path.split(name)[1],
							menuStore.title[$route.path],
							$route.query,
						)
					}
				},
			})
		}
	},
	{
		immediate: true,
	},
)
onBeforeUnmount(() => {
	qiankun.unmount()
})
</script>
