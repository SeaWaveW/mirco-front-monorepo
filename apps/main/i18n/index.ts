import { createI18n } from 'packages/i18n'
import type { Language, LanguageItem, LocaleKey } from './locales/types'
import chinese from './locales/chinese.json'
import english from './locales/english.json'

/** 由 packages/i18n 生成，不要手改 */
const i18nLocales: LanguageItem[] = [
	{ code: 'chinese', desc: '简体中文', iso: 'zh-CN' },
	{ code: 'english', desc: 'English', iso: 'en-US' },
]

const localeMessages: Record<Language, Record<string, string>> = {
	chinese,
	english,
}

const i18n = createI18n<Language, LocaleKey>({
	locales: i18nLocales,
	messages: localeMessages,
})

export const i18nCookie = i18n.i18nCookie
export const t = i18n.t
