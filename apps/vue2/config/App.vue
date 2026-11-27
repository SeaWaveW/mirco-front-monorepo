<template>
	<div class="h-full w-full" :id="id">
		<keep-alive>
			<router-view :key="cacheKey" />
		</keep-alive>
	</div>
</template>
<script lang="ts">
import { Component, Vue } from 'vue-property-decorator'
@Component({
	name: 'vue2',
	components: {},
})
export default class App extends Vue {
	public id = NAME
	get cacheKey() {
		return this.$route!.meta!.cache
	}
}
</script>
