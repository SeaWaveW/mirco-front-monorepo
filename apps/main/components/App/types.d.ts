type RoutePath = string

export type AppRoute =
	| {
			app?: string
			query?: AnyObj
			path: RoutePath
			close?: boolean
			refresh?: boolean
	  }
	| RoutePath

import { UserInfo } from '@/store/user'
import { Theme, ThemeType } from '@/store/theme'
export interface AppStore extends AnyObj {
	user: UserInfo
	theme: {
		type: ThemeType
		value: Theme
	}
}

export interface AppActions extends AnyObj {
	loginIn: Function
	loginOut: Function
	push: (route: AppRoute) => void
}

import type { QiankunProps } from '@saco/qiankun'

export type MicroProps = QiankunProps<
	AppStore,
	AppActions,
	{
		origin: string
	}
>
