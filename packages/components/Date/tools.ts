/**
 * 获取时间戳的相关参数
 * @param timestamp 时间戳
 * @return { object } values.year 年
 * @return { object } values.month 月
 * @return { object } values.day 日
 * @return { object } values.maxDay 最大天数
 * @return { object } values.week 周几
 * @return { object } values.startWeek 一号是周几
 * @return { object } values.prevTimestamp 上个月初的时间戳
 * @return { object } values.nextTimestamp 下个月初的时间戳
 */
export const getTimesYmd = (timestamp: number) => {
    const date = new Date(timestamp)
    const year = date.getFullYear()
    const month = date.getMonth() + 1
    const day = date.getDate()
    const prevDate = year !== 1
        ? month === 1
            ? `${year - 1}/${12}/${1}`
            : `${year}/${month - 1}/${1}`
        : 0
    const prevTimestamp = prevDate ? new Date(prevDate).getTime() : 0
    const nextDate = month === 12
        ? `${year + 1}/${1}/${1}`
        : `${year}/${month}/${1}`
    const nextTimestamp = new Date(nextDate).getTime()
    return {
        year,
        month,
        day,
        maxDay: new Date(year, month, 0).getDate(),
        week: getWeek(timestamp),
        startWeek: getWeek(new Date(`${year}/${month}/01`).getTime()),
        prevTimestamp,
        nextTimestamp
    }
}

/**
 * 获取时间戳的周期
 * @param timestamp 时间戳
 * @returns { number } 周几
 */
export const getWeek = (timestamp: number) => {
    const week = new Date(timestamp).getDay()
    return Math.abs((7-week) - 7)
}

/** 获取指定月份天数 */
export const getMonthDays = (month?: number) => {
    const now = new Date();
    const year = now.getFullYear();
    const currentMonth = now.getMonth(); // 注意：月份是从0开始计数的

    const realMonth = month && month > 0 && month < 13
        ? month
        : currentMonth + 1

    // 创建一个日期对象，表示下个月的第0天
    const nextMonthFirstDay = new Date(year,realMonth, 0);

    // 获取这个日期的天数，即当前月份的天数
    const days = nextMonthFirstDay.getDate();

    return days;
}
/**
 * 获取时间戳的月份
 * @param timestamp 时间戳
 * @returns { number } 月份
 */
export const getMonth = (timestamp: number) => {
    return new Date(timestamp).getMonth() + 1
}