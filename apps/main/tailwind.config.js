const plugin = require('tailwindcss/plugin')

module.exports = {
	purge: {
		content: [
			'./components/**/*.vue',
			'./config/**/*.vue',
			'./views/**/*.vue',
			'../../packages/**/*.vue',
		],
	},
	darkMode: false,
	corePlugins: {
		// 和现有重置叠在一起会把字号、边框冲掉
		preflight: false,
	},
	theme: {
		extend: {
			spacing: {
				page: '10px',
			},
			// 色值走 theme 生成的变量，亮暗由 html[theme-type] 切换
			colors: {
				main: 'var(--main-color)',
				primary: 'var(--primary-color)',
				success: 'var(--success-color)',
				warning: 'var(--warning-color)',
				danger: 'var(--danger-color)',
				info: 'var(--info-color)',
				'main-soft': 'var(--main-color-4)',
				'info-soft': 'var(--saco-color-info-light-8)',
				panel: 'var(--grey-color--14)',
				'white-10':
					'color-mix(in srgb, var(--white-color) 10%, transparent)',
				'white-20':
					'color-mix(in srgb, var(--white-color) 20%, transparent)',
				'white-90':
					'color-mix(in srgb, var(--white-color) 90%, transparent)',
				'black-50':
					'color-mix(in srgb, var(--black-color) 50%, transparent)',
			},
			width: {
				modules: '70px',
				menu: '180px',
				aside: '250px',
				theme: '50px',
				knob: '18px',
			},
			height: {
				header: '50px',
				theme: '20px',
				knob: '18px',
			},
		},
	},
	variants: {
		extend: {
			width: ['hover'],
			padding: ['hover', 'group-hover'],
			backgroundColor: ['hover', 'group-hover', 'theme-dark'],
			textColor: ['hover', 'group-hover'],
			display: ['group-hover'],
			top: ['group-hover'],
			rotate: ['hover'],
		},
	},
	plugins: [
		plugin(({ addUtilities, addVariant, e }) => {
			// 主题挂在 html[theme-type]，Tailwind 1 的 dark 只认 class / media
			addVariant('theme-dark', ({ modifySelectors, separator }) => {
				modifySelectors(({ className }) => {
					return `html[theme-type="dark"] .${e(`theme-dark${separator}${className}`)}`
				})
			})
			addUtilities(
				{
					'.glass': {
						backgroundColor: 'rgba(255, 255, 255, 0.2)',
						backdropFilter: 'blur(10px)',
						boxShadow:
							'-1px -1px 2px rgba(255, 255, 255, 0.4), 1px 1px 2px rgba(255, 255, 255, 0.4)',
					},
					'.shadow-page': {
						boxShadow:
							'5px 5px 17px #cccccc, -5px -5px 17px #f4f4f4',
					},
					'.bg-app': {
						backgroundImage:
							'linear-gradient(to right, #bdc3c7, #2c3e50)',
					},
					'.left-knob': {
						left: '1px',
					},
					'.left-knob-on': {
						left: '31px',
					},
					'.left-modules': {
						left: '70px',
					},
					'.menu-arrow': {
						position: 'absolute',
						right: '3px',
						top: '50%',
						marginTop: '-2.5px',
						width: '0',
						height: '0',
						borderLeft: '5px solid transparent',
						borderRight: '5px solid transparent',
						borderTop: '5px solid rgba(255, 255, 255, 0.9)',
						transform: 'rotate(-90deg)',
						transition: 'transform 0.3s ease-in-out',
					},
					'.menu-arrow-open': {
						transform: 'rotate(0deg)',
					},
				},
				['theme-dark'],
			)
		}),
	],
}
