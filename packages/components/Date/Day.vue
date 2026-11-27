<template>
    <table class="date-component_day">
        <thead>
            <tr>
                <th v-for="item in headers" :key="item.code">
                    <template v-if="$slots.header">
                            <slot v-bind="item"/>
                        </template>
                    <div v-else>
                        <label>{{ item.desc }}</label>
                    </div>
                </th>
            </tr>
        </thead>
        <tbody>
            <template v-for="(_, index) in days">
                <tr v-if="index % 7 === 0" :key="index">
                    <td 
                        v-for="(citem, cindex) in dayRows(index)" 
                        :key="cindex" 
                        :class="[citem.class, 
                            citem.year === selectDate.year
                            && citem.month === selectDate.month
                            && citem.day === selectDate.day
                            ? 'is-active'
                            : ''
                        ]"
                        @click="dayHandler(citem)"
                        :disabled="citem.disabled"
                    >
                        <template v-if="$slots.default">
                            <slot v-bind="citem"/>
                        </template>
                        <div v-else>
                            <span>{{ citem.day }}</span>
                        </div>
                    </td>
                </tr>
            </template>
        </tbody>
    </table>
</template>

<script lang="ts" setup>
import { getTimesYmd } from './tools'

const headers = computed(() => {
    return [
        { code: 7, desc: '日' },
        { code: 1, desc: '一' },
        { code: 2, desc: '二' },
        { code: 3, desc: '三' },
        { code: 4, desc: '四' },
        { code: 5, desc: '五' },
        { code: 6, desc: '六' },
    ]
})
const $props = defineProps({
    value: Number,
    timestamp: {
        type: Number,
        default: new Date().getTime()
    },
    disabled: Function
})

const prevDate = computed(() => {
    const { prevTimestamp } = ymdDate.value
    return prevTimestamp ? getTimesYmd(prevTimestamp) : ({} as ReturnType<typeof getTimesYmd>)
})
const selectDate = computed(() => {
    return $props.value ? getTimesYmd($props.value as number) : ({} as ReturnType<typeof getTimesYmd>)
})
const ymdDate = computed(() => {
    const timestamp = $props.timestamp as number
    return getTimesYmd(timestamp)
})
const nextDate = computed(() => {
    return getTimesYmd(ymdDate.value.nextTimestamp)
})
interface DayItem {
    timestamp: number
    year: number
    month: number
    day: number
    show: string
    class: 'prev-month' | '' | 'next-month'
    disabled?: boolean
}

const setDisabled = (item: DayItem) => {
    if(item.year) {
        if($props.disabled) {
            const date = new Date(`${item.year}/${item.month}/${item.day}`)
            item.disabled = $props.disabled(date)
        } else {
            item.disabled = false
        }
    } else {
        item.disabled = true
    }
    return item
}

const getDays = (year: number, month: number, day: number) => {
    const list: DayItem[] = []
    for(let i = 1; i <= day; i++) {
        list.push(setDisabled({
            timestamp: new Date(`${year}/${month}/${i}`).getTime(),
            year,
            month,
            day: i,
            show: `${i}`,
            class: ''
        }))
    }
    return list
}
const getPrevDays = (sum: number, year: number = 0, month: number = 0, day: number = 0) => {
    const list: DayItem[] = []
    let newDay = day
    for(let i = 0; i <= sum; i++) {
        list.unshift(setDisabled({
            timestamp: new Date(`${year}/${month}/${newDay}`).getTime(),
            year,
            month,
            day: newDay < 1 ? 0 : newDay,
            show: `${newDay || ''}`,
            class: 'prev-month'
        }))
        newDay -= 1
    }
    return list
}
const getNextDays = (sum: number, year: number = 0, month: number = 0) => {
    const list: DayItem[] = []
    for(let i = 1; i <= sum; i++) {
        list.push(setDisabled({
            timestamp: new Date(`${year}/${month}/${i}`).getTime(),
            year,
            month,
            day: i,
            show: `${i}`,
            class: 'next-month'
        }))
    }
    return list
}

const days = computed(() => {
    const { year, month, maxDay, startWeek } = ymdDate.value
    const list = getDays(year, month, maxDay)
    // 当不是周日时，需要在前方补上日期
    if(startWeek !== 0) {
        const { year, month, maxDay } = prevDate.value
        const prevList = getPrevDays(startWeek - 1, year, month, maxDay)
        list.unshift(...prevList)
    }
    const nextSum = 42 - list.length
    if(nextSum) {
        const { year, month } = nextDate.value
        const prevList = getNextDays(nextSum, year, month)
        list.push(...prevList)
    }
    return list
})

const dayRows = computed(() => {
    return (index: number) => days.value.slice(index, index+7)
})

const dayHandler = (citem: DayItem) => {
    if(citem.disabled) return
    console.error('----', citem)
}

const $slots = useSlots()
</script>

<style lang="scss">
.date-component_day {
    th, td {
        text-align: center;
        padding: 5px;
    }
    td {
        cursor: pointer;
        color: $black-three;
        &:hover {
            color: $primary-two;
        }
        &.is-active {
            color: $primary-one;
        }
        &[disabled] {
            cursor: default;
        }
        &.prev-month, &.next-month {
            color: $info-one;
            &:hover {
                color: $primary-three;
            }
        }
    }
}
</style>