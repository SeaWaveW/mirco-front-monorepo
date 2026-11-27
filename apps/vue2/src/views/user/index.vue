<template>
	<div class="p-4 text-sm">
		用户---
		<el-link @click="goSetting">去设置</el-link>
		---
		<el-link @click="goHome">去首页</el-link>
	</div>
</template>

<script lang="ts">
import { Component, Vue, Mixins } from 'vue-property-decorator'
import QiankunMixin from '@/mixins/qiankun'
@Component({
	name: 'user',
	components: {},
})
export default class UserView extends Mixins(QiankunMixin) {
	public loading = false
	private created() {
		console.error('vue2-user')
	}
	public goSetting() {
		this.$router.push('/setting')
	}
	public goHome() {
		this.$router.push('/home')
	}
}
</script>
