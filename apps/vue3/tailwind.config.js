/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.vue', './config/**/*.vue', './config/**/*.css'],
	corePlugins: {
		preflight: false,
	},
	theme: {
		extend: {
			colors: {
				main: '#6664D3',
				primary: '#409EFF',
				success: '#67C23A',
				warning: '#E6A23C',
				danger: '#F56C6C',
				info: '#909399',
			},
		},
	},
}
