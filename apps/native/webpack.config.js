const path = require('path')
const PACKAGE = require('./package.json')
const Webpack = require('webpack')

const startCommand = process.env.npm_lifecycle_event || 'serve' // 获取启动命令
const { entry, html, devRedirect } = injection()
const TerserPlugin = require('terser-webpack-plugin')
const CopyWebpackPlugin = require('copy-webpack-plugin')
const MiniCssExtractPlugin = require('mini-css-extract-plugin')
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin')
const { CleanWebpackPlugin } = require('clean-webpack-plugin')
const crypto = require('crypto')
const CssModulesClassExtractorPlugin = cmcep()

const envInfo = Object.keys(process.env).reduce((obj, key) => {
	if (key.indexOf('NATIVE_') === 0) {
		obj[`process.env.${key}`] = JSON.stringify(process.env[key])
	}
	return obj
}, {})

module.exports = {
	// 模式
	mode: startCommand === 'serve' ? 'development' : 'production',
	// 浏览器
	target: `web`,
	// 入口
	entry,
	// 输出
	output: {
		path: path.resolve(__dirname, `dist`),
		filename: `js/[name].[hash:8].js`,
		publicPath: '/', // 解决本地网址多级404
		// -----
		library: `${PACKAGE.name}-[name]`,
		libraryTarget: 'umd', // 必须设置为umd格式
		globalObject: 'window', // 确保在全局window环境下运行
	},
	// 路径
	resolve: {
		// 忽略后缀
		extensions: ['.js', '.ts'],
		// 别名
		alias: {
			'!': path.resolve('../main'),
			'#': path.resolve(__dirname, 'config'),
			'@': path.resolve(__dirname, 'src'),
			'@api': path.resolve(__dirname, 'src/api'),
			'@assets': path.resolve(__dirname, 'src/assets'),
			'@utils': path.resolve(__dirname, 'src/utils'),
			'@views': path.resolve(__dirname, 'src/views'),
		},
	},
	// 本地
	devServer: {
		// 启动后打开
		open: false,
		// 端口
		port: 9010,
		// 热更新
		hot: true,
		// 代理
		proxy: {
			[`/api`]: {
				target: 'http://localhost:9999',
				pathRewrite: {
					[`^api`]: '',
				},
			},
		},
		// 不检查主机的应用程序 (问题: Invalid Host/Origin header)
		disableHostCheck: true,
		headers: {
			'Access-Control-Allow-Origin': '*',
		},
		// 定向到html文件
		historyApiFallback: {
			contentBase: path.join(__dirname, 'dist'), // 指定 dist 目录作为静态文件服务器根目录
			index: '/html/index.html',
			rewrites: devRedirect,
		},
	},
	// 优化
	optimization: {
		minimize: true,
		minimizer: [
			new TerserPlugin({
				terserOptions: {
					ie8: true,
					mangle: true,
					output: {
						comments: false, //是否有注释
					},
					compress: {
						properties: false,
						drop_console: false,
						warnings: false, //是否显示警告
					},
				},
				extractComments: false,
			}),
			new CssMinimizerPlugin({
				minimizerOptions: {
					preset: [
						'default',
						{
							discardComments: {
								removeAll: true,
							},
						},
					],
				},
			}),
		],
	},
	externals: {
		jquery: 'jQuery',
	},
	// 模块
	module: {
		noParse: [/jQuery/],
		rules: [
			{
				test: /\.tsx?$/,
				use: [
					{
						loader: 'babel-loader',
						options: require('./babel.config'),
					},
					{
						loader: 'ts-loader',
						options: {
							transpileOnly: true, // 只转译不检查类型
							compilerOptions: {
								module: 'esnext',
							},
						},
					},
				],
				exclude: /node_modules/,
			},
			{
				test: /tailwind\.css$/,
				use: [
					MiniCssExtractPlugin.loader,
					'css-loader',
					'postcss-loader',
				],
			},
			{
				test: /\.scss$/i,
				use: [
					MiniCssExtractPlugin.loader,
					{
						loader: 'css-loader',
						options: {
							modules: {
								getLocalIdent: (context, _, localName) => {
									// 条件：如果是全局样式文件，则返回原类名（不添加 data-hash）
									if (
										context.resourcePath.endsWith(
											'index.scss',
										) // 文件以 index.scss 结尾
									) {
										return localName // 直接返回原类名
									}
									const hash = crypto
										.createHash('md5')
										.update(
											context.resourcePath + localName,
										)
										.digest('hex')
										.substring(0, 8)
									return `${localName}[data-${hash}]`
								},
							},
						},
					},
					{
						loader: 'sass-loader',
						options: {
							additionalData: `@import '~#/variable.scss';`,
						},
					},
				],
			},
			{
				test: /\.(png|svg|jpg|gif)$/,
				use: {
					loader: 'url-loader',
					options: {
						limit: 10 * 1024,
						name: 'assets/[name].[ext]',
					},
				},
			},
		],
	},
	// 插件
	plugins: [
		new Webpack.DefinePlugin({
			PROJECT_NAME: JSON.stringify(PACKAGE.name),
			...envInfo,
		}),
		new CopyWebpackPlugin([
			{
				from: path.resolve(__dirname, `public`),
				to: path.resolve(__dirname, `dist/public`),
			},
		]),
		new MiniCssExtractPlugin({
			filename: `css/[name].[hash:8].css`,
		}),
		...html,
		new CssModulesClassExtractorPlugin(),
		new CleanWebpackPlugin(),
	],
}

