import { Commit } from 'vuex'
export type QiankunStore = QiankunProps['store']
export type QiankunActions = QiankunProps['actions']
export type QiankunMessage = Pick<QiankunProps, 'send' | 'on'>
export type QiankunState = {
	store: QiankunStore
	actions: QiankunActions
	message: QiankunMessage
}

export default {
	namespaced: true,
	state: {
		store: {} as QiankunStore,
		actions: {} as QiankunActions,
		message: {} as QiankunMessage,
	},
	mutations: {
		save_store: (state: QiankunState, data: QiankunStore) => {
			state.store = data || ({} as QiankunStore)
		},
		save_actions: (state: QiankunState, data: QiankunActions) => {
			state.actions = data || ({} as QiankunActions)
		},
		save_message: (state: QiankunState, data: QiankunMessage) => {
			state.message = data || ({} as QiankunMessage)
		},
	},
	actions: {
		SAVE: (context: { commit: Commit }, data: QiankunProps) => {
			context.commit('save_store', data.store)
			context.commit('save_actions', data.actions)
			const { on, send } = data
			context.commit('save_message', { on, send })
		},
	},
}
