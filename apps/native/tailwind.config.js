module.exports = {
	purge: {
		content: ['./src/**/*.ejs', './config/**/*.ejs'],
	},
	darkMode: false,
	corePlugins: {
		preflight: false,
	},
	theme: {
		extend: {
			colors: {
				primary: '#409EFF',
				success: '#67C23A',
				danger: '#F56C6C',
				info: '#909399',
			},
		},
	},
	variants: {
		extend: {},
	},
	plugins: [],
}
