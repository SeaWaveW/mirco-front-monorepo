window.$store = {
	state: {
		store: {},
		actions: {},
		message: {},
	},
	actions: {
		SAVE: ({ store, actions, listenMsg, sendMsg }) => {
			$store.state.store = store
			$store.state.actions = actions
			$store.state.message = {
				listenMsg,
				sendMsg,
			}
		},
	},
} as Store
