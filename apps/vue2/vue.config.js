const NodePath = require('path')
const Webpack = require('webpack')
const PackageJson = require('./package.json')

module.exports = {
	publicPath:
		process.env.NODE_ENV === 'development' ? '/' : `/${PackageJson.name}`,
	pages: {
		index: {
			entry: 'config/main.ts',
			template: 'public/index.html',
			favicon: 'public/favicon.ico',
			filename: 'index.html',
			chunks: 'all',
			inject: 'body', // 必要-ie下
			title: process.env.VUE_APP_TITLE,
			name: PackageJson.name,
		},
	},
	productionSourceMap: process.env.NODE_ENV !== 'production',
	assetsDir: 'static',
	css: {
		extract: true,
		sourceMap: process.env.NODE_ENV !== 'production',
		loaderOptions: {
			sass: {
				additionalData: `@import '~!/config/variable.scss';`,
			},
		},
	},
	configureWebpack: {
		resolve: {
			extensions: ['.ts', '.tsx', '.vue', '.js', '.jsx', '.json'],
			alias: {
				'!': NodePath.resolve('../main'),
				'#': NodePath.resolve('config'),
				'@': NodePath.resolve('src'),
				'@api': NodePath.resolve('src/api'),
				'@assets': NodePath.resolve('src/assets'),
				'@components': NodePath.resolve('src/components'),
				'@directives': NodePath.resolve('src/directives'),
				'@router': NodePath.resolve('src/router'),
				'@store': NodePath.resolve('src/store'),
				'@views': NodePath.resolve('src/views'),
			},
		},
		plugins: [
			new Webpack.DefinePlugin({
				NAME: JSON.stringify(PackageJson.name),
			}),
		],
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
					vuex: splitChunks('vuex'),
					axios: splitChunks('axios'),
					'element-ui': splitChunks('element-ui'),
					common: {
						name: 'common',
						minChunks: 2,
						reuseExistingChunk: true,
					},
				},
			},
		},
		output: {
			library: `${PackageJson.name}-[name]`,
			libraryTarget: 'umd',
			jsonpFunction: `webpackJsonp_${PackageJson.name}`,
		},
	},
	transpileDependencies: [
		/[\\/]node_modules[\\/]_?sockjs(.*)/,
		/[\\/]node_modules[\\/]_?sockjs-client(.*)/,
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
							pure_funcs: ['console.log'],
						},
						output: {
							comments: false,
						},
					},
				},
			])
			// const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin
			// config.plugin('webpack-bundle-analyzer').use(
			// 	new BundleAnalyzerPlugin({
			// 		analyzerMode: 'static',
			// 		analyzerProt: 10001,
			// 		reportFilename: 'bundle.html',
			// 		openAnalyzer: false,
			// 	})
			// )
		})
	},
	devServer: {
		open: false,
		host: '0.0.0.0',
		port: 9020,
		disableHostCheck: true,
		headers: {
			'Access-Control-Allow-Origin': '*',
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
