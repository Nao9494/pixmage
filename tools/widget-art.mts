// The phone widget's pictures: Pixmage's own scene, drawn by hires.ts, one PNG per mood and castle stage.
// usage: npx -y tsx tools/widget-art.mts
// writes docs/widget/<mood>_<stage>.png (medium and large widgets, the castle at its stage)
//    and docs/widget/<mood>_small.png (the small widget: Clawd and the cat alone)
import { writeFileSync } from 'node:fs'
import { CASTLE_LEVELS, drawHires } from '../hooks/hires.ts'
import { encodePng, pngCache } from '../hooks/png.ts'

const ROWS = 16, K = 6, UP = 3 // drawn at 6 fine pixels a scene pixel, then each pixel made 3x3: sharp when the phone scales it
const SKY = [0x141433, 0x191a40, 0x1f214c, 0x262a58, 0x2f3465, 0x3a3f73, 0x474b80, 0x55578a, 0x646393, 0x746e9a]
const slime = (x: number) => ({ id: 1, x, w: 7, kind: 'slime', state: 'alive', fade: 1, hp: 2, maxHp: 3, hurt: 0, lift: 0 })
// cast: worked in the last hour (day, a spell at a slime); rest: 1 to 8 hours ago (dusk); sleep: longer (night).
const MOODS = {
  cast: { hour: 11, sleeping: false, cat: { state: 'sit', t: 0.5 }, swing: 3 },
  rest: { hour: 17.5, sleeping: false, cat: { state: 'sit', t: 0.5 }, swing: 0 },
  sleep: { hour: 23, sleeping: true, cat: { state: 'sleep', t: 1 }, swing: 0 },
} as const

function draw(name: string, cols: number, mood: keyof typeof MOODS, level: number, castleX: number, mobX?: number) {
  const m = MOODS[mood]
  const px = drawHires({ cols, rows: ROWS, k: K, tick: 40, swing: m.swing, sleeping: m.sleeping, hour: m.hour, level, castleX, outfit: { hat: 'sonnet', wand: 'medium' }, cat: { ...m.cat }, mobs: mood === 'cast' && mobX !== undefined ? [slime(mobX)] : [], heroX: 3, feet: 13, hudFrom: 5, sky: SKY })
  const w = cols * K, h = px.length / w
  const big = new Int32Array(w * UP * h * UP)
  for (let y = 0; y < h * UP; y++) for (let x = 0; x < w * UP; x++) big[y * w * UP + x] = px[Math.floor(y / UP) * w + Math.floor(x / UP)]!
  writeFileSync(`docs/widget/${name}.png`, Buffer.from(encodePng(big, w * UP, h * UP, pngCache()), 'base64'))
  console.log(name, `${w * UP}x${h * UP}`)
}

for (const mood of Object.keys(MOODS) as (keyof typeof MOODS)[]) {
  CASTLE_LEVELS.forEach((level, stage) => draw(`${mood}_${stage}`, 44, mood, level, 30, 36))
  draw(`${mood}_small`, 27, mood, 1, 999) // the castle off the picture
}
