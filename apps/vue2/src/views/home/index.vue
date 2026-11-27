<template>
	<div class="p-4 text-sm">
		首页---
		<el-link @click="goSetting">去设置</el-link>
		---
		<el-link @click="goUser">去用户</el-link>
	</div>
</template>

<script lang="ts">
import { Component, Vue, Mixins } from 'vue-property-decorator'
import QiankunMixin from '@/mixins/qiankun'
@Component({
	name: 'home',
	components: {},
})
export default class HomeView extends Mixins(QiankunMixin) {
	public loading = false
	private created() {
		console.error('vue2-home')
	}
	public goSetting() {
		this.$router.push('/setting')
	}
	public goUser() {
		this.$router.push('/user')
	}
}
</script>
