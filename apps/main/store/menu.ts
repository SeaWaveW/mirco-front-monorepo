import { createStore } from '@/config/store'
export interface MenuItem {
	uuid?: string | number
	icon?: string
	name?: string
	alias: string
	parent?: MenuItem['uuid']
	path: string
	children?: MenuItem[]
}

const generateMenuTree = (menus: MenuItem[]) => {
	const parentList: MenuItem[] = []
	const childrenList: MenuItem[] = []
	const titles: AnyObj = {}

	menus.forEach((item) => {
		item.parent ? childrenList.push(item) : parentList.push(item)
	})

	const getChildrenList = (parent: MenuItem) => {
		const list: MenuItem[] = []
		for (let i = 0; i < childrenList.length; i++) {
			if (childrenList[i].parent === parent.uuid) {
				childrenList[i].path = parent.path + childrenList[i].path
				titles[childrenList[i].path] = childrenList[i].alias
				list.push(childrenList[i])
				childrenList.splice(i, 1)
				i--
			}
		}

		if (list.length) {
			list.forEach((pItem) => {
				titles[pItem.path] = pItem.alias
				pItem.children = getChildrenList(pItem)
			})
		}

		return list
	}
	parentList.forEach((pItem) => {
		pItem.path =
			pItem.name === 'main' ? pItem.path : `/${pItem.name}${pItem.path}`
		titles[pItem.path] = pItem.alias
		pItem.children = getChildrenList(pItem)
	})

	return {
		list: parentList,
		title: titles,
	}
}

export const useMenuStore = createStore(
	'menu',
	{
		state() {
			return {
				name: '' as MenuItem['name'], // 当前菜单列表
				expands: '',
				title: {} as AnyObj,
				list: [] as MenuItem[], // 左侧是否展开
				actives: '',
			}
		},
		actions: {
			saveMenus(data: MenuItem[]) {
				const { list, title } = generateMenuTree(data)
				this.list = list
				this.title = title
			},
			setMenus(name?: string) {
				this.name = name as string
			},
			setExpands(fullPath: string) {
				this.expands = fullPath
			},
			setActives(fullPath: string) {
				this.actives = fullPath
			},
			clear() {
				this.name = ''
				this.expands = ''
				this.list = []
				this.actives = ''
			},
		},
		getters: {
			menus() {
				return this.list.filter(
					(item: MenuItem) => item.name === this.name,
				)
			},
		},
	},
	['name', 'title', 'list'],
)
