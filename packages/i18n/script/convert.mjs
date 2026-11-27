import fs from 'node:fs'
import path from 'node:path'
import { readXlsxWorkbook, rowToArray } from '../../script/xlsx.mjs'

/** 描述(code)[iso]，第 0 列 Key 不参与 */
const HEADER_RE = /^(.+?)\(([^)]+)\)\[([^\]]+)\]$/

const parseLocaleHeader = (text) => {
	const matched = text.trim().match(HEADER_RE)
	if (!matched) return null
	const desc = matched[1].trim()
	const code = matched[2].trim()
	const iso = matched[3].trim()
	if (!desc || !code || !iso) return null
	return { code, desc, iso }
}

const parseLocalesFromHeader = (headers) => {
	const langs = []
	for (const cell of headers.slice(1)) {
		if (!cell.trim()) continue
		const parsed = parseLocaleHeader(cell)
		if (!parsed) {
			throw new Error(
				`[i18n] 表头无法解析「${cell}」，须为 描述(code)[iso]，如 简体中文(chinese)[zh-CN]`,
			)
		}
		langs.push(parsed)
	}
	if (!langs.length) {
		throw new Error('[i18n] 表头没有语言列')
	}
	return langs
}

const addType = (types, globals, code, desc) => {
	let params =
		desc.match(/{([^}]+)}/g)?.map((match) => match.slice(1, -1)) || []
	params = Array.from(new Set(params))
	const codeType = 'IN_' + code.replace(/[^a-z0-9_]/gi, '_')
	const codeDesc = `type ${codeType} = \`${desc.replace(/`/g, '\\`')}\``
	const tIndex = types.findIndex((item) => item.includes(`type ${codeType} `))
	if (tIndex !== -1) types.splice(tIndex, 1)
	types.push(codeDesc)
	if (params.length) {
		const agrs = []
		const obj = {}
		const arr = []
		params.forEach((name) => {
			const agrName = /^\d+$/.test(name) ? `_${name}` : name
			agrs.push(`${agrName}?: number | string`)
			obj[name] = 'any'
			arr.push('any')
		})
		globals.push(`(key: '${code}', ${agrs.join(', ')}): ${codeType}`)
		globals.push(
			`(key: '${code}', options: ${JSON.stringify(obj).replace(/"/g, '')}): ${codeType}`,
		)
		globals.push(
			`(key: '${code}', params: [${arr.join(', ')}]): ${codeType}`,
		)
	} else {
		globals.push(`(key: '${code}'): ${codeType}`)
	}
}

const fillLocaleWorkbook = (workbook, build) => {
	workbook.eachSheet((sheet) => {
		if (sheet.name.includes('不读取')) return
		sheet.eachRow((row, rowNumber) => {
			const arr = rowToArray(row)
			if (rowNumber === 1) {
				if (!build.langs.length) {
					build.langs = parseLocalesFromHeader(arr)
					for (const lang of build.langs) {
						build.tansLange[lang.code] = {}
					}
				}
				return
			}
			const code = arr[0]
			if (!code) return
			arr.slice(1).forEach((item, index) => {
				const lang = build.langs[index]
				if (!lang) return
				build.tansLange[lang.code][code] = item
				if (index === 0) {
					if (!build.localeKeys.includes(code))
						build.localeKeys.push(code)
					addType(build.types, build.globals, code, item)
				}
			})
		})
	})
}

/** 读取 language.xlsx，写出 locales 下的 json 和 types.d.ts */
export const convertLanguageXlsx = async (filePath, outDir) => {
	if (!fs.existsSync(filePath)) {
		throw new Error(`[i18n] 找不到 ${filePath}`)
	}
	const build = {
		langs: [],
		tansLange: {},
		types: [],
		globals: [],
		localeKeys: [],
	}
	const workbook = await readXlsxWorkbook(filePath)
	fillLocaleWorkbook(workbook, build)
	const { langs, tansLange, types, globals, localeKeys } = build
	if (!langs.length) throw new Error('[i18n] 没有可读的工作表')

	fs.mkdirSync(outDir, { recursive: true })
	for (const name of ['index.ts', 'messages.ts']) {
		const stale = path.join(outDir, name)
		if (fs.existsSync(stale)) fs.unlinkSync(stale)
	}

	const localeKeyUnion = localeKeys.length
		? localeKeys.map((key) => `\t| '${key}'`).join('\n')
		: '\t| never'
	const languageUnion = langs
		.map((item) => JSON.stringify(item.code))
		.join(' | ')
	fs.writeFileSync(
		path.join(outDir, 'types.d.ts'),
		`/** 由 language.xlsx 生成，不要手改 */
export type Language = ${languageUnion}

export interface LanguageItem {
	code: Language
	desc: string
	iso: string
}

export {}
${types.join('\n')}
export type LocaleKey =
${localeKeyUnion}

export interface LocaleTranslate {
	${globals.join('\n\t')}
}
`,
		'utf8',
	)

	for (const item of langs) {
		const langName = `${item.code}.json`
		fs.writeFileSync(
			path.join(outDir, langName),
			JSON.stringify(tansLange[item.code], null, '\t') + '\n',
			'utf8',
		)
		console.log(`${item.desc} ${langName} 写入成功`)
	}
	console.log('locales/types.d.ts 写入成功')
	return langs
}