function injection() {
	const path = require('path')
	const fs = require('fs')
	const HtmlWebpackPlugin = require('html-webpack-plugin')
	const PACKAGE = require('./package.json')

	const views = {}

	const captureDirs = (targetPath, routeName) => {
		// 初始化
		if (routeName && !views[routeName]) {
			views[routeName] = {}
		}
		// 读取文件夹
		const files = fs.readdirSync(targetPath)
		// 遍历
		files.forEach((fileName) => {
			// 获取文件路径
			const filePath = path.resolve(targetPath, fileName)
			// 若是文件夹
			if (fs.lstatSync(filePath).isDirectory()) {
				// 则继续递归
				captureDirs(filePath, fileName)
			}
			// 否则加入源
			else {
				if (routeName) {
					views[routeName][path.extname(fileName)] = filePath
				}
			}
		})
	}

	const viewsPath = path.resolve(__dirname, './src/views')
	captureDirs(viewsPath)

	const tailwindPath = path.resolve(__dirname, './config/tailwind.css')
	const entry = {
		index: [
			tailwindPath,
			path.resolve(__dirname, './config/style.scss'),
			path.resolve(__dirname, './config/main.ts'),
		],
		store: path.resolve(__dirname, './config/store.ts'),
		route: path.resolve(__dirname, './config/route.ts'),
		qiankun: path.resolve(__dirname, './config/qiankun.ts'),
	}
	const getHtml = (name, title, html) => {
		const chunks = ['store', 'route', name]
		if (name !== 'index') {
			chunks.splice(2, 0, 'qiankun')
		}
		return new HtmlWebpackPlugin({
			// 压缩配置
			minify: {
				removeRedundantAttributes: true, // 删除多余的属性
				collapseWhitespace: true, // 折叠空白区域
				removeAttributeQuotes: true, // 移除属性的引号
				removeComments: true, // 移除注释
				collapseBooleanAttributes: true, // 省略只有 boolean 值的属性值 例如：readonly checked
			},
			// 模板位置
			template: path.resolve(__dirname, './config/html.ejs'),
			// 输出目标
			filename: `html/${name}.html`,
			// 标题
			title: title || PACKAGE.name,
			// 注入方式
			chunksSortMode: 'manual', // 手动
			// 自注文件
			chunks,
			cdn: require('./config/cdn.json'),
			html,
		})
	}
	const html = [getHtml('index')]
	const getRedirect = (name) => {
		return [
			// 匹配 /name 或 /name/
			{
				from: new RegExp(`^\/${name}`),
				to: `/html/${name}.html`,
			},
			//  匹配 /name/ 之后的任何路径
			{
				from: new RegExp(`^\/${name}\/.*$`),
				to: `/html/${name}.html`,
			},
		]
	}
	const devRedirect = []

	const routeInfo = {}

	Object.keys(views).forEach((name) => {
		const scssPath = views[name]['.scss']
		const tsPath = views[name]['.ts']
		const jsonPath = views[name]['.json']
		const ejsPath = views[name]['.ejs']

		entry[name] = [tailwindPath, scssPath, tsPath]

		const setting = jsonPath ? require(jsonPath) : {}

		const { params = [], name: sName, ...meta } = setting
		routeInfo[name] = {
			name: sName || name,
			params,
			meta,
		}

		const htmlContent = ejsPath ? fs.readFileSync(ejsPath).toString() : ''
		const htmlStr = Object.keys(setting).reduce((content, key) => {
			const reg = new RegExp(`\\$${key}`, 'g')
			content = content.replace(reg, setting[key])
			return content
		}, htmlContent)

		html.push(getHtml(name, setting.title, htmlStr))
		devRedirect.push(...getRedirect(name))
	})

	fs.writeFileSync(
		path.resolve(__dirname, 'config/setting.json'),
		JSON.stringify(routeInfo, null, 2),
		'utf8',
	)

	return {
		entry,
		html,
		devRedirect,
	}
}

