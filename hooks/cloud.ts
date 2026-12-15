// Phone sync: the shared save, copied to a secret GitHub Gist the phone's Home Screen widget reads.
// Off until `/pixmage phone on`. The upload goes through the `gh` command the person is already
// signed in to, so the token stays in their keychain and never passes through this module.

import type { EngineInterface } from 'claude-code'
import type { Save } from './game'
import { need } from './game'
import { castleStage } from './hires'

export const CLOUD_FILE = 'pixmage.json'
export const PUSH_GAP = 60_000 // at most one upload a minute, across every open session
const STAGES = ['tent', 'hut', 'watchtower', 'castle', 'grand castle', 'golden palace'] as const

// What the phone sees: the save and nothing else (no paths, no prompts, no project names).
export type CloudSave = { v: 1; level: number; xp: number; need: number; kills: number; stage: number; stageName: string; at: string }
// Kept in the store, shared by every session: where the gist is and what went up last.
export type Cloud = { on: boolean; id?: string; raw?: string; sent?: string; at?: number }

export function cloudSave(save: Save, now: number): CloudSave {
  const stage = castleStage(save.level)
  return { v: 1, level: save.level, xp: save.xp, need: need(save.level), kills: save.kills, stage, stageName: STAGES[stage]!, at: new Date(now).toISOString() }
}

// The part of the save that decides whether it is worth an upload (the time alone is not).
export const fingerprint = (save: Save) => `${save.level}/${save.xp}/${save.kills}`

// Whether to upload now: on, a gist to write to, the save changed, and no upload in the last minute.
export const shouldPush = (c: Cloud | undefined, save: Save, now: number) =>
  !!c?.on && !!c.id && c.sent !== fingerprint(save) && now - (c.at ?? 0) >= PUSH_GAP

// The address the phone reads: the file's latest version, with no commit in it.
export const rawUrl = (owner: string, id: string) => `https://gist.githubusercontent.com/${owner}/${id}/raw/${CLOUD_FILE}`

// `gh`, wherever it is: the engine's PATH may not have Homebrew's folders.
const GH = ['gh', '/opt/homebrew/bin/gh', '/usr/local/bin/gh']

async function gh($: EngineInterface, args: string[], stdin?: string) {
  let last: unknown
  for (const bin of GH) {
    try {
      const r = await $.process.run([bin, ...args], { stdin, timeoutMs: 20_000 })
      if (r.exitCode !== 0) throw new Error((r.stderr || r.stdout).trim().slice(0, 300) || `gh exited ${r.exitCode}`)
      return r.stdout
    } catch (err) {
      last = err
      if (!/ENOENT|not found|cannot start|spawn/i.test(String(err))) throw err // gh ran and failed: no other copy will do better
    }
  }
  throw new Error(`gh not found (${String(last)})`)
}

const body = (save: Save, now: number, description?: string) =>
  JSON.stringify({ ...(description ? { description, public: false } : {}), files: { [CLOUD_FILE]: { content: `${JSON.stringify(cloudSave(save, now), null, 2)}\n` } } })

// Make the secret gist and send the first copy. Resolves the gist's id and the address the phone reads.
export async function createGist($: EngineInterface, save: Save, now: number) {
  const out = JSON.parse(await gh($, ['api', 'gists', '--method', 'POST', '--input', '-'], body(save, now, 'Pixmage save, read by the phone widget'))) as { id: string; owner?: { login?: string } }
  const owner = out.owner?.login ?? (await gh($, ['api', 'user', '--jq', '.login'])).trim()
  return { id: out.id, raw: rawUrl(owner, out.id) }
}

export async function pushGist($: EngineInterface, id: string, save: Save, now: number) {
  await gh($, ['api', `gists/${id}`, '--method', 'PATCH', '--input', '-'], body(save, now))
}

// One step of the sync timer: upload the save if it changed, claiming the turn so two sessions do not both send it.
export async function tendCloud($: EngineInterface, save: Save, now = Date.now(), log: (s: string) => void = () => {}) {
  const held = (await $.store.get('cloud', { isVersioned: true })) as { value: Cloud | undefined; version: number }
  const c = held.value
  if (!shouldPush(c, save, now)) return
  const { isSet } = await $.store.set('cloud', { ...c!, at: now }, { ifVersion: held.version })
  if (!isSet) return // another session took this one
  try {
    await pushGist($, c!.id!, save, now)
    const after = ((await $.store.get('cloud')) as Cloud | undefined) ?? c!
    await $.store.set('cloud', { ...after, sent: fingerprint(save) })
  } catch (err) {
    log(`phone sync failed: ${String(err)}`) // tried again after PUSH_GAP
  }
}
