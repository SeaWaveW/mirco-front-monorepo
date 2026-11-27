import { createStore } from '#/store'
export type QiankunStore = QiankunProps['store']
export type QiankunActions = QiankunProps['actions']
export type QiankunMessage = Pick<QiankunProps, 'send' | 'on'>
export type QiankunState = {
	store: QiankunStore
	actions: QiankunActions
	message: QiankunMessage
}
export const useQiankunStore = createStore('qiankun', {
	state() {
		return {
			store: {} as QiankunStore,
			actions: {} as QiankunActions,
			message: {} as QiankunMessage,
		}
	},
	actions: {
		SAVE({ store, actions, on, send }: QiankunProps) {
			this.store = store
			this.actions = actions
			this.message = {
				on,
				send,
			}
		},
	},
	getters: {},
})
