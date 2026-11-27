const NodePath = require('path')
const Webpack = require('webpack')
const { sacoPiniaWebpack, sacoPiniaImports } = require('@saco/pinia/webpack')
const PackageJson = require('./package.json')
const pdfjsDistPath = '/lib/pdfjs-dist'
// babel-loader 挂在 vue-cli 插件下，pnpm 不会提升到应用目录。
const babelLoader = require.resolve('babel-loader', {
	paths: [
		NodePath.dirname(require.resolve('@vue/cli-plugin-babel/package.json')),
	],
})

const cdn = {
	html: {
		js: [
			// 当为生产，且不为检查时，引入预置脚本
			// process.env.NODE_ENV === 'production' && process.env.npm_lifecycle_event !== 'build:check'
			// 	? // 控制台脚本
			// 	  '/prepose/console.js'
			// 	: '',
			// '//api.map.baidu.com/api?v=3.0&ak=Efso3dSzxlw2V1Py3x5OS3HsF3cUOLwU', // 百度地图  BMap
			// `https://cdn.jsdelivr.net/npm/sha256@0.1.1/lib/sha256.min.js`, // sha-256
		].filter(Boolean),
		css: [],
	},
	externals: {},
}

module.exports = {
	pages: {
		index: {
			entry: 'config/main.ts',
			template: 'public/index.html',
			favicon: 'public/favicon.ico',
			filename: 'index.html',
			chunks: 'all',
			title: process.env.VUE_APP_TITLE,
			name: PackageJson.name,
			cdn: cdn.html,
		},
	},
	productionSourceMap: process.env.NODE_ENV !== 'production',
	assetsDir: 'static',
	css: {
		extract: true,
		sourceMap: process.env.NODE_ENV !== 'production',
		loaderOptions: {
			postcss: {
				// 样式文件在 packages 和链接的组件库里。不指定的话 PostCSS 会去那些目录找配置
				config: {
					path: __dirname,
				},
			},
			sass: {
				// 库里的 scss 以 @use 开头。再前置 @import 会让整份样式编不过
				additionalData: (content, loaderContext) => {
					const file = loaderContext.resourcePath || ''
					const chalk = `${NodePath.sep}theme-chalk${NodePath.sep}src${NodePath.sep}`
					const chalkAt = file.indexOf(chalk)
					if (chalkAt !== -1) {
						// var.scss 自己不能再 @use 自己。其它文件靠这份把 color-token 带进作用域
						if (
							file.endsWith(
								`${NodePath.sep}common${NodePath.sep}var.scss`,
							)
						)
							return content
						const varFile = NodePath.join(
							file.slice(0, chalkAt + chalk.length),
							'common',
							'var.scss',
						)
						let rel = NodePath.relative(
							NodePath.dirname(file),
							varFile,
						).replace(/\\/g, '/')
						if (!rel.startsWith('.')) rel = `./${rel}`
						return `@use '${rel}' as *;\n${content}`
					}
					// 生成的 theme/vars.scss 以 @use 开头，再前置 @import 会编不过
					if (
						file.endsWith(
							`${NodePath.sep}theme${NodePath.sep}vars.scss`,
						)
					)
						return content
					return `@import '~@/config/variable.scss';${content}`
				},
			},
		},
	},
	configureWebpack: {
		resolve: {
			extensions: ['.ts', '.tsx', '.vue', '.js', '.jsx', '.json'],
			alias: {
				'@': NodePath.resolve(__dirname),
				// Webpack 4 会走 module 字段里的 .mjs。这两个包给 require 的入口是 lib。
				'@saco/theme$': NodePath.resolve(
					__dirname,
					'node_modules/@saco/theme/lib/index.cjs',
				),
				'@saco/axios$': NodePath.resolve(
					__dirname,
					'node_modules/@saco/axios/lib/index.cjs',
				),
			},
		},
		module: {
			rules: [
				// worker
				{
					test: /\/worker\/(.*).ts$/i,
					use: [
						{
							loader: 'worker-loader',
						},
						{
							loader: 'ts-loader',
						},
					],
				},
				// base64
				{
					test: /(.*)\/base64\/(.*)/i,
					loader: 'raw-loader',
				},
				// image
				{
					test: /\.(png|jpe?g|gif)(\?.*)?$/,
					use: [
						{
							loader: 'image-webpack-loader',
							options: {
								disable: false,
							},
						},
					],
				},
			],
		},
		plugins: [
			sacoPiniaWebpack(),
			require('unplugin-auto-import/webpack')({
				imports: ['vue', 'vue-router/composables', sacoPiniaImports],
				dts: 'auto-imports.d.ts',
				resolvers: [
					(name) => {
						if (name.startsWith('use')) {
							return { name, from: 'vue' }
						}
					},
				],
			}),
			require('unplugin-vue-setup-extend-plus/webpack').default({}),
			new Webpack.DefinePlugin({
				PROJECT_NAME: JSON.stringify(PackageJson.name),
				PDFJS_DIST_PATH: JSON.stringify(pdfjsDistPath),
			}),
			require('unplugin-vue-define-options/webpack')({
				include: [/\.vue$/, /\.vue\?vue/],
			}),
		],
		externals: cdn.externals,
		performance: {
			hints: process.env.NODE_ENV === 'development' ? false : 'warning',
			maxEntrypointSize: 1024 * 1500,
			maxAssetSize: 1024 * 3000,
			assetFilter: function (assetFilename) {
				return assetFilename.endsWith('.js')
			},
		},
		optimization: {
			splitChunks: {
				chunks: 'all',
				minChunks: 1,
				minSize: 2 * 1024, // 2kb
				maxInitialRequests: 20, // 最大初始化请求数， 默认为3，意味着只能拆分出3
				cacheGroups: {
					polyfill: splitChunks('core-js', 'polyfill'),
					vue: splitChunks('vue'),
					'vue-router': splitChunks('vue-router'),
					pinia: splitChunks('pinia'),
					axios: splitChunks('axios'),
					'element-ui': splitChunks('element-ui'),
					qiankun: splitChunks('qiankun'),
					common: {
						name: 'common',
						minChunks: 2,
						reuseExistingChunk: true,
					},
					dayjs: splitChunks('dayjs'),
					jszip: splitChunks('jszip'),
					'file-saver': splitChunks('file-saver'),
					filesize: splitChunks('filesize'),
					'number-precision': splitChunks('number-precision'),
					nzh: splitChunks('nzh'),
					'xlsx-js-style': splitChunks('xlsx-js-style'),
					'video.js': splitChunks('video.js'),
					'pdfjs-dist': splitChunks('pdfjs-dist'),
				},
			},
		},
	},
	transpileDependencies: [
		/[\\/]node_modules[\\/]_?sockjs(.*)/,
		/[\\/]node_modules[\\/]_?sockjs-client(.*)/,
		/[\\/]node_modules[\\/]_?pinia(.*)/,
		/[\\/]node_modules[\\/]_?vue-demi(.*)/,
		/[\\/]node_modules[\\/]_?@vue(.*)/,
		/[\\/]node_modules[\\/]_?pinia-plugin-persistedstate(.*)/,
		/[\\/]node_modules[\\/]_?@saco[\\/]pinia(.*)/,
		/[\\/]node_modules[\\/]_?pdfjs-dist(.*)/,
		/[\\/]node_modules[\\/]_?qiankun(.*)/,
		/[\\/]node_modules[\\/]_?@saco[\\/]file-worker(.*)/,
		/[\\/]node_modules[\\/]_?@saco[\\/]ui(.*)/,
		// pnpm link 解析到仓库外时，路径里没有 node_modules
		/[\\/]saco-ui[\\/]dist[\\/]vue2[\\/]/,
	],
	chainWebpack: (config) => {
		// 根目录 Prettier 3 的 format 返回 Promise。vue-loader 默认拿它美化模板，结果会变成 [object Promise]
		config.module
			.rule('vue')
			.use('vue-loader')
			.tap((options) => {
				options.prettify = false
				return options
			})
		// 组件库自己的 tsconfig 用了 bundler。ts-loader 4.5 顺着文件往上找会在库里停住
		config.module
			.rule('ts')
			.use('ts-loader')
			.tap((options) => {
				options.configFile = NodePath.resolve(
					__dirname,
					'tsconfig.json',
				)
				return options
			})
		// 库里的 worker.js 带可选链。子编译不走页面规则，这里单独交给 babel。
		config.module
			.rule('js')
			.exclude.add(/@saco[\\/]file-worker[\\/]dist[\\/]worker\.js$/)
		config.module
			.rule('saco-file-worker')
			.test(/@saco[\\/]file-worker[\\/]dist[\\/]worker\.js$/)
			.use('worker-loader')
			.loader('worker-loader')
			.options({
				filename: 'static/js/file-hash-worker.[hash:8].js',
				esModule: true,
			})
			.end()
			.use('babel-loader')
			.loader(babelLoader)
			.options({
				configFile: NodePath.resolve(__dirname, 'babel.config.js'),
				babelrc: false,
			})
		config.when(process.env.NODE_ENV === 'production', (config) => {
			const CompressionPlugin = require('compression-webpack-plugin')
			config.plugin('compressionPlugin').use(
				new CompressionPlugin({
					test: /\.(js|css|json|txt|html|ico|svg)(\?.*)?$/i,
					filename: '[path].gz',
					algorithm: 'gzip',
					threshold: 1024 * 10,
					minRatio: 0.8,
					deleteOriginalAssets: false,
				}),
			)
			const TerserWebpackPlugin = require('terser-webpack-plugin')
			config.optimization.minimizer('terser').use(TerserWebpackPlugin, [
				{
					extractComments: false,
					parallel: 4,
					terserOptions: {
						compress: {
							drop_console: true,
							drop_debugger: true,
							pure_funcs:
								process.env.npm_lifecycle_event !==
								'build:check'
									? ['console.log']
									: [],
						},
						output: {
							comments: false,
						},
					},
				},
			])
			const BundleAnalyzerPlugin =
				require('webpack-bundle-analyzer').BundleAnalyzerPlugin
			config.plugin('webpack-bundle-analyzer').use(
				new BundleAnalyzerPlugin({
					analyzerMode: 'static',
					analyzerProt: 10001,
					reportFilename: 'bundle.html',
					openAnalyzer: false,
				}),
			)
		})
	},
	devServer: {
		open: false,
		host: '0.0.0.0',
		port: 9000,
		disableHostCheck: true,
		proxy: {
			[process.env.VUE_APP_PREFIX]: {
				target: 'http://localhost:9999',
				pathRewrite: {
					[`^${process.env.VUE_APP_PREFIX}`]: '',
				},
			},
		},
	},
}

function splitChunks(packName, chunkName) {
	const isArr = Array.isArray(packName)
	const regText = isArr ? packName.join('|') : packName
	const regExp = new RegExp(
		`\\${NodePath.sep}node_modules\\${NodePath.sep}(${regText})\\${NodePath.sep}`,
	)
	const name = chunkName || (isArr ? isArr[0] : packName)
	return {
		name,
		test(module) {
			return regExp.test(module.resource || '')
		},
	}
}
