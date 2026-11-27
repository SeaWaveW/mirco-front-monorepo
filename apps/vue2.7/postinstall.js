const path = require('path')
const fs = require('fs')
const packageJson = require('./package.json')
const { exec } = require('child_process')
const { file } = require('@saco/script')

const errConsole = (msg) => console.log(`\x1b[31m ${msg} \x1b[0m`)
const sucConsole = (msg) => console.log(`\x1b[32m ${msg} \x1b[39m\x1b[24m `)

const cmdExec = (cmd, errorCb) => {
	exec(cmd, (error, stdout, stderr) => {
		if (error) {
			errConsole(`终端命令(${cmd})执行失败: ${error}`)
			errorCb?.(stdout, stderr)
		} else {
			sucConsole(`终端命令(${cmd})执行成功`)
		}
	})
}

const moudles = fs.readdirSync('node_modules')

const fixSettins = {
	mozjpeg: {
		type: 'node',
		path: 'node_modules/$name/lib/install.js',
	},
	unplugin: {
		type: 'replace',
		path: 'node_modules/$name/dist/webpack/loaders/transform.js',
		before: '_a.$unpluginContext[unpluginName]',
		after: '_a?.$unpluginContext?.[unpluginName]',
		version: '7.1.1',
	},
	'vue-demi': {
		type: 'delete',
		path: 'node_modules/$name/node_modules',
	},
	pinia: {
		type: 'delete',
		path: 'node_modules/$name/node_modules/vue-demi',
	},
	'sockjs-client': {
		type: 'delete',
		path: 'node_modules/$name/node_modules',
	},
	'optipng-bin': {
		type: 'node',
		path: 'node_modules/$name/lib/install.js',
	},
	'pdfjs-dist': [
		{
			type: 'replace',
			path: `node_modules/$name/build/pdf.worker.min.js`,
			before: `"Sig"===a.fieldType&&this.setFlags(f.HIDDEN)`,
			after: '',
			version: '1.8.357',
		},
		{
			type: 'copy',
			path: `node_modules/$name/build/pdf.worker.min.js`,
			newPath: 'public/pdfjs-dist/build/pdf.worker.min.js',
			version: '1.8.357',
		},
		{
			type: 'copy',
			path: `node_modules/$name/cmaps`,
			newPath: 'public/pdfjs-dist/cmaps',
			version: '1.8.357',
		},
	],
}

const pnpmPath = 'node_modules/.pnpm'
const cnpmPath = 'node_modules/.store'
;['npm', 'pnpm', 'cnpm', 'yarn'].forEach((type) => {
	let paths =
		type === 'pnpm'
			? (fs.existsSync(pnpmPath) && fs.readdirSync(pnpmPath)) || []
			: type === 'cnpm'
				? (fs.existsSync(cnpmPath) && fs.readdirSync(cnpmPath)) || []
				: moudles
	Object.keys(fixSettins).forEach((module) => {
		const modules = Array.isArray(fixSettins[module])
			? fixSettins[module]
			: [fixSettins[module]]
		modules.forEach((item) => {
			// 获取真实路径
			let realPath = item.path
			if (['cnpm', 'pnpm'].includes(type)) {
				let version =
					packageJson.dependencies[module] ||
					packageJson.devDependencies[module] ||
					''
				if (version) {
					realPath = realPath.replace(
						'$name',
						`_${module}${version}@${module}`,
					)
				} else {
					const dir = type === 'pnpm' ? '.pnpm' : 'store'
					const names = paths.filter(
						(name) => !name.indexOf(`${module}@`),
					)
					name = names?.pop()
					realPath = realPath.replace(
						'node_modules/$name',
						`node_modules/${dir}/${name}/node_modules/${module}`,
					)
				}
			} else {
				realPath = realPath.replace('$name', module)
			}
			// 当没有对应文件，不继续执行
			if (!fs.existsSync(realPath)) return
			// 根据类型执行
			const fsmy = item.type
			switch (fsmy) {
				case 'node':
					cmdExec(`node ${realPath}`)
					break
				case 'replace':
					const content = fs.readFileSync(realPath).toString()
					const { before, after } = item
					fs.writeFileSync(realPath, content.replace(before, after))
					break
				case 'delete':
					file.delete(realPath)
					break
				case 'copy':
					const { newPath } = item
					const suffix = path.extname(newPath)
					file.repair(newPath, !suffix)
					file.copy(realPath, newPath)
					break
			}
		})
	})
})
