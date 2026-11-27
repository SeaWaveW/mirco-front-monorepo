import type { MenuItem } from '@/store/menu'

export type MenuProvide = {
	subClick: (path: string, item: MenuItem) => void
	itemClick: (path: string, item: MenuItem) => void
}
