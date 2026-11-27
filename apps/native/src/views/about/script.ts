created(() => {
	console.error('about', $store)
	$('#login-button').on('click', () => {
		$store.state.actions.push({
			path: '/login',
		})
	})
})

console.error('-----', process.env.NATIVE_APP_TITLE)
