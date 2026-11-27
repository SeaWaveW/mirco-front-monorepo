<template>
	<div class="p-page text-sm">home: {{ count }}</div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
const count = ref(Math.random().toString().slice(2, 10))
</script>
