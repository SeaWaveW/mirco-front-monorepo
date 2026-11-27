import fs from 'node:fs'
import path from 'node:path'

const appDir = path.resolve(process.argv[2] || process.cwd())
process.chdir(appDir)

const { convertLanguageXlsx } = await import('./convert.mjs')

const filePath = path.join(appDir, 'i18n', 'language.xlsx')
const outDir = path.join(appDir, 'i18n', 'locales')

const writeAppIndex = (langs) => {
	const imports = langs
		.map((item) => `import ${item.code} from './locales/${item.code}.json'`)
		.join('\n')
	const items = langs
		.map(
			(item) =>
				`\t{ code: ${JSON.stringify(item.code)}, desc: ${JSON.stringify(item.desc)}, iso: ${JSON.stringify(item.iso)} },`,
		)
		.join('\n')
	const entries = langs.map((item) => `\t${item.code},`).join('\n')
	const appIndex = `import { createI18n } from 'packages/i18n'
import type { Language, LanguageItem, LocaleKey } from './locales/types'
${imports}

/** 由 packages/i18n 生成，不要手改 */
const i18nLocales: LanguageItem[] = [
${items}
]

const localeMessages: Record<Language, Record<string, string>> = {
${entries}
}

const i18n = createI18n<Language, LocaleKey>({
	locales: i18nLocales,
	messages: localeMessages,
})

export const i18nCookie = i18n.i18nCookie
export const t = i18n.t
`
	fs.writeFileSync(path.join(appDir, 'i18n', 'index.ts'), appIndex, 'utf8')
	console.log('i18n/index.ts 写入成功')
}

convertLanguageXlsx(filePath, outDir)
	.then((langs) => {
		writeAppIndex(langs)
	})
	.catch((err) => {
		console.error('i18n 脚本执行失败:', err)
		process.exit(1)
	})
