module.exports = {
	purge: {
		content: ['./src/**/*.vue', './config/**/*.vue'],
	},
	darkMode: false,
	corePlugins: {
		// 和 element-ui 的按钮重置叠在一起会把字号、边框冲掉
		preflight: false,
	},
	theme: {
		extend: {},
	},
	variants: {
		extend: {},
	},
	plugins: [],
}
