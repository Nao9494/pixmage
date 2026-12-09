import { expect, test } from 'claude-code/testing'
import { parseWindow } from './hud'

test('the compact window reads auto, plain counts, odd counts and 萬/k/m', () => {
  expect(parseWindow('自動')).toBe('auto')
  expect(parseWindow(' Auto ')).toBe('auto')
  expect(parseWindow('555555')).toBe('555555')
  expect(parseWindow('555,555')).toBe('555555')
  expect(parseWindow('35萬')).toBe('350000')
  expect(parseWindow('350k')).toBe('350000')
  expect(parseWindow('1M')).toBe('1000000')
  expect(parseWindow('2.5萬')).toBe('25000')
  expect(parseWindow('很多')).toBeUndefined()
  expect(parseWindow('0')).toBeUndefined()
})
