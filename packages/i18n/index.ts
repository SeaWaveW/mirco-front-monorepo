export interface LanguageItem<L extends string = string> {
	code: L
	desc: string
	iso: string
}

export interface CreateI18nOptions<L extends string> {
	locales: LanguageItem<L>[]
	messages: Record<L, Record<string, string>>
}

const COOKIE_NAME = 'i18n'
const COOKIE_ATTR = 'path=/; max-age=31536000; SameSite=Lax'

/**
 * 各应用共用的文案运行时。语言表和 locales 留在应用里，这里只读写 cookie 和取值。
 * @param options 该应用 language.xlsx 生成的语言列表和文案
 */
export const createI18n = <L extends string, K extends string>(
	options: CreateI18nOptions<L>,
) => {
	const { locales, messages } = options

	const readCookie = (): L | undefined => {
		const row = document.cookie
			.split('; ')
			.find((item) => item.startsWith(`${COOKIE_NAME}=`))
		if (!row) return undefined
		const value = decodeURIComponent(row.slice(COOKIE_NAME.length + 1))
		const matched = locales.find((item) => item.code === value)
		return matched?.code
	}

	const i18nCookie = {
		get: readCookie,
		set(language: L) {
			document.cookie = `${COOKIE_NAME}=${encodeURIComponent(language)}; ${COOKIE_ATTR}`
			const iso = locales.find((item) => item.code === language)?.iso
			document.documentElement.lang = iso || language
		},
	}

	const initial = readCookie() || locales[0].code
	i18nCookie.set(initial)

	/** 按当前语言取文案。没有对应键时用表里的第一种语言。 */
	const t = (key: K) => {
		const language = readCookie() || locales[0].code
		const pack = messages[language]
		const fallback = messages[locales[0].code]
		return pack[key] || fallback[key] || key
	}

	return { t, i18nCookie }
}
