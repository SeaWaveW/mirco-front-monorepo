console.warn('login')
$('#about-button').on('click', () => {
	$store.state.actions.push({
		path: '/about',
	})
})