function cmcep() {
	return class CssModulesClassExtractorPlugin {
		apply(compiler) {
			compiler.hooks.emit.tapAsync(
				'CssModulesClassExtractorPlugin',
				(compilation, callback) => {
					const assetsKeyList = Object.keys(compilation.assets)
					// 获取css文件列表
					const cssFiles = assetsKeyList.filter((asset) =>
						asset.endsWith('.css'),
					)

					cssFiles.forEach((filePath) => {
						// 读取文件内容
						const cssContent = compilation.assets[filePath].source()
						// 存储类名映射
						const cssMap = extractClassMap(cssContent)
						// 获取名称
						const fileName = extractNameFromCSSString(filePath)
						// 获取对应html文件下标
						const htmlIndex = assetsKeyList.findIndex(
							(asset) => asset.indexOf(`html/${fileName}.`) === 0,
						)
						// 下标存在
						if (htmlIndex >= 0) {
							// 获取html文件路径
							const htmlName = assetsKeyList[htmlIndex]
							// 获取文件内容
							let htmlContent =
								compilation.assets[htmlName].source()
							// 根据cssMap替换类名
							htmlContent = processMinifiedHTML(
								htmlContent,
								cssMap,
							)
							// 生成新的html文件
							const htmlFile = Buffer.from(htmlContent)
							// 再覆盖html文件
							compilation.assets[htmlName] = {
								source: () => htmlFile,
								size: () => Buffer.byteLength(htmlFile),
							}
						}
					})
					callback()
				},
			)
		}
	}
}

// 提取CSS类名映射
function extractClassMap(css) {
	const map = {}
	const regex = /\.([^\s\[{]+)\[data-([a-f0-9]+)\]/g
	let match

	while ((match = regex.exec(css)) !== null) {
		const className = match[1]
		map[className] = `data-${match[2]}`
	}

	return map
}

// 根据css路径获取html路径
function extractNameFromCSSString(filePath) {
	// 分割字符串，以'/'和'.'为分隔符
	const parts = filePath.split('/')
	// 获取最后一部分，即文件名和哈希
	const fileNameWithHash = parts[parts.length - 1]
	// 分割文件名和哈希，获取文件名
	const fileName = fileNameWithHash.split('.')[0]
	return fileName
}

// 增强版HTML处理器（兼容无引号属性）
function processMinifiedHTML(html, classMap) {
	// 分割HTML为标签和非标签部分
	const parts = html.split(/(<[^>]+>)/)

	return parts
		.map((part) => {
			// 只处理标签部分
			if (!part.startsWith('<')) return part

			// 提取class属性值（处理三种格式：class="x", class='x', class=x）
			const classMatch = part.match(
				/\bclass=(?:"([^"]*)"|'([^']*)'|([^\s>]*))/i,
			)
			if (!classMatch) return part

			const classValue = classMatch[1] || classMatch[2] || classMatch[3]
			const classes = classValue.split(/\s+/)
			let newPart = part

			// 为每个匹配的class添加data属性
			classes.forEach((className) => {
				if (
					classMap[className] &&
					!newPart.includes(classMap[className])
				) {
					newPart = newPart.replace(
						/(\s*\/?>)$/,
						` ${classMap[className]}$1`,
					)
				}
			})

			return newPart
		})
		.join('')
}
