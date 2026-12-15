import { expect, test } from 'claude-code/testing'

import { cloudSave, fingerprint, PUSH_GAP, rawUrl, shouldPush } from './cloud'

const save = { level: 12, xp: 7, kills: 300 }

test('the phone gets the save and the castle stage, nothing else', async () => {
  const c = cloudSave(save, Date.UTC(2026, 11, 15, 7, 0, 0))
  expect(c).toEqual({ v: 1, level: 12, xp: 7, need: 60, kills: 300, stage: 2, stageName: 'watchtower', at: '2026-12-15T07:00:00.000Z' })
})

test('an upload only when on, set up, changed and a minute after the last', async () => {
  const now = 1_000_000
  const ready = { on: true, id: 'abc', at: now - PUSH_GAP, sent: 'old' }
  expect(shouldPush(ready, save, now)).toBe(true)
  expect(shouldPush(undefined, save, now)).toBe(false)
  expect(shouldPush({ ...ready, on: false }, save, now)).toBe(false)
  expect(shouldPush({ ...ready, id: undefined }, save, now)).toBe(false)
  expect(shouldPush({ ...ready, sent: fingerprint(save) }, save, now)).toBe(false) // nothing new
  expect(shouldPush({ ...ready, at: now - 5_000 }, save, now)).toBe(false) // too soon
})

test('the address has no commit in it, so it always reads the latest copy', async () => {
  expect(rawUrl('me', 'abc')).toBe('https://gist.githubusercontent.com/me/abc/raw/pixmage.json')
})
