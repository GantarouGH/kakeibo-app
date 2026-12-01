import type { Txn } from '../types.ts'

/** 表示範囲: 全体 / 家計（事業経費を除く） / 事業経費のみ */
export type Scope = 'all' | 'home' | 'biz'

/**
 * 事業経費の判定（データ上の分類を使う）
 * - 中項目が「事業経費」「事業投資」など「事業」で始まるもの
 * - メモに「#事業」（全角＃可）があるもの（例外指定用）
 */
const BIZ_TAG = /[#＃]事業/
export const isBiz = (r: Txn) => r.middle.startsWith('事業') || BIZ_TAG.test(r.memo)

export const inScope = (scope: Scope) => (r: Txn) =>
  scope === 'all' ? true : scope === 'biz' ? isBiz(r) : !isBiz(r)

export const loadScope = (): Scope => {
  const v = localStorage.getItem('scope')
  return v === 'home' || v === 'biz' ? v : 'all'
}
export const saveScope = (s: Scope) => localStorage.setItem('scope', s)
