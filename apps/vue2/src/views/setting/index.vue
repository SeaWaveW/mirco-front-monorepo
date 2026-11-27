<template>
	<div class="p-4 text-sm">
		设置----
		<el-link @click="goHome">去首页</el-link>
		----
		<el-link @click="goUser">去用户</el-link>
	</div>
</template>

<script lang="ts">
import { Component, Vue, Mixins } from 'vue-property-decorator'
import QiankunMixin from '@/mixins/qiankun'
@Component({
	name: 'setting',
	components: {},
})
export default class SettingView extends Mixins(QiankunMixin) {
	public loading = false
	private created() {
		console.error('vue2-setting')
	}
	public goHome() {
		this.$router.push('/home')
	}
	public goUser() {
		this.$router.push('/user')
	}
}
</script>
