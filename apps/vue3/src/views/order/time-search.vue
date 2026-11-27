<template>
	<div class="p-4 text-sm">
		时间查询---
		<button @click="goDetail">统计查询</button>
	</div>
</template>
<script lang="ts" setup name="order-time-search">
console.log('time-search')
const $router = useRouter()
const goDetail = () => {
	$router.push(`/order/search`)
}
</script>
