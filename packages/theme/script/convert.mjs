import fs from 'node:fs'
import path from 'node:path'
import { readXlsxWorkbook, rowToArray } from '../../script/xlsx.mjs'

const toCssVar = (key) => {
	const k = key.trim()
	if (!k) return ''
	return k.startsWith('--') ? k : `--${k}`
}

const toJsonKey = (key) =>
	key
		.trim()
		.replace(/^--+/, '')
		.replace(/[-_]+([a-zA-Z0-9])/g, (_, c) => c.toUpperCase())

const normalizeHeader = (h) => h.toLowerCase().replace(/\s+/g, '')

const findCol = (headers, predicates) => {
	for (const pred of predicates) {
		const idx = headers.findIndex(pred)
		if (idx >= 0) return idx
	}
	return -1
}

const parseThemeSheet = (sheet) => {
	const headers = rowToArray(sheet.getRow(1), true)
	const keyIdx = findCol(headers, [
		(h) => normalizeHeader(h) === 'key',
		(h) => normalizeHeader(h).startsWith('key'),
	])
	const lightIdx = findCol(headers, [
		(h) => normalizeHeader(h).startsWith('light'),
	])
	const darkIdx = findCol(headers, [
		(h) => normalizeHeader(h).startsWith('dark'),
	])
	const remarkIdx = findCol(headers, [
		(h) => h.includes('备注'),
		(h) =>
			normalizeHeader(h).startsWith('remark') ||
			normalizeHeader(h).startsWith('comment'),
	])
	if (keyIdx < 0 || lightIdx < 0) return []
	const rows = []
	sheet.eachRow((row, rowNumber) => {
		if (rowNumber === 1) return
		const arr = rowToArray(row, true)
		const key = arr[keyIdx]
		const light = arr[lightIdx] ?? ''
		if (!key || !light) return
		const dark = (darkIdx >= 0 ? arr[darkIdx] : '') || light
		const remark = remarkIdx >= 0 ? arr[remarkIdx] : ''
		rows.push({ key, light, dark, remark })
	})
	return rows
}

const scssRemark = (remark) =>
	`'${remark.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\*\//g, '* /')}'`

const themeName = (key) => key.trim().replace(/^--+/, '')

const themeEntry = (row) =>
	[
		`\t${themeName(row.key)}: (`,
		`\t\tlight: ${row.light},`,
		`\t\tdark: ${row.dark},`,
		`\t\tremark: ${row.remark ? scssRemark(row.remark) : "''"},`,
		'\t),',
	].join('\n')

const genVarsScss = (rows) => `@use 'sass:map';

/* 由 style.xlsx 生成，不要手改。亮色、暗色同一条 */
$theme-colors: (
${rows.map(themeEntry).join('\n\n')}
);

$theme-tone: light;

@function theme-color($name, $tone: $theme-tone) {
	@return map.get(map.get($theme-colors, $name), $tone);
}

/** 页面上的变量从色表展开，组件库的浅色档用 mix 从主色算 */
@mixin theme-vars($tone) {
	@each $name, $tones in $theme-colors {
		--#{$name}: #{map.get($tones, $tone)};
	}

	$white: map.get(map.get($theme-colors, white-color), $tone);
	$black: map.get(map.get($theme-colors, black-color), $tone);
	@if type-of($white) == color and type-of($black) == color {
		--saco-color-white: #{$white};
		--saco-color-black: #{$black};
		$levels: (
			primary: primary-color,
			success: success-color,
			warning: warning-color,
			danger: danger-color,
			info: info-color,
		);
		@each $stem, $key in $levels {
			$color: map.get(map.get($theme-colors, $key), $tone);
			@if type-of($color) == color {
				--saco-color-#{$stem}: #{$color};
				--saco-color-#{$stem}-light-3: #{mix($color, $white, 70%)};
				--saco-color-#{$stem}-light-5: #{mix($color, $white, 50%)};
				--saco-color-#{$stem}-light-7: #{mix($color, $white, 30%)};
				--saco-color-#{$stem}-light-8: #{mix($color, $white, 20%)};
				--saco-color-#{$stem}-light-9: #{mix($color, $white, 10%)};
				--saco-color-#{$stem}-dark-2: #{mix($color, $black, 80%)};
			}
		}
	}
}

:root,
html[theme-type='light'] {
	@include theme-vars(light);
}

html[theme-type='dark'] {
	@include theme-vars(dark);
}

@mixin theme-both {
	$theme-tone: light !global;
	@content;

	html[theme-type='dark'] & {
		$theme-tone: dark !global;
		@content;
	}

	$theme-tone: light !global;
}
`

const mergeThemeRows = (rows) => {
	const map = new Map()
	for (const row of rows) map.set(toCssVar(row.key), row)
	return [...map.values()]
}

const genThemeJson = (rows) => {
	const light = {}
	const dark = {}
	for (const row of rows) {
		const key = toJsonKey(row.key)
		light[key] = row.light
		dark[key] = row.dark
	}
	return { light, dark }
}

const genThemeTypes = (rows) => {
	const fields = rows
		.map((row) => {
			const key = toJsonKey(row.key)
			const doc = row.remark
				? `\t/** ${row.remark.replace(/\*\//g, '* /')} */\n`
				: ''
			return `${doc}\t${key}: string`
		})
		.join('\n')
	return `export {}

/** 主题色（与 module/light.json、dark.json 对齐） */
export interface ThemeColors {
${fields}
}

export type ThemeColorKey = keyof ThemeColors

declare module './light.json' {
	const colors: ThemeColors
	export default colors
}

declare module './dark.json' {
	const colors: ThemeColors
	export default colors
}
`
}

/** 把 style.xlsx 写成 theme/vars.scss，以及 module 里的 json 和类型 */
export const convertStyleXlsx = async (filePath, moduleDir) => {
	if (!fs.existsSync(filePath)) {
		throw new Error(`[theme] 找不到 ${filePath}`)
	}
	const workbook = await readXlsxWorkbook(filePath)
	const collected = []
	workbook.eachSheet((sheet) => {
		if (sheet.name.includes('不读取')) return
		const rows = parseThemeSheet(sheet)
		if (!rows.length) return
		collected.push(...rows)
		console.log(`→ [${sheet.name}] ${rows.length} 条`)
	})
	const themeRows = mergeThemeRows(collected)
	if (!themeRows.length) {
		throw new Error('[theme] 未找到可读取的主题色工作表')
	}
	const themeDir = path.dirname(moduleDir)
	fs.mkdirSync(moduleDir, { recursive: true })
	for (const stale of [
		path.join(moduleDir, 'colors.css'),
		path.join(moduleDir, 'vars.scss'),
	]) {
		if (fs.existsSync(stale)) fs.unlinkSync(stale)
	}
	fs.writeFileSync(
		path.join(themeDir, 'vars.scss'),
		genVarsScss(themeRows),
		'utf8',
	)
	const { light, dark } = genThemeJson(themeRows)
	fs.writeFileSync(
		path.join(moduleDir, 'light.json'),
		JSON.stringify(light, null, '\t') + '\n',
		'utf8',
	)
	fs.writeFileSync(
		path.join(moduleDir, 'dark.json'),
		JSON.stringify(dark, null, '\t') + '\n',
		'utf8',
	)
	fs.writeFileSync(
		path.join(moduleDir, 'types.d.ts'),
		genThemeTypes(themeRows),
		'utf8',
	)
	console.log(`→ vars.scss、module 写入成功（${themeRows.length} 条）`)
}
