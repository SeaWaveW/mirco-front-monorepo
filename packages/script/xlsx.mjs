import path from 'node:path'
import { createRequire } from 'node:module'
import fs from 'node:fs'

/** 命令在应用目录执行，exceljs 用该应用自己的依赖 */
const require = createRequire(path.join(process.cwd(), 'package.json'))
const ExcelJS = require('exceljs')
const requireFromExceljs = createRequire(require.resolve('exceljs'))
const JSZip = requireFromExceljs('jszip')

const SPREADSHEET_NS =
	'http://schemas.openxmlformats.org/spreadsheetml/2006/main'

/** WPS 会给节点加 x: 前缀，ExcelJS 对不上就读不到表 */
const stripSpreadsheetPrefix = (xml) => {
	const escaped = SPREADSHEET_NS.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
	const xmlnsRe = new RegExp(`xmlns:([A-Za-z_][\\w.-]*)=["']${escaped}["']`)
	const matched = xml.match(xmlnsRe)
	if (!matched) return xml
	const prefix = matched[1]
	return xml.replace(new RegExp(`(</?)${prefix}:`, 'g'), '$1')
}

const normalizeSpreadsheetXml = async (raw) => {
	const zip = await JSZip.loadAsync(raw)
	let changed = false
	for (const [name, entry] of Object.entries(zip.files)) {
		if (entry.dir || !name.endsWith('.xml')) continue
		const xml = await entry.async('string')
		const next = stripSpreadsheetPrefix(xml)
		if (next === xml) continue
		zip.file(name, next)
		changed = true
	}
	if (!changed) return raw
	return zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' })
}

const toArrayBuffer = (bytes) => {
	const copy = new ArrayBuffer(bytes.byteLength)
	new Uint8Array(copy).set(bytes)
	return copy
}

export const readXlsxWorkbook = async (filePath) => {
	const buffer = await normalizeSpreadsheetXml(fs.readFileSync(filePath))
	const workbook = new ExcelJS.Workbook()
	await workbook.xlsx.load(toArrayBuffer(buffer))
	return workbook
}

const cellToRaw = (value) => {
	if (value == null) return ''
	if (
		typeof value === 'string' ||
		typeof value === 'number' ||
		typeof value === 'boolean'
	) {
		return String(value)
	}
	if (value instanceof Date) return value.toISOString()
	if (typeof value === 'object') {
		if ('richText' in value && Array.isArray(value.richText)) {
			return value.richText.map((part) => part.text ?? '').join('')
		}
		if ('result' in value && value.result != null)
			return cellToRaw(value.result)
		if ('text' in value && value.text != null) return String(value.text)
	}
	return ''
}

export const cellToText = (value, trim = false) => {
	const text = cellToRaw(value)
	return trim ? text.trim() : text
}

export const rowToArray = (row, trim = false) => {
	const values = row.values
	if (!Array.isArray(values)) return []
	return values.slice(1).map((cell) => cellToText(cell, trim))
}
