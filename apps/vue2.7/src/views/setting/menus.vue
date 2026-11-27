<template>
	<div class="p-4">菜单</div>
</template>

<script lang="ts" setup>
console.log('menu')
const $router = useRouter()
onMounted(() => {
	setTimeout(() => {
		$router.push({
			path: '/user/list',
			append: true,
			query: {
				random: Math.random().toString(),
			},
		})
	}, 2000)
})
</script>
