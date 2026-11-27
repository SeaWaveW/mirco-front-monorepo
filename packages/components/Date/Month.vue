<template>
    <table class="date-component_month">
        <tbody>
            <template v-for="(_, index) in months">
                <tr v-if="index % 4 === 0" :key="index">
                    <td 
                        v-for="(citem, cindex) in monthRows(index)" 
                        :key="cindex" 
                        @click="monthHandler(citem)"
                        :class="{
                            'is-active': month === citem.code
                        }"
                    >
                        <template v-if="$slots.default">
                            <slot v-bind="citem"/>
                        </template>
                        <div v-else>
                            <span>{{ citem.desc }}</span>
                        </div>
                    </td>
                </tr>
            </template>
        </tbody>
    </table>
</template>
<script lang="ts" setup>
import { getMonth } from './tools'
const $props = defineProps({
    value: Number
})
const month = computed(() => {
    return $props.value ? getMonth($props.value ) : -1
})

interface Month {
    code: number
    desc: string
}
const months = computed<Month[]>(() => {
    return [
        { code: 1, desc: '一月' },
        { code: 2, desc: '二月' },
        { code: 3, desc: '三月' },
        { code: 4, desc: '四月' },
        { code: 5, desc: '五月' },
        { code: 6, desc: '六月' },
        { code: 7, desc: '七月' },
        { code: 8, desc: '八月' },
        { code: 9, desc: '九月' },
        { code: 10, desc: '十月' },
        { code: 11, desc: '十一月' },
        { code: 12, desc: '十二月' }
    ]
})
const monthRows = computed(() => {
    return (index: number) => months.value.slice(index, index + 4)
})
const monthHandler = (item: Month) => {
    console.log('month-----', item)
}
</script>

<style lang="scss">
.date-component_month {
    td {
        text-align: center;
        padding: 5px;
        cursor: pointer;
        &:hover {
            color: $primary;
        }
    }
}
</style>