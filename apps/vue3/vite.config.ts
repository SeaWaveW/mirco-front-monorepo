import { ConfigEnv, defineConfig, loadEnv, UserConfig } from 'vite'
import VitejsPluginVue from '@vitejs/plugin-vue'
import path from 'path'
import { createHtmlPlugin as VitePluginHtml } from 'vite-plugin-html'
import PACKAGE from './package.json'
import VitePluginQiankun from 'vite-plugin-qiankun'

import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import Icons from 'unplugin-icons/vite'
import IconsResolver from 'unplugin-icons/resolver'
import { visualizer as RoullupPluginVisualizer } from 'rollup-plugin-visualizer'
import ViteCompression from 'vite-plugin-compression'
import VitePluginImagemin from 'vite-plugin-imagemin'
import VitePluginVueSetupExtend from 'vite-plugin-vue-setup-extend'

export default defineConfig(({ mode }: ConfigEnv): UserConfig => {
	const env = loadEnv(mode, process.cwd())
	return {
		// 项目根
		root: process.cwd(),
		// 生产需要配置为（/）, 避免与ng冲突
		// base: mode === 'development' ? './' : `/${env.NAME}`,
		// 资源文件夹
		publicDir: 'public',
		// 开发缓存
		cacheDir: 'node_modules/.vite',
		// 环境变量放在应用目录
		envDir: '.',
		// 需要暴露的环境变量前缀（在业务代码 import.meta.env 中使用）
		envPrefix: ['VITE_'],
		// 默认变量：类似于vue2的new webpack.DefinePlugin
		define: {
			PACKAGE_NAME: JSON.stringify(PACKAGE.name),
			'process.env': env,
		},
		// *--------------------------- 解析配置 ---------------------------*
		resolve: {
			// 别名
			alias: {
				'!': path.resolve('../main'),
				'#': path.resolve('config'),
				'@': path.resolve('src'),
				'@api': path.resolve('src/api'),
				'@assets': path.resolve('src/assets'),
				'@components': path.resolve('src/components'),
				'@directives': path.resolve('src/directives'),
				'@router': path.resolve('src/router'),
				'@store': path.resolve('src/store'),
				'@views': path.resolve('src/views'),
			},
		},
		// *--------------------------- 样式配置 ---------------------------*
		css: {
			// 映射
			devSourcemap: mode !== 'production',
			preprocessorOptions: {
				scss: {
					additionalData: '@use "!/config/variable.scss" as *;',
				},
				less: {},
			},
		},
		// *--------------------------- 开发配置 ---------------------------*
		server: {
			// 端口
			port: 9030,
			// 域名 - 局域网
			host: '0.0.0.0',
			// 端口占用是否尝试
			strictPort: false,
			// 启动打开浏览器
			open: false,
			// 允许任意源
			cors: true,
			// 强制生成依赖
			force: false,
			// 请求代理
			proxy: {
				// 前缀
				[env.VITE_APP_API]: {
					// 域名
					target: 'http://jsonplaceholder.typicode.com', // Website used by mock
					// 跨域
					changeOrigin: true,
					// 替换
					// rewrite: (path) => path.replace(/^\/api/, '') // Inflexible writing
					rewrite: (path) =>
						path.replace(new RegExp('^\\' + env.VITE_APP_API), ''), // Dynamic generation
				},
			},
			// -------- qiankun
			headers: {
				'Access-Control-Allow-Origin': '*', // 允许跨域
			},
			origin: 'http://localhost:9003', // 静态资源携带前缀
		},
		// *--------------------------- 打包配置 ---------------------------*
		build: {
			// 模式
			minify: 'terser',
			// 配置
			terserOptions: {
				// 压缩
				compress: {
					// 输出
					drop_console: true,
					// 断点
					drop_debugger: true,
				},
			},

			rollupOptions: {
				// 入口文件
				input: {
					index: path.resolve(__dirname, 'index.html'),
				},
				// 输出文件
				output: {
					chunkFileNames: 'static/js/[name]-[hash].js',
					entryFileNames: 'static/js/[name]-[hash].js',
					// 文件归类
					assetFileNames: ({ name }) => {
						const imgReg =
							/(webp|bpm|pcx|tif|gif|jpe?g|tga|exif|fpx|svg|psd|cdr|pcd|dxf|ufo|eps|ai|png|hdri|raw|wmf|flic|emf|ico)$/
						const extname = path.extname(name || '')
						const isImg = imgReg.test(extname)
						return isImg
							? 'static/img/[name]-[hash].[ext]'
							: 'static/[ext]/[name]-[hash].[ext]'
					},
				},
			},
			// 文件映射
			sourcemap: mode === 'development',
			// 警告门槛(KB)
			chunkSizeWarningLimit: 1500,
		},
		// *--------------------------- 插件配置 ---------------------------*
		plugins: [
			// html模板
			VitePluginHtml({
				minify: true,
				entry: '/config/main.ts', // 单应用开发时(非子应用)
				template: 'index.html', // 单应用开发时
				inject: {
					data: {
						TITLE: env.VITE_APP_TITLE,
						NAME: PACKAGE.name,
					},
				},
			}),
			// 默认
			VitejsPluginVue(),
			// qiankun
			VitePluginQiankun(
				// 微应用名字，与主应用注册的微应用名字保持一致
				PACKAGE.name,
				{
					// useDevMode 开启时与热更新插件冲突, 如果是在主应用中加载子应用vite,必须打开这个,否则vite加载不成功, 单独运行没影响
					useDevMode: true,
				},
			),
			// ------ 按需加载 ------
			AutoImport({
				// 自动导入相关api
				imports: ['vue', 'vue-router', 'pinia'],
				resolvers: [
					// 自动导入 Element Plus 相关函数
					ElementPlusResolver(),
					// 自动导入图标组件
					IconsResolver({
						prefix: 'Icon',
					}),
				],
				// 修改输出目录
				dts: '.setting/types/auto-imports.d.ts',
			}),
			Components({
				resolvers: [
					// 自动导入 Element Plus 组件
					ElementPlusResolver(),
					// 自动注册图标组件
					IconsResolver({
						enabledCollections: ['ep'], // 使用 <ElIcon><IEpClose /></ElIcon>
					}),
				],
				// 修改输出目录
				dts: '.setting/types/auto-components.d.ts',
			}),
			// 图标注册
			Icons({
				scale: 1,
				defaultClass: 'inline-block',
				autoInstall: true,
			}),
			// 组件name
			VitePluginVueSetupExtend({}),
			// 图片压缩
			VitePluginImagemin({
				gifsicle: {
					optimizationLevel: 7,
					interlaced: false,
				},
				optipng: {
					optimizationLevel: 7,
				},
				mozjpeg: {
					quality: 20,
				},
				pngquant: {
					quality: [0.8, 0.9],
					speed: 4,
				},
				svgo: {
					plugins: [
						{
							name: 'removeViewBox',
						},
						{
							name: 'removeEmptyAttrs',
							active: false,
						},
					],
				},
			}),
			// 打包大小查看
			RoullupPluginVisualizer({
				emitFile: true,
				file: 'dist/visualizer.html',
			} as any),
			// gzip压缩
			ViteCompression({
				// 打包后是否删除相应的文件
				deleteOriginFile: true,
				// 不进行压缩的过滤规则
				filter: /visualizer.html$/,
			}),
		],
	}
})
