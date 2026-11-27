<template>
	<div :id="id" class="h-chart w-chart"></div>
</template>

<script lang="ts" setup>
const id = `echarts_` + Math.random().toString().slice(2)
import * as echarts from 'echarts'

import { useQiankunStore } from '@/store/qiankun'
const qiankunStore = useQiankunStore()

import type { OrderItem } from '../types'
import { getOrderInfo } from '@api/home'

const data = ref<OrderItem[]>([])
const loading = ref(false)
const chart = ref<echarts.EChartsType>()

const drawLoading = () => {
	if (!chart.value) {
		const dom = document.getElementById(id)
		chart.value = echarts.init(dom)
	}
	if (loading.value || !data.value.length) {
		const text = loading.value
			? '数据加载中'
			: !data.value.length
				? '暂无数据'
				: ''
		const textColor = loading.value
			? qiankunStore.store.theme.value.main
			: qiankunStore.store.theme.value.error
		const maskColor = loading.value
			? qiankunStore.store.theme.value.black_one_rgb
			: qiankunStore.store.theme.value.white_one_rgb
		chart.value!.showLoading('default', {
			text,
			textColor,
			maskColor,
		})
	} else {
		chart.value!.hideLoading()
	}
}

onMounted(() => {
	getOrder()
})

const getOrder = () => {
	loading.value = true
	drawLoading()
	getOrderInfo()
		.then((res) => {
			if (res.length) {
				console.warn('data:', res)
				data.value = res || []
				drawChart()
			} else {
				data.value = []
			}
		})
		.finally(() => {
			loading.value = false
			drawLoading()
		})
}
const drawChart = () => {
	if (!data.value.length) return
	chart.value!.setOption({
		title: {
			text: '',
			left: 'center',
			top: 0,
			textStyle: {
				color: '#B4B4B4',
				fontSize: 16,
				fontWeight: 'normal',
			},
		},
		backgroundColor: qiankunStore.store.theme.value.black_six_rgb,
		tooltip: {
			trigger: 'axis',
			textStyle: {
				color: qiankunStore.store.theme.value.white,
			},
			backgroundColor: qiankunStore.store.theme.value.white_one_rgb,
			axisPointer: {
				type: 'shadow',
				label: {
					show: true,
					backgroundColor: '#7B7DDC',
				},
			},
		},
		legend: {
			data: ['订单总数', '新增单数', '退换单数'],
			textStyle: {
				color: qiankunStore.store.theme.value.info,
			},
			top: '7%',
		},
		grid: {
			width: '85%',
			left: '10%',
		},
		xAxis: {
			data: data.value.map((item) => item.date),
			axisLabel: {
				fontSize: 10,
			},
			axisLine: {
				lineStyle: {
					color: '#B4B4B4',
				},
			},
			axisTick: {
				show: false,
			},
		},
		yAxis: [
			{
				splitLine: { show: false },
				axisLine: {
					lineStyle: {
						color: '#B4B4B4',
					},
				},

				axisLabel: {
					formatter: '{value}',
				},
			},
			{
				splitLine: { show: false },
				axisLine: {
					lineStyle: {
						color: '#B4B4B4',
					},
				},
				axisLabel: {
					show: false,
				},
			},
		],
		series: [
			{
				name: '退换单数',
				type: 'line',
				smooth: true,
				showAllSymbol: true,
				symbol: 'emptyCircle',
				symbolSize: 8,
				yAxisIndex: 1,
				itemStyle: {
					normal: {
						color: '#F02FC2',
					},
				},
				data: data.value.map((item) => item.exReturn),
			},

			{
				name: '新增单数',
				type: 'line',
				smooth: true,
				showAllSymbol: true,
				symbol: 'emptyCircle',
				symbolSize: 8,
				yAxisIndex: 1,
				itemStyle: {
					normal: {
						color: '#8A64B8',
					},
				},
				data: data.value.map((item) => item.newly),
			},

			{
				name: '订单总数',
				type: 'bar',
				barWidth: 10,
				itemStyle: {
					normal: {
						barBorderRadius: 5,
						color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
							{ offset: 0, color: '#956FD4' },
							{ offset: 1, color: '#3EACE5' },
						]),
					},
				},
				data: data.value.map((item) => item.total),
			},
		],
	})
}

// const timer =
qiankunStore.message.on('main', 'theme-update', () => {
	console.log('新主题')
	// drawChart()
})
</script>
