import type { OrderItem } from '@views/home/types'
import dayjs from 'dayjs'
const getRandomInteger = (min: number, max: number) =>
	Math.floor(Math.random() * (max - min + 1)) + min

export const getOrderInfo = () => {
	return new Promise<OrderItem[]>((resolve) => {
		const list: OrderItem[] = []
		const currentDate = dayjs().format('YYYY-MM-DD')
		for (let i = 0; i < 7; i++) {
			const newly = getRandomInteger(1, 100)
			const exReturn = getRandomInteger(1, 100)
			list.unshift({
				date: dayjs(currentDate)
					.subtract(i, 'day')
					.format('YYYY-MM-DD'),
				total: newly + exReturn,
				newly,
				exReturn,
			})
		}
		setTimeout(() => {
			resolve(list)
		}, 2500)
	})
}
